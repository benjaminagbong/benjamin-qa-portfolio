# Benjamin Agbong QA Portfolio — Ask Benjamin

This project adds an AI-powered portfolio assistant to the existing React + Vite portfolio.

## What was added
- `src/components/AskBenjamin.jsx` — floating chat widget.
- `src/components/AskBenjamin.css` — responsive dark-theme styling.
- `api/chat.js` — Vercel Node.js function that calls the OpenAI Responses API.
- `.env.example` — names of the required environment variables (no real key).

Existing portfolio sections and their content are retained.

## Run locally

1. Install Node.js (use a version supported by the installed Vite version).
2. From the project root, install dependencies:

   ```bash
   npm install
   ```

3. Create a local `.env` file by copying `.env.example`.
4. Set your real `OPENAI_API_KEY` in `.env`. Never commit or share this file.
5. Install Vercel CLI and run the project through Vercel's local development environment so the `/api/chat` function is available:

   ```bash
   npm install -g vercel
   vercel dev
   ```

   The regular `npm run dev` Vite server does not automatically execute files in `/api`; use `vercel dev` for local end-to-end chatbot testing.

## Deploy to Vercel

1. Push this project to a Git repository (do not include `.env`).
2. Import the repository into Vercel. The project is a Vite frontend with a Node.js function in `/api`.
3. In Vercel Project Settings → Environment Variables, add:
   - `OPENAI_API_KEY` = your OpenAI API key
   - `OPENAI_MODEL` = `gpt-6.2-astra` (optional; this is the default used by the API)
4. Add the variables to the environments you need and redeploy after saving them.
5. Test the deployed site by opening Ask Benjamin and asking a question about Benjamin's QA experience.

Keep API usage limits and billing controls configured in your OpenAI account. The API key must remain server-side.

## Notes about security and privacy
- The browser calls only `/api/chat`; it never receives the OpenAI API key.
- The API accepts POST requests, limits the conversation history and message size, and uses `store: false` for Responses API requests.
- Do not ask visitors to submit passwords, payment details, or sensitive personal information.
- This starter does not include persistent chat storage or a robust distributed rate limiter. Before a high-traffic public launch, add rate limiting / abuse protection at the edge or via a managed service and monitor API usage.

## Moving to cPanel later

The React chat component can stay the same because it calls the relative endpoint `/api/chat`. The backend must be ported to a server-side Node.js application or another server-side runtime supported by the chosen cPanel host. The host must support:
- Node.js applications / server-side execution,
- secure environment variables,
- HTTPS,
- a reverse proxy or route so `/api/chat` reaches the backend.

If the cPanel plan supports only static PHP hosting and not Node.js, the API endpoint will need a PHP implementation instead. Never move the API key into frontend JavaScript.

## Portfolio facts used by Ask Benjamin

The assistant's knowledge instructions are maintained in `api/chat.js`. Update that context whenever portfolio details, experience, projects, certifications, or contact information change.
