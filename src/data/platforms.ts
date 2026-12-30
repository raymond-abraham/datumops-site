// Tool logos for the "Tools we have worked in" strip (content blocks §3.2).
// SVGs in /public/logos come from the CC0 "SVG Logos" set (gilbarbara/logos) and Simple Icons.
// Trademarks belong to their owners: shown only to say which tools we have worked in, never as a partnership.
// No file → the name is shown as text.
export interface Platform { name: string; file?: string; h: number; label?: boolean }
export const PLATFORMS: Platform[] = [
  { name: 'HubSpot', file: 'hubspot.svg', h: 26 },
  { name: 'Salesforce', file: 'salesforce.svg', h: 36 },
  { name: 'Pipedrive', file: 'pipedrive.svg', h: 24 },
  { name: 'Brevo', file: 'brevo.svg', h: 26, label: true },
  { name: 'Batch', file: 'batch.svg', h: 30 },
  { name: 'Eloqua', file: 'eloqua.svg', h: 16 },
  { name: 'Tableau', file: 'tableau.svg', h: 24 },
  { name: 'Power BI', file: 'power-bi.svg', h: 28, label: true },
  { name: 'SQL', h: 26 },
];
