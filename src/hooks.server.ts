import type { Handle } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

export const handle: Handle = async ({ event, resolve }) => {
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
