# Lakhana Lab

Lakhana Lab is a React/Vite MVP for gentle career reflection using symbolic astrology-inspired language. It includes deterministic Western Ascendant and Thai-style Lakkana calculation, Thai/English language support, preset birth-place lookup, and Google Sheets feedback submission via an environment-configured webhook.

## Tech Stack

- React
- TypeScript
- Vite
- CSS

## Local Development

```bash
npm install
npm run dev
```

To run on the current local preview port:

```bash
npm run dev -- --host 127.0.0.1 --port 5177
```

## Build

```bash
npm run build
```

## Environment Variables

Create a local `.env` file and set:

```env
VITE_FEEDBACK_ENDPOINT=https://your-google-apps-script-webhook-url
```

The feedback endpoint is read with `import.meta.env.VITE_FEEDBACK_ENDPOINT`. Do not commit `.env` files.

## Notes

- Astrology calculation logic is deterministic frontend code for this MVP.
- The app does not send birth date, birth time, exact birth place, latitude, or longitude through the feedback form.
- `dist`, `node_modules`, `.env`, and `.env.local` are intentionally ignored by git.
