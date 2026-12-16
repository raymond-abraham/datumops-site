// Tool logos for the "Systems we work in" strip (blueprint §4.2).
// SVGs in /public/logos come from the CC0 "SVG Logos" set (gilbarbara/logos) and Simple Icons.
// Trademarks belong to their owners: shown only to say which tools we work in, never as a partnership.
// To swap in an official file, replace /public/logos/<file>. No file → the name is shown as text.
export interface Platform { name: string; file?: string; h: number; label?: boolean }
export const PLATFORMS: Platform[] = [
  { name: 'HubSpot', file: 'hubspot.svg', h: 26 },
  { name: 'Salesforce', file: 'salesforce.svg', h: 36 },
  { name: 'Brevo', file: 'brevo.svg', h: 26, label: true },
  { name: 'Klaviyo', h: 26 }, // TODO: add /public/logos/klaviyo.svg from Klaviyo's brand assets
  { name: 'Oracle Eloqua', file: 'eloqua.svg', h: 16 },
  { name: 'Pipedrive', file: 'pipedrive.svg', h: 24 },
  { name: 'Tableau', file: 'tableau.svg', h: 24 },
  { name: 'Batch', file: 'batch.svg', h: 30 },
  { name: 'Snowflake', file: 'snowflake.svg', h: 24 },
  { name: 'Google Analytics', file: 'google-analytics.svg', h: 24, label: true },
];
