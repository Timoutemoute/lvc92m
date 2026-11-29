// Cloudflare Pages middleware: the site stays static, while the portal sends to the
// same-origin Pages Function. This lets us keep the webhook URL out of public HTML.
export async function onRequest({ request, next }) {
  const response = await next();
  const url = new URL(request.url);
  if (request.method !== 'GET' || !url.pathname.endsWith('/portail-partenariats.html')) return response;
  const type = response.headers.get('content-type') || '';
  if (!type.includes('text/html')) return response;

  const html = await response.text();
  const configured = html.replace(
    "const SUBMISSION_ENDPOINT = ''; // ex. https://api.votredomaine.fr/partenariats",
    "const SUBMISSION_ENDPOINT = '/api/partnership'; // endpoint Cloudflare Pages Functions"
  );
  if (configured === html) return response;
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('etag');
  headers.set('cache-control', 'no-store');
  return new Response(configured, { status: response.status, statusText: response.statusText, headers });
}
