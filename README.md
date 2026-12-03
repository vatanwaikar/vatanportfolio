# Vatan Waikar Portfolio

This portfolio runs on Next.js with the App Router.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run build` to create a
production build and `npm start` to serve it.

## Customize

- Update the project and experience entries in `app/page.jsx`.
- Edit the About content and skills in `app/page.jsx`.
- Change colors, layout, and animation styling in `app/globals.css`.
- Replace `public/vatan.jpg` with the portrait to use on the Home and About sections.

The current portfolio uses one App Router route with in-page views. View changes preserve the
`/` URL and are recorded in browser history so Back and Forward restore the selected view.
A genuine rotating full-body character requires a rigged 3D model of Vatan; the repository currently
contains only a portrait image.

## Contact form email

The contact form sends submissions through the Resend API from the server; the recipient is fixed
to `vatanwaikar@gmail.com`. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
`RESEND_FROM_EMAIL` must be a sender accepted by your Resend account. The example uses Resend's
test sender; verify a sender domain in Resend and use its address for production delivery.
Configure the same variables in your deployment environment. `.env.local` is ignored by Git.
