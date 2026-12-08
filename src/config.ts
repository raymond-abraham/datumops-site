// ─────────────────────────────────────────────────────────────
// Dash Studios: every launch value that may change lives here.
// Search for "TODO" to find what still needs a real value.
// ─────────────────────────────────────────────────────────────

/** Public URL once deployed on Cloudflare Pages (project name "dash-studios"). */
export const SITE_URL = 'https://dash-studios.pages.dev';

/** TODO: replace with the shared inbox you create. */
export const CONTACT_EMAIL = 'hello.dashstudios@gmail.com';

/**
 * TODO: free access key from https://web3forms.com (sent to CONTACT_EMAIL).
 * While empty, the contact form falls back to a mailto: link.
 */
export const WEB3FORMS_ACCESS_KEY = '';

/**
 * TODO: Cal.com booking path, e.g. 'dash-studios/audit-call'
 * (the part after https://cal.com/). While empty, the booking block is hidden.
 */
export const CAL_LINK = '';

/**
 * TODO: GitHub user or org that owns the showcased repos.
 * Repos tagged with WORK_TOPIC are pulled into /work at build time.
 */
export const GITHUB_OWNER = '';
export const WORK_TOPIC = 'dash-work';

/** Optional: LinkedIn company page and Substack, shown in the footer when set. */
export const LINKEDIN_URL = '';
export const SUBSTACK_URL = '';

/** Audit price shown on the site. */
export const AUDIT_PRICE_EUR = 1500;

/**
 * Legal publisher details (mentions légales). TODO: complete once registered.
 * French law requires the publisher's identity and, for a business, its SIREN.
 */
export const LEGAL = {
  publisher: 'Raymond Abraham',
  status: 'Business registration in progress (micro-entreprise)',
  siren: '', // TODO: add once registered
  address: '', // TODO: postal address required for a commercial site
  director: 'Raymond Abraham',
  host: 'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (cloudflare.com)',
};
