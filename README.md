# Briege Tanya Chavez, portfolio

Next.js (App Router), TypeScript, Tailwind CSS, Motion and Lucide.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit the content

Everything you would want to change is in `data/`:

| File | What it holds |
| --- | --- |
| `personal.ts` | Name, title, headline, biography, location, email, education, process |
| `projects.ts` | Every project, its page and images, and the previews floating in the hero |
| `experience.ts` | Work history. **Placeholders, replace these** |
| `clients.ts` | Client logos. **Four placeholders, replace or delete them** |
| `social.ts` | Social links. Empty links stay hidden |
| `skills.ts` | Services and tools |

Images are in `public/`. To add a project, copy an entry in `projects.ts` and change its `slug`. The
page, the filter counts, the sitemap and the "Next project" link update on their own. A project with
`year: null` or no tools shows "To be added" on its page.

## Deploy to Vercel

1. Put this folder in a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. The default settings are correct.
3. Optional: once you have a custom domain, set `NEXT_PUBLIC_SITE_URL` to it (see `.env.example`).

Or deploy without GitHub: run `npx vercel` in this folder.
