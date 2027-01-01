# Smith Design Studio

Modern React 19 + TypeScript storefront for handwoven textiles, handcrafted garments, and living fermented indigo from Chennai.

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

Authentication and checkout are intentionally mock implementations in this first version.

## Contact email

The contact form sends a same-origin request to `POST /api/contact`. It does not open the visitor’s email app. The recipient is `smithdesignstudiosds@gmail.com`; replies go to the visitor’s submitted email address.

Set these **server-side environment variables** on the host, or in the ignored `.env.local` file for local Vite use, then restart or redeploy:

- `RESEND_API_KEY`: a Resend sending key.
- `CONTACT_FROM_EMAIL`: a sender on a domain verified in Resend.

Do not prefix either variable with `VITE_` or commit credentials. Vite serves the handler during development and preview. In production, deploy the Node handler in `api/contact.mjs` at `/api/contact` on the same origin (for example, as a Vercel Function). Static-only hosting cannot send email. Without credentials, the form reports unavailability and leaves the message in place.

## Cloudflare production

Connect this GitHub repository to a Worker named `smith-design-studio`. Set the production branch to `main`, the project root to the repository root, the build command to `npm run build`, and the deploy command to `npx wrangler deploy`. Review and test the deployment branch before merging. Wrangler serves `dist` with SPA navigation fallback and sends requests under `/api` to the Worker.

Add `RESEND_API_KEY` as a Worker secret and `CONTACT_FROM_EMAIL` as a Worker variable or secret. The sender must be on a Resend-verified domain. Customer enquiries go only to `smithdesignstudiosds@gmail.com`. Set `naren.kb.tech@gmail.com` as the destination for production notifications in Cloudflare; it is not an enquiry recipient.

Before sharing the production URL, verify a direct product URL and refresh, mobile navigation, and delivery of a test contact message to the studio inbox. Login and UPI checkout remain demos.
