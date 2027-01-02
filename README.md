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
| `projects.ts` | Every project, its page, images and videos, and the previews floating in the hero. Videos are MP4 files in `public/videos` |
| `biography.ts` | Background the chat assistant uses for "Who is Briege?". Not shown on the site |
| `experience.ts` | Work history, newest first |
| `clients.ts` | Clients, with optional logos and links |
| `feeds.ts` | The posts in the "Feed Samples" section |
| `graphics.ts` | The graphic samples in My Work (under "Graphics") and the tools used for them |
| `social.ts` | Social links. Empty links stay hidden |
| `skills.ts` | Services and tools |

Images are in `public/`. To add a project, copy an entry in `projects.ts` and change its `slug`. The
page, the filter counts, the sitemap and the "Next project" link update on their own. A project with
`year: null` or no tools shows "To be added" on its page.

## Chat box (Gemini)

Visitors can ask questions about the portfolio. Answers come from Google Gemini and use only the content
in `data/`. The chat button stays hidden until the key is set:

1. Create a free key at https://aistudio.google.com/apikey.
2. In Vercel, open the project, then **Settings > Environment Variables**, and add `GEMINI_API_KEY`.
3. Redeploy, because Vercel reads the key only when it builds the site.

Never put the key in a file in this repository. To remove the chat, delete the variable and redeploy.
Google's terms do not allow the free tier for visitors in the EEA, Switzerland and the UK, so the chat
shows them the email address instead (see `app/api/chat/route.ts`).

## Deploy to Vercel

1. Put this folder in a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. The default settings are correct.
3. Optional: once you have a custom domain, set `NEXT_PUBLIC_SITE_URL` to it (see `.env.example`).

Or deploy without GitHub: run `npx vercel` in this folder.
