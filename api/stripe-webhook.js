import Stripe from 'stripe';
import { kv } from '@vercel/kv';
import { Resend } from 'resend';
import crypto from 'crypto';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);

export const config = { api: { bodyParser: false } };

async function getRawBody(readable) {
  const chunks = [];
  for await (const chunk of readable) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const rawBody = await getRawBody(req);
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const customerEmail = session.customer_details?.email;

    const part1 = crypto.randomBytes(2).toString('hex').toUpperCase();
    const part2 = crypto.randomBytes(2).toString('hex').toUpperCase();
    const accessKey = `FERGO-${part1}-${part2}`;

    await kv.set(`key:${accessKey}`, {
      email: customerEmail,
      sessionId: session.id,
      status: 'active',
      createdAt: new Date().toISOString(),
    });

    if (customerEmail) {
      await resend.emails.send({
        from: 'Fergo <onboarding@resend.dev>',
        to: customerEmail,
        subject: 'Tu clave de acceso - Fergo',
        html: `
          <h2>¡Gracias por tu compra en Fergo!</h2>
          <p>Tu acceso ya está liberado. Usa esta clave única para crear y editar tu tarjeta o invitación:</p>
          <p style="font-size:22px;font-weight:bold;letter-spacing:2px;">${accessKey}</p>
          <p>Entra aquí: <a href="${process.env.APP_URL}">${process.env.APP_URL}</a></p>
        `,
      });
    }
  }

  res.status(200).json({ received: true });
}
