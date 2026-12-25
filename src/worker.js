// Serves the static page, and handles the contact form at POST /api/contact.
import { onRequestPost } from './api/contact.js';

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/contact') {
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      return onRequestPost({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
