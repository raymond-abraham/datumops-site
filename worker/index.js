// Password gate for the private test site.
// While the SITE_PASSWORD secret is set, every page asks for it (any username).
// Delete the secret in Cloudflare to make the site public again; no code change needed.

const enc = new TextEncoder();
async function sameSecret(a, b) {
  const [ha, hb] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const x = new Uint8Array(ha), y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

export default {
  async fetch(request, env) {
    const password = env.SITE_PASSWORD;
    if (!password) return env.ASSETS.fetch(request);

    const auth = request.headers.get('Authorization') || '';
    if (auth.startsWith('Basic ')) {
      let decoded = '';
      try { decoded = atob(auth.slice(6)); } catch {}
      const given = decoded.slice(decoded.indexOf(':') + 1);
      if (await sameSecret(given, password)) {
        const res = await env.ASSETS.fetch(request);
        const out = new Response(res.body, res);
        out.headers.set('X-Robots-Tag', 'noindex, nofollow');
        out.headers.set('Cache-Control', 'private, no-store');
        return out;
      }
    }
    return new Response('DatumOps test site: password required.', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="DatumOps test site", charset="UTF-8"', 'X-Robots-Tag': 'noindex, nofollow', 'Content-Type': 'text/plain; charset=utf-8' },
    });
  },
};
