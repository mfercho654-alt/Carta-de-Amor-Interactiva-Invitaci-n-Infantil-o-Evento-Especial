import type {CreationData, CreationTheme, SupportedLang} from '../types/letter';

export interface UITranslations {
  brandName: string;
  themes: Record<CreationTheme, string>;
  welcomeDodgePhrases: string[];
  tapToEnterHint: string;
  cassetteTapHint: string;
  cassettePlay: string;
  cassettePause: string;
  cassetteOpenPlayer: string;
  cassetteClosePlayer: string;
  cassetteEmptyUrl: string;
  cassetteInvalidUrl: string;
  creatorSongUrlInvalid: string;
  counterLead: string;
  counterClosing: string;
  countdownTitleKids: string;
  countdownTitleCelebration: string;
  countdownArrived: string;
  counterUnits: {
    years: string;
    months: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  daysByYourSideTemplate: (days: number) => string;
  polaroidPrev: string;
  polaroidNext: string;
  polaroidSectionLabel: string;
  envelopeTapToOpen: string;
  envelopeOpenLabel: string;
  envelopeCloseLabel: string;
  acceptedBadge: string;
  eventDetailsTitle: string;
  eventDateLabel: string;
  eventTimeLabel: string;
  eventVenueLabel: string;
  eventOpenMap: string;
  eventNoteLabel: string;
  kidsAgeSuffix: (age: string) => string;
  rsvpTitleKids: string;
  rsvpTitleCelebration: string;
  rsvpNameLabel: string;
  rsvpNamePlaceholder: string;
  rsvpCountLabel: string;
  rsvpMessageLabel: string;
  rsvpMessagePlaceholder: string;
  rsvpSubmitBtn: string;
  rsvpSubmitting: string;
  rsvpSuccessMsg: string;
  rsvpListTitle: string;
  rsvpGuestsUnit: string;
  footerCreatorButton: string;
  footerNote: string;
  headerClientAccessBtn: string;
  headerClientUnlockedBtn: string;
  clientAuthTitle: string;
  clientAuthDesc: string;
  clientBuyAccessBtn: string;
  clientOrDivider: string;
  clientAccessCodeLabel: string;
  clientAccessCodePlaceholder: string;
  clientVerifyBtn: string;
  clientVerifyingBtn: string;
  clientInvalidCodeError: string;
  clientConnectionError: string;
  clientThemeStarterHint: string;
  clientCodesManagerTitle: string;
  clientCodesLabelPlaceholder: string;
  clientCodesCodePlaceholder: string;
  clientCodesCreateBtn: string;
  clientCodesEmpty: string;
  creatorLogoutBtn: string;
  creatorStudioTitle: string;
  creatorNewLetterBtn: string;
  creatorSaveBtn: string;
  creatorSaving: string;
  creatorSavedMsg: string;
  creatorDeleteBtn: string;
  creatorDownloadQrBtn: string;
  creatorPrintQrBtn: string;
  creatorCopyLinkBtn: string;
  creatorCopiedMsg: string;
  creatorViewLetterBtn: string;
  creatorCloseModal: string;
  creatorQrHeading: string;
  creatorQrSubtext: string;
  creatorEditPasswordTitle: string;
  creatorEditPasswordHint: string;
  creatorClearPasswordBtn: string;
}

export const TRANSLATIONS: Record<SupportedLang, UITranslations> = {
  es: {
    brandName: 'FerGo Studio QR',
    themes: {
      love: 'Amor / Aniversario',
      kids: 'Fiesta Infantil',
      celebration: 'Celebración',
    },
    welcomeDodgePhrases: [
      '¿Seguro?',
      'Piénsalo otra vez...',
      '¡Casi me atrapas!',
      'Ese botón es tímido',
      'Solo hay un sí ♥',
    ],
    tapToEnterHint: 'Toca para abrir nuestra historia',
    cassetteTapHint: 'Toca el casete para escuchar',
    cassettePlay: 'Reproducir',
    cassettePause: 'Pausar',
    cassetteOpenPlayer: 'Mostrar reproductor',
    cassetteClosePlayer: 'Ocultar reproductor',
    cassetteEmptyUrl:
      'Aún no se ha configurado un enlace de YouTube para esta creación.',
    cassetteInvalidUrl:
      'El enlace de YouTube no es válido. Usa una URL estándar (watch?v=, youtu.be/ o shorts/) o un ID de 11 caracteres.',
    creatorSongUrlInvalid:
      'Ingresa un enlace válido de YouTube (watch?v=, youtu.be/, shorts/) o el ID de 11 caracteres, o déjalo vacío.',
    counterLead: 'Han sido los mejores',
    counterClosing: 'de mi vida',
    countdownTitleKids: 'Cuenta regresiva para la fiesta',
    countdownTitleCelebration: 'Cuenta regresiva para celebrar',
    countdownArrived: '¡El gran día ha llegado!',
    counterUnits: {
      years: 'Años',
      months: 'Meses',
      days: 'Días',
      hours: 'Horas',
      minutes: 'Minutos',
      seconds: 'Segundos',
    },
    daysByYourSideTemplate: (days) => `${days} DÍAS A TU LADO`,
    polaroidPrev: 'Foto anterior',
    polaroidNext: 'Siguiente foto',
    polaroidSectionLabel: 'Galería de recuerdos',
    envelopeTapToOpen: 'Toca el sello de lacre para abrir',
    envelopeOpenLabel: 'Abrir sobre',
    envelopeCloseLabel: 'Guardar carta en el sobre',
    acceptedBadge: 'Promesa sellada con amor',
    eventDetailsTitle: 'Detalles del evento',
    eventDateLabel: 'Fecha',
    eventTimeLabel: 'Horario',
    eventVenueLabel: 'Lugar',
    eventOpenMap: 'Abrir mapa',
    eventNoteLabel: 'Nota para invitados',
    kidsAgeSuffix: (age) => `¡Cumple ${age} años!`,
    rsvpTitleKids: 'Confirma tu asistencia',
    rsvpTitleCelebration: 'Confirmar asistencia y dedicatorias',
    rsvpNameLabel: 'Nombre del invitado o familia',
    rsvpNamePlaceholder: 'Ej. Familia López',
    rsvpCountLabel: 'Cantidad de asistentes',
    rsvpMessageLabel: 'Mensaje o felicitación',
    rsvpMessagePlaceholder: 'Escribe tus buenos deseos...',
    rsvpSubmitBtn: 'Enviar confirmación',
    rsvpSubmitting: 'Enviando...',
    rsvpSuccessMsg: '¡Confirmación registrada! Qué alegría contar contigo.',
    rsvpListTitle: 'Mensajes y confirmaciones',
    rsvpGuestsUnit: 'personas',
    footerCreatorButton: 'Acceso Cliente',
    footerNote: 'Estudio Interactivo QR',
    headerClientAccessBtn: 'Acceso Cliente',
    headerClientUnlockedBtn: 'Editor Activo',
    clientAuthTitle: 'Acceso Cliente',
    clientAuthDesc:
      'Adquiere tu pase de estudio o ingresa tu clave única para desbloquear el editor completo (Amor/Aniversario, Fiesta Infantil y Celebración) y generar tu enlace y código QR.',
    clientBuyAccessBtn: 'Comprar acceso ($19.99 CAD)',
    clientOrDivider: 'o si ya tienes tu clave única',
    clientAccessCodeLabel: 'Clave única de acceso',
    clientAccessCodePlaceholder: 'FERGO-XXXX-XXXX',
    clientVerifyBtn: 'Entrar al editor',
    clientVerifyingBtn: 'Verificando...',
    clientInvalidCodeError:
      'Clave de acceso inválida. Verifica tu clave única e inténtalo nuevamente.',
    clientConnectionError:
      'No se pudo validar la clave con el servidor. Intenta de nuevo en unos segundos.',
    clientThemeStarterHint: 'Crear nuevo proyecto por tema:',
    clientCodesManagerTitle: 'Claves únicas de clientes (Admin)',
    clientCodesLabelPlaceholder: 'Nombre del cliente / evento',
    clientCodesCodePlaceholder: 'FERGO-XXXX-XXXX (mín. 6 caracteres)',
    clientCodesCreateBtn: 'Asignar clave',
    clientCodesEmpty: 'Aún no hay claves de cliente registradas.',
    creatorLogoutBtn: 'Cerrar sesión',
    creatorStudioTitle: 'Taller FerGo Studio QR',
    creatorNewLetterBtn: 'Nueva creación',
    creatorSaveBtn: 'Guardar y generar QR',
    creatorSaving: 'Guardando...',
    creatorSavedMsg: 'Creación guardada de forma segura.',
    creatorDeleteBtn: 'Eliminar',
    creatorDownloadQrBtn: 'Descargar QR (PNG)',
    creatorPrintQrBtn: 'Imprimir tarjeta QR',
    creatorCopyLinkBtn: 'Copiar enlace',
    creatorCopiedMsg: 'Enlace copiado',
    creatorViewLetterBtn: 'Ver creación',
    creatorCloseModal: 'Volver',
    creatorQrHeading: 'Escanea para abrir',
    creatorQrSubtext: 'Tarjeta lista para imprimir o compartir',
    creatorEditPasswordTitle: 'Clave individual de edición (aislada)',
    creatorEditPasswordHint:
      'Opcional: asigna o cambia una contraseña exclusiva para esta creación (mín. 6 caracteres).',
    creatorClearPasswordBtn: 'Quitar clave individual',
  },
  fr: {
    brandName: 'FerGo Studio QR',
    themes: {
      love: 'Amour / Anniversaire',
      kids: 'Fête Enfant',
      celebration: 'Célébration',
    },
    welcomeDodgePhrases: [
      'Vraiment ?',
      'Réfléchis encore...',
      'Presque attrapé !',
      'Ce bouton est timide',
      'Dis plutôt oui ♥',
    ],
    tapToEnterHint: 'Appuie pour découvrir notre histoire',
    cassetteTapHint: 'Touche la cassette pour écouter',
    cassettePlay: 'Lire',
    cassettePause: 'Pause',
    cassetteOpenPlayer: 'Afficher le lecteur',
    cassetteClosePlayer: 'Masquer le lecteur',
    cassetteEmptyUrl:
      "Aucun lien YouTube n'a encore été configuré pour cette création.",
    cassetteInvalidUrl:
      "Le lien YouTube n'est pas valide. Utilisez une URL standard (watch?v=, youtu.be/ ou shorts/) ou un ID de 11 caractères.",
    creatorSongUrlInvalid:
      'Saisissez un lien YouTube valide (watch?v=, youtu.be/, shorts/) ou un ID à 11 caractères, ou laissez vide.',
    counterLead: 'Ont été les meilleurs',
    counterClosing: 'de ma vie',
    countdownTitleKids: 'Compte à rebours avant la fête',
    countdownTitleCelebration: 'Compte à rebours avant le toast',
    countdownArrived: 'Le grand jour est arrivé !',
    counterUnits: {
      years: 'Ans',
      months: 'Mois',
      days: 'Jours',
      hours: 'Heures',
      minutes: 'Minutes',
      seconds: 'Secondes',
    },
    daysByYourSideTemplate: (days) => `${days} JOURS À TES CÔTÉS`,
    polaroidPrev: 'Photo précédente',
    polaroidNext: 'Photo suivante',
    polaroidSectionLabel: 'Galerie de souvenirs',
    envelopeTapToOpen: 'Touche le sceau de cire pour ouvrir',
    envelopeOpenLabel: "Ouvrir l'enveloppe",
    envelopeCloseLabel: 'Glisser la lettre dans l’enveloppe',
    acceptedBadge: 'Promesse scellée avec amour',
    eventDetailsTitle: "Détails de l'événement",
    eventDateLabel: 'Date',
    eventTimeLabel: 'Horaire',
    eventVenueLabel: 'Lieu',
    eventOpenMap: 'Ouvrir la carte',
    eventNoteLabel: 'Note aux invités',
    kidsAgeSuffix: (age) => `Fête ses ${age} ans !`,
    rsvpTitleKids: 'Confirmer votre présence',
    rsvpTitleCelebration: 'Confirmation & Livre d’or',
    rsvpNameLabel: "Nom de l'invité ou famille",
    rsvpNamePlaceholder: 'Ex. Famille Martin',
    rsvpCountLabel: 'Nombre de personnes',
    rsvpMessageLabel: 'Message ou vœux',
    rsvpMessagePlaceholder: 'Écrivez un petit mot...',
    rsvpSubmitBtn: 'Envoyer la confirmation',
    rsvpSubmitting: 'Envoi...',
    rsvpSuccessMsg: 'Merci ! Votre présence est bien enregistrée.',
    rsvpListTitle: 'Messages et confirmations',
    rsvpGuestsUnit: 'personnes',
    footerCreatorButton: 'Accès Client',
    footerNote: 'Studio Interactif QR',
    headerClientAccessBtn: 'Accès Client',
    headerClientUnlockedBtn: 'Éditeur Actif',
    clientAuthTitle: 'Accès Client',
    clientAuthDesc:
      'Obtenez votre accès atelier ou saisissez votre clé unique pour déverrouiller l’éditeur complet (Amour/Anniversaire, Fête Enfant et Célébration) et générer votre lien et code QR.',
    clientBuyAccessBtn: 'Acheter un accès ($19.99 CAD)',
    clientOrDivider: 'ou si vous avez déjà votre clé unique',
    clientAccessCodeLabel: 'Clé d’accès unique',
    clientAccessCodePlaceholder: 'FERGO-XXXX-XXXX',
    clientVerifyBtn: "Entrer dans l'éditeur",
    clientVerifyingBtn: 'Vérification...',
    clientInvalidCodeError:
      'Clé d’accès invalide. Veuillez vérifier votre clé et réessayer.',
    clientConnectionError:
      'Impossible de vérifier la clé auprès du serveur. Veuillez réessayer.',
    clientThemeStarterHint: 'Créer un nouveau projet par thème :',
    clientCodesManagerTitle: 'Clés uniques clients (Admin)',
    clientCodesLabelPlaceholder: 'Nom du client / événement',
    clientCodesCodePlaceholder: 'FERGO-XXXX-XXXX (min. 6 caractères)',
    clientCodesCreateBtn: 'Attribuer',
    clientCodesEmpty: 'Aucune clé client enregistrée pour le moment.',
    creatorLogoutBtn: 'Déconnexion',
    creatorStudioTitle: 'Atelier FerGo Studio QR',
    creatorNewLetterBtn: 'Nouvelle création',
    creatorSaveBtn: 'Enregistrer et générer QR',
    creatorSaving: 'Enregistrement...',
    creatorSavedMsg: 'Création enregistrée en toute sécurité.',
    creatorDeleteBtn: 'Supprimer',
    creatorDownloadQrBtn: 'Télécharger QR (PNG)',
    creatorPrintQrBtn: 'Imprimer la carte QR',
    creatorCopyLinkBtn: 'Copier le lien',
    creatorCopiedMsg: 'Lien copié',
    creatorViewLetterBtn: 'Voir la création',
    creatorCloseModal: 'Retour',
    creatorQrHeading: 'Scannez pour ouvrir',
    creatorQrSubtext: 'Carte prête à imprimer ou partager',
    creatorEditPasswordTitle: "Clé individuelle d'édition (isolée)",
    creatorEditPasswordHint:
      'Optionnel : définissez un mot de passe unique pour cette création (min. 6 caractères).',
    creatorClearPasswordBtn: 'Retirer la clé individuelle',
  },
  en: {
    brandName: 'FerGo Studio QR',
    themes: {
      love: 'Love / Anniversary',
      kids: 'Kids Party',
      celebration: 'Celebration',
    },
    welcomeDodgePhrases: [
      'Are you sure?',
      'Think again...',
      'Almost caught me!',
      'This button is shy',
      'Only one answer ♥',
    ],
    tapToEnterHint: 'Tap to step inside our story',
    cassetteTapHint: 'Tap the cassette to play',
    cassettePlay: 'Play',
    cassettePause: 'Pause',
    cassetteOpenPlayer: 'Show player',
    cassetteClosePlayer: 'Hide player',
    cassetteEmptyUrl:
      'No YouTube link has been configured for this creation yet.',
    cassetteInvalidUrl:
      'The YouTube link is not valid. Please use a standard URL (watch?v=, youtu.be/, or shorts/) or an 11-character ID.',
    creatorSongUrlInvalid:
      'Enter a valid YouTube link (watch?v=, youtu.be/, shorts/) or 11-character video ID, or leave empty.',
    counterLead: 'Have been the best',
    counterClosing: 'of my life',
    countdownTitleKids: 'Countdown to party time',
    countdownTitleCelebration: 'Countdown to the celebration',
    countdownArrived: 'The big day has arrived!',
    counterUnits: {
      years: 'Years',
      months: 'Months',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
    },
    daysByYourSideTemplate: (days) => `${days} DAYS BY YOUR SIDE`,
    polaroidPrev: 'Previous photo',
    polaroidNext: 'Next photo',
    polaroidSectionLabel: 'Photo Gallery',
    envelopeTapToOpen: 'Tap the wax seal to open',
    envelopeOpenLabel: 'Open envelope',
    envelopeCloseLabel: 'Tuck letter back inside',
    acceptedBadge: 'Promise sealed with love',
    eventDetailsTitle: 'Event Details',
    eventDateLabel: 'Date',
    eventTimeLabel: 'Time',
    eventVenueLabel: 'Venue',
    eventOpenMap: 'Open Map',
    eventNoteLabel: 'Note for Guests',
    kidsAgeSuffix: (age) => `Turning ${age}!`,
    rsvpTitleKids: 'RSVP for the Party',
    rsvpTitleCelebration: 'RSVP & Wishes Wall',
    rsvpNameLabel: 'Guest or Family Name',
    rsvpNamePlaceholder: 'e.g. The Miller Family',
    rsvpCountLabel: 'Number of Guests',
    rsvpMessageLabel: 'Note or Wishes',
    rsvpMessagePlaceholder: 'Share your warm wishes...',
    rsvpSubmitBtn: 'Send RSVP',
    rsvpSubmitting: 'Sending...',
    rsvpSuccessMsg: 'RSVP confirmed! We cannot wait to celebrate with you.',
    rsvpListTitle: 'Confirmed Guests & Wishes',
    rsvpGuestsUnit: 'guests',
    footerCreatorButton: 'Client Access',
    footerNote: 'Interactive QR Studio',
    headerClientAccessBtn: 'Client Access',
    headerClientUnlockedBtn: 'Editor Active',
    clientAuthTitle: 'Client Access',
    clientAuthDesc:
      'Purchase studio access or enter your unique key to unlock the full editor across all 3 themes (Love/Anniversary, Kids Party, and Celebration) and generate your shareable link & QR code.',
    clientBuyAccessBtn: 'Buy access ($19.99 CAD)',
    clientOrDivider: 'or if you already have your unique key',
    clientAccessCodeLabel: 'Unique access key',
    clientAccessCodePlaceholder: 'FERGO-XXXX-XXXX',
    clientVerifyBtn: 'Enter editor',
    clientVerifyingBtn: 'Verifying...',
    clientInvalidCodeError:
      'Invalid access key. Please check your unique key and try again.',
    clientConnectionError:
      'Unable to verify your key with the server. Please try again shortly.',
    clientThemeStarterHint: 'Start a new creation by theme:',
    clientCodesManagerTitle: 'Unique client keys (Admin)',
    clientCodesLabelPlaceholder: 'Client or event label',
    clientCodesCodePlaceholder: 'FERGO-XXXX-XXXX (min. 6 chars)',
    clientCodesCreateBtn: 'Assign key',
    clientCodesEmpty: 'No client keys registered yet.',
    creatorLogoutBtn: 'Sign out',
    creatorStudioTitle: 'FerGo Studio QR Workshop',
    creatorNewLetterBtn: 'New creation',
    creatorSaveBtn: 'Save & generate QR',
    creatorSaving: 'Saving...',
    creatorSavedMsg: 'Creation saved securely.',
    creatorDeleteBtn: 'Delete',
    creatorDownloadQrBtn: 'Download QR (PNG)',
    creatorPrintQrBtn: 'Print QR Card',
    creatorCopyLinkBtn: 'Copy link',
    creatorCopiedMsg: 'Link copied',
    creatorViewLetterBtn: 'Preview creation',
    creatorCloseModal: 'Return',
    creatorQrHeading: 'Scan to open',
    creatorQrSubtext: 'Ready to print or share',
    creatorEditPasswordTitle: 'Individual Edit Password (Isolated)',
    creatorEditPasswordHint:
      'Optional: set or change an isolated edit password for this creation only (min 6 characters).',
    creatorClearPasswordBtn: 'Clear individual password',
  },
};

const LOVE_SAMPLE_OVERRIDES: Record<SupportedLang, Partial<CreationData>> = {
  es: {
    welcomeTitle: 'Para el amor de mi vida',
    fromSignature: 'de Greg',
    primaryButtonLabel: 'Te amo ♥',
    secondaryButtonLabel: 'No',
    firstPhotoCaption: 'Primera foto juntos',
    songLabel: 'Nuestra canción',
    songSubtitle: 'Édith Piaf — La Vie En Rose',
    envelopeHint: 'Hay algo dentro para ti',
    letterTitle: 'Mi amor,',
    letterBody:
      'Desde aquella tarde de noviembre en que nuestras miradas encontraron calma en medio del ruido, cada día contigo se ha convertido en mi lugar favorito en el mundo.\n\nGracias por las risas compartidas frente a dos tazas de café, por tu mano sosteniendo la mía cuando la ciudad se enfría, y por recordarme que lo extraordinario vive en los detalles pequeños que construimos juntos.\n\nNo importa cuántas páginas pasen ni cuántos inviernos lleguen: siempre quiero volver a elegirte, con la misma ternura del primer día.',
    finalQuestion: '¿Te gustaría seguir escribiendo nuestra historia?',
    acceptButtonLabel: 'Sí, quiero ♥',
    acceptConfirmation:
      'Por mil capítulos más a tu lado. Gracias por hacer de cada día un hogar.',
    closingLabel: 'HECHO CON AMOR',
    closingSignature: 'TUYO',
  },
  fr: {
    welcomeTitle: "Pour l'amour de ma vie",
    fromSignature: 'de Greg',
    primaryButtonLabel: "Je t'aime ♥",
    secondaryButtonLabel: 'Non',
    firstPhotoCaption: 'Première photo ensemble',
    songLabel: 'Notre chanson',
    songSubtitle: 'Édith Piaf — La Vie En Rose',
    envelopeHint: 'Il y a quelque chose pour toi',
    letterTitle: 'Mon amour,',
    letterBody:
      "Depuis cet après-midi de novembre où nos regards ont trouvé le calme au milieu du tumulte, chaque journée à tes côtés est devenue mon endroit préféré au monde.\n\nMerci pour les rires partagés autour de deux tasses de café, pour ta main qui serre la mienne lorsque la ville se rafraîchit, et pour me rappeler que l'extraordinaire vit dans les petits gestes que nous bâtissons ensemble.\n\nPeu importe les pages qui se tournent ou les hivers qui arrivent : je veux toujours te choisir à nouveau, avec la même tendresse qu'au premier jour.",
    finalQuestion: 'Aimerais-tu continuer à écrire notre histoire ?',
    acceptButtonLabel: 'Oui, je le veux ♥',
    acceptConfirmation:
      'Pour mille chapitres de plus à tes côtés. Merci de faire de chaque jour un foyer.',
    closingLabel: 'FAIT AVEC AMOUR',
    closingSignature: 'À TOI',
  },
  en: {
    welcomeTitle: 'For the love of my life',
    fromSignature: 'from Greg',
    primaryButtonLabel: 'I love you ♥',
    secondaryButtonLabel: 'No',
    firstPhotoCaption: 'First photo together',
    songLabel: 'Our song',
    songSubtitle: 'Édith Piaf — La Vie En Rose',
    envelopeHint: 'There is something inside for you',
    letterTitle: 'My love,',
    letterBody:
      'Since that November afternoon when our eyes found quiet in the middle of the noise, every day with you has become my favorite place in the world.\n\nThank you for the laughter shared across two cups of coffee, for your hand holding mine whenever the evening turns cool, and for reminding me that the extraordinary lives in the small rituals we build together.\n\nNo matter how many pages turn or winters pass, I will always choose you again with the very same tenderness of our first day.',
    finalQuestion: 'Would you like to keep writing our story together?',
    acceptButtonLabel: 'Yes, I do ♥',
    acceptConfirmation:
      'Here is to a thousand more chapters beside you. Thank you for making every day feel like home.',
    closingLabel: 'MADE WITH LOVE',
    closingSignature: 'YOURS',
  },
};

const KIDS_SAMPLE_OVERRIDES: Record<SupportedLang, Partial<CreationData>> = {
  es: {
    welcomeTitle: '¡Leo cumple 7 años!',
    fromSignature: 'Acompáñanos a una tarde llena de juegos y pastel',
    primaryButtonLabel: '¡Abrir invitación!',
    firstPhotoCaption: '¡Listos para celebrar en grande!',
    songLabel: 'Canción de la fiesta',
    songSubtitle: 'Música alegre para bailar y jugar',
    counterSubtitle: 'FALTA MUY POCO PARA CELEBRAR',
    eventVenue: 'Jardín El Bosque Encantado',
    eventAddress: 'Calle de los Pinos 148, Zona Jardines',
    eventTimeLabel: '16:00 – 20:00 hrs',
    eventNote:
      'Habrá mesa de frutas, snacks saludables y área de juegos supervisada. Por favor avísanos si algún peque tiene alergias alimentarias.',
  },
  fr: {
    welcomeTitle: 'Léo fête ses 7 ans !',
    fromSignature: 'Rejoins-nous pour un après-midi de jeux et de gâteau',
    primaryButtonLabel: "Ouvrir l'invitation !",
    firstPhotoCaption: 'Prêts pour une grande fête !',
    songLabel: 'Chanson de la fête',
    songSubtitle: 'Musique joyeuse pour danser et jouer',
    counterSubtitle: 'BIENTÔT LE GRAND JOUR',
    eventVenue: 'Jardin La Forêt Enchantée',
    eventAddress: '148 Rue des Pins, Quartier Jardins',
    eventTimeLabel: '16h00 – 20h00',
    eventNote:
      'Buffet de fruits, goûter et aire de jeux surveillée. Merci de nous prévenir en cas d’allergie alimentaire.',
  },
  en: {
    welcomeTitle: 'Leo is turning 7!',
    fromSignature: 'Join us for an afternoon of games, balloons, and cake',
    primaryButtonLabel: 'Open Invitation!',
    firstPhotoCaption: 'Ready to celebrate in style!',
    songLabel: 'Party Soundtrack',
    songSubtitle: 'Happy tunes for dancing and games',
    counterSubtitle: 'ALMOST PARTY TIME',
    eventVenue: 'Enchanted Woods Garden',
    eventAddress: '148 Pine Tree Lane, Garden District',
    eventTimeLabel: '4:00 PM – 8:00 PM',
    eventNote:
      'Fresh fruit table, snacks, and supervised play area provided. Please let us know about any food allergies.',
  },
};

const CELEBRATION_SAMPLE_OVERRIDES: Record<SupportedLang, Partial<CreationData>> = {
  es: {
    welcomeTitle: 'Los 30 de Sofía',
    fromSignature: 'Una noche para brindar por todo lo vivido y lo que viene',
    primaryButtonLabel: 'Ver invitación',
    firstPhotoCaption: 'Brindis bajo las luces de verano',
    songLabel: 'Banda sonora de la noche',
    counterSubtitle: 'CUENTA REGRESIVA PARA EL BRINDIS',
    eventVenue: 'Terraza Mirador Belvedere',
    eventAddress: 'Paseo de la Reforma 412, Piso 8',
    eventTimeLabel: '20:30 hrs · Cena & Brindis',
    eventNote:
      'Código de vestimenta: cóctel elegante. Contaremos con valet parking en la entrada principal.',
    letterTitle: 'Queridos amigos,',
    letterBody:
      'Treinta años se sienten mejor cuando se celebran rodeados de quienes han sido hogar, risa y compañía en cada etapa. Los espero para cenar, brindar y bailar hasta medianoche.',
  },
  fr: {
    welcomeTitle: 'Les 30 ans de Sofia',
    fromSignature: 'Une soirée pour trinquer à tout ce que nous avons vécu',
    primaryButtonLabel: "Voir l'invitation",
    firstPhotoCaption: "Toast sous les lumières d'été",
    songLabel: 'Bande-son de la soirée',
    counterSubtitle: 'COMPTE À REBOURS AVANT LE TOAST',
    eventVenue: 'Terrasse Belvédère',
    eventAddress: '412 Avenue des Lumières, 8e étage',
    eventTimeLabel: '20h30 · Dîner & Toast',
    eventNote:
      'Tenue de cocktail élégante souhaitée. Service voiturier disponible à l’entrée.',
    letterTitle: 'Chers amis,',
    letterBody:
      "Trente ans se célèbrent encore mieux entourés de ceux qui ont rempli chaque chapitre de rires et d'amitié. Retrouvons-nous pour dîner, trinquer et danser.",
  },
  en: {
    welcomeTitle: "Sofia's 30th Gala",
    fromSignature: 'An evening to toast to everything lived and all ahead',
    primaryButtonLabel: 'View Invitation',
    firstPhotoCaption: 'A toast beneath warm evening lights',
    songLabel: 'Evening Soundtrack',
    counterSubtitle: 'COUNTDOWN TO THE TOAST',
    eventVenue: 'Belvedere Rooftop Terrace',
    eventAddress: '412 Grand Boulevard, 8th Floor',
    eventTimeLabel: '8:30 PM · Dinner & Toast',
    eventNote:
      'Dress code: Cocktail attire. Complimentary valet parking available at the main entrance.',
    letterTitle: 'Dear friends,',
    letterBody:
      'Turning thirty feels infinitely sweeter when celebrated beside the people who brought warmth, laughter, and friendship to every chapter. Join me for dinner, a toast, and music.',
  },
};

const LOVE_POLAROID_CAPTIONS: Record<SupportedLang, string[]> = {
  es: ['Cafés lentos de domingo', 'Atardecer frente al mar', 'Bajo la lluvia de noviembre'],
  fr: ['Doux cafés du dimanche', 'Crépuscule face à la mer', 'Sous la pluie de novembre'],
  en: ['Slow Sunday coffees', 'Sunset along the coast', 'Under the November rain'],
};

export function localizeCreationForView(
  creation: CreationData,
  activeLang: SupportedLang,
): CreationData {
  if (!creation.isSample) {
    return creation;
  }
  if (creation.theme === 'love') {
    const overrides = LOVE_SAMPLE_OVERRIDES[activeLang];
    const captions = LOVE_POLAROID_CAPTIONS[activeLang];
    return {
      ...creation,
      ...overrides,
      polaroids: creation.polaroids.map((p, idx) => ({
        ...p,
        caption: captions[idx] ?? p.caption,
      })),
    };
  }
  if (creation.theme === 'kids') {
    return {
      ...creation,
      ...KIDS_SAMPLE_OVERRIDES[activeLang],
    };
  }
  return {
    ...creation,
    ...CELEBRATION_SAMPLE_OVERRIDES[activeLang],
  };
}

export function formatSpecialDate(dateISO: string, lang: SupportedLang): string {
  const parts = dateISO.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateISO;
  }
  const [year, month, day] = parts;
  const dateObj = new Date(year, month - 1, day);
  const localeMap: Record<SupportedLang, string> = {
    es: 'es-ES',
    fr: 'fr-FR',
    en: 'en-US',
  };
  return new Intl.DateTimeFormat(localeMap[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dateObj);
}

export function formatShortDayMonth(dateISO: string, lang: SupportedLang): string {
  const parts = dateISO.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateISO;
  }
  const [year, month, day] = parts;
  const dateObj = new Date(year, month - 1, day);
  const localeMap: Record<SupportedLang, string> = {
    es: 'es-ES',
    fr: 'fr-FR',
    en: 'en-US',
  };
  return new Intl.DateTimeFormat(localeMap[lang], {
    day: 'numeric',
    month: 'long',
  }).format(dateObj);
}
