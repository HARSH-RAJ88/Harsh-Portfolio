# Harsh Raj Portfolio

Production-ready personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Project Structure

```text
app/           # App router, layout, page, metadata routes
components/    # Reusable UI components
sections/      # Portfolio page sections
lib/           # Data + shared utilities/types
styles/        # Theme tokens
public/        # Static assets (favicon, OG image, resume)
```

## Content Editing

- Main profile/project content: `lib/data.ts`
- Page composition: `app/page.tsx`
- Theme variables: `styles/theme.css`
- Resume file used by download CTA: `public/resume.pdf`

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, click `Add New -> Project`.
3. Import the GitHub repo.
4. Keep framework preset as `Next.js`.
5. Build command: `npm run build` (default).
6. Output directory: `.next` (default).
7. Deploy.

## Notes

- Update `metadataBase` in `app/layout.tsx` to your real production domain.
- Replace placeholder social links/email in `lib/data.ts` if needed.
