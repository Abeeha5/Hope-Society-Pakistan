/**
 * Minimal GitHub OAuth provider for Decap CMS, run as its own Cloudflare
 * Worker (separate from the main site). Implements the two endpoints Decap's
 * "github" backend expects: /auth (start the GitHub login) and /callback
 * (finish it and hand the access token back to the admin UI popup).
 *
 * Required secrets (set with `wrangler secret put <NAME>` inside this folder):
 *   GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET — from a GitHub OAuth App whose
 *   "Authorization callback URL" is this worker's https://<name>.workers.dev/callback
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/auth') {
      const authorizeUrl = new URL('https://github.com/login/oauth/authorize');
      authorizeUrl.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
      authorizeUrl.searchParams.set('redirect_uri', `${url.origin}/callback`);
      authorizeUrl.searchParams.set('scope', 'repo,user');
      authorizeUrl.searchParams.set('state', crypto.randomUUID());
      return Response.redirect(authorizeUrl.toString(), 302);
    }

    if (url.pathname === '/callback') {
      const code = url.searchParams.get('code');
      if (!code) return new Response('Missing code', { status: 400 });

      const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
        }),
      });
      const tokenData = await tokenRes.json();

      if (tokenData.error || !tokenData.access_token) {
        return new Response(`GitHub OAuth error: ${tokenData.error_description || 'unknown error'}`, { status: 400 });
      }

      const payload = JSON.stringify({ token: tokenData.access_token, provider: 'github' });
      const html = `<!doctype html><html><body>
<script>
(function() {
  function receiveMessage(e) {
    window.opener.postMessage('authorization:github:success:${payload.replace(/'/g, "\\'")}', e.origin);
    window.removeEventListener('message', receiveMessage);
  }
  window.addEventListener('message', receiveMessage, false);
  window.opener.postMessage('authorizing:github', '*');
})();
</script>
</body></html>`;
      return new Response(html, { headers: { 'Content-Type': 'text/html' } });
    }

    return new Response('Hope Society Pakistan CMS auth worker. Not a page you need to visit directly.', { status: 200 });
  },
};
