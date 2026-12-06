import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ valid: false });

  const { code } = req.body;
  if (!code) return res.status(400).json({ valid: false, message: 'Ingresa tu clave.' });

  const cleanCode = code.trim().toUpperCase();
  const record = await kv.get(`key:${cleanCode}`);

  if (!record || record.status !== 'active') {
    return res.status(401).json({ valid: false, message: 'Clave inválida o no encontrada.' });
  }

  return res.status(200).json({ valid: true, email: record.email });
}
