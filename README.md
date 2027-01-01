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
