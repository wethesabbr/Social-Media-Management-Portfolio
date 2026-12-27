/** The public address of the site, used for share previews, robots and the sitemap. */
export function getSiteUrl(): URL {
  const custom = process.env.NEXT_PUBLIC_SITE_URL;
  if (custom) return new URL(custom);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL(`http://localhost:${process.env.PORT ?? 3000}`);
}
