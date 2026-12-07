// Sends every visitor to https://scamproofmoney.com, then serves the static site
// with security and caching headers.
const HOST = 'scamproofmoney.com';

// Sent with every response from the site.
const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=15552000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Wrong host (www, workers.dev) or plain http: send one permanent redirect to https://scamproofmoney.com.
    if (url.hostname !== 'localhost' && (url.hostname !== HOST || url.protocol === 'http:')) {
      url.hostname = HOST;
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    const res = await env.ASSETS.fetch(request);

    // Cloudflare adds the trailing slash (/about -> /about/) with a temporary 307.
    // Make it a permanent 301 so search engines treat /about/ as the real address.
    if (res.status === 307) {
      const loc = res.headers.get('Location');
      if (loc) {
        const to = new URL(loc, url);
        if (to.origin === url.origin && to.pathname === `${url.pathname}/`) {
          return withHeaders(new Response(null, { status: 301, headers: { Location: to.pathname + to.search } }));
        }
      }
    }

    // Not found: some Facebook apps glue the next word of a post onto a link
    // (e.g. /scams/zelle/What's). Send the visitor to the nearest real page above it.
    if (res.status === 404 && (request.method === 'GET' || request.method === 'HEAD')) {
      const parent = await nearestPage(url, env);
      if (parent) return withHeaders(new Response(null, { status: 301, headers: { Location: parent + url.search } }));
    }

    const out = new Response(res.body, res);
    // Brand images (logo) may be loaded by other sites' tools, e.g. the AdSense consent-message editor.
    if (url.pathname.startsWith('/brand/')) out.headers.set('Access-Control-Allow-Origin', '*');
    // Built CSS/JS/font files have a content hash in their name, so they never change: cache for a year.
    if (url.pathname.startsWith('/_astro/') && res.status === 200) {
      out.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    }
    return withHeaders(out);
  },
};

// Walks up the path (/scams/zelle/What's -> /scams/zelle/) and returns the first
// existing page, or null. Stops before the home page so real 404s still show.
async function nearestPage(url, env) {
  const parts = url.pathname.split('/').filter(Boolean);
  for (let n = parts.length - 1; n >= 1; n--) {
    const path = `/${parts.slice(0, n).join('/')}/`;
    const r = await env.ASSETS.fetch(new Request(new URL(path, url.origin)));
    if (r.status === 200) return path;
  }
  return null;
}

function withHeaders(res) {
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.headers.set(k, v);
  return res;
}
