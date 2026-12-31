// ─────────────────────────────────────────────────────────────
// DatumOps: every launch value that may change lives here.
// Search for "TODO" to find what still needs a real value.
// ─────────────────────────────────────────────────────────────

export const BRAND = 'DatumOps';

/** Public URL (custom domain on Cloudflare Pages). */
export const SITE_URL = 'https://datumops.fr';

/** TODO: confirm this inbox exists before launch. */
export const CONTACT_EMAIL = 'contact@datumops.fr';

/** TODO: free key from https://web3forms.com. Empty → the form is replaced by an email button. */
export const WEB3FORMS_ACCESS_KEY = '';

/** TODO: Cal.com path for the 30-minute audit call, e.g. 'datumops/audit-call'. Empty → "Email us" button. */
export const CAL_LINK = '';

/** TODO: GitHub user/org. Public repos tagged GITHUB_TOPIC are pulled into /work at build time. */
export const GITHUB_OWNER = 'raymond-abraham';
export const GITHUB_TOPIC = 'datumops-work';

export const LINKEDIN_URL = ''; // TODO: company page
export const SUBSTACK_URL = ''; // TODO

/** Founder LinkedIn profiles (empty → link hidden). */
export const TEAM_LINKS = {
  raymond: '', // TODO
  ashwini: '', // TODO
  ramya: 'https://www.linkedin.com/in/ramyasb/',
};

/** Cloudflare Web Analytics beacon token (cookieless). Empty → no analytics script. */
export const CF_ANALYTICS_TOKEN = ''; // TODO

/** Legal publisher details (mentions légales). TODO: complete once DatumOps is registered. */
export const LEGAL = {
  publisher: 'Raymond Abraham',
  siren: '', // TODO
  address: '', // TODO
  director: 'Raymond Abraham',
  host: 'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (cloudflare.com)',
};

/** Feature flags (blueprint §7.4). 'auto' flags are resolved in code. */
export const FLAGS = {
  showClientLogos: false, // real client logos only
  showTestimonials: false, // real, approved quotes only
  showWorkPreview: 'auto' as boolean | 'auto', // true when ≥1 work item
  showSampleReport: true,
  showSubstackLink: 'auto' as boolean | 'auto', // true when SUBSTACK_URL is set
  showReplyPromise: false, // "Usually replies within one working day" (only if true)
};

export const showSubstack = FLAGS.showSubstackLink === 'auto' ? !!SUBSTACK_URL : FLAGS.showSubstackLink;
