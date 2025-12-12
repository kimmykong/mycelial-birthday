import type { Handle } from '@sveltejs/kit';
import { isAuthenticated } from '$lib/session';
import { env } from '$env/dynamic/private';

export const handle: Handle = async ({ event, resolve }) => {
  const { url, cookies } = event;

  // Allow login page and API
  if (url.pathname === '/login' || url.pathname === '/api/login') {
    return resolve(event);
  }

  // Check authentication for all other routes
  if (!isAuthenticated(cookies)) {
    return new Response(null, {
      status: 302,
      headers: { location: '/login' }
    });
  }

  const response = await resolve(event, {
    transformPageChunk: ({ html }) => {
      // Inject Umami analytics script if configured
      if (env.UMAMI_WEBSITE_ID && env.UMAMI_SCRIPT_URL) {
        const umamiScript = `<script defer src="${env.UMAMI_SCRIPT_URL}" data-website-id="${env.UMAMI_WEBSITE_ID}"></script>`;
        return html.replace('</head>', `${umamiScript}</head>`);
      }
      return html;
    }
  });

  return response;
};
