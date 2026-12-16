// Photo slots. Drop a file into /public/images/<file> (WebP, ~1600px on the long side) and it appears.
// No file yet → a labelled placeholder shows what the slot needs.
export interface PhotoSlot { file: string; w: number; h: number; alt: { en: string; fr: string }; brief: string; credit?: string }
export const PHOTOS: Record<string, PhotoSlot> = {
  method: { file: 'method.webp', w: 1200, h: 1500, alt: { en: 'Two people mapping a customer journey on a whiteboard', fr: 'Deux personnes cartographient un parcours client sur un tableau blanc' }, brief: 'Whiteboard session, hands and sticky notes, natural light (portrait)' },
  dtc: { file: 'fit-dtc.webp', w: 1200, h: 900, alt: { en: 'Packed parcels ready to ship from an online store', fr: 'Colis prêts à partir d’une boutique en ligne' }, brief: 'Packed parcels / product shot, warm light' },
  apps: { file: 'fit-apps.webp', w: 1200, h: 900, alt: { en: 'A person using a consumer app on their phone', fr: 'Une personne utilise une application sur son téléphone' }, brief: 'Hand holding a phone, app on screen' },
  b2b: { file: 'fit-b2b.webp', w: 1200, h: 900, alt: { en: 'An IT team working at laptops', fr: 'Une équipe IT travaille sur ordinateurs portables' }, brief: 'IT team at laptops / dashboards' },
  msp: { file: 'fit-msp.webp', w: 1200, h: 900, alt: { en: 'Network cables in a server rack', fr: 'Câbles réseau dans une baie de serveurs' }, brief: 'Server rack / network cables close-up' },
  audit: { file: 'audit.webp', w: 1200, h: 1400, alt: { en: 'A laptop showing a CRM dashboard on a desk', fr: 'Un ordinateur portable affichant un tableau de bord CRM' }, brief: 'Laptop with dashboard on a desk, notebook beside it (portrait)' },
};
