import Image from "next/image";
import { Button } from "./ui/Button";
import { Reveal, TextReveal } from "./ui/Reveal";
import { feeds } from "@/data/feeds";

export function FeedSamples() {
  return (
    <section id="feeds" className="shell py-24 md:py-36">
      <TextReveal className="section-title">Feed Samples.</TextReveal>
      {feeds.map((feed) => (
        <div key={feed.url} className="mt-12">
          <Reveal className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
            <div className="flex items-center gap-4">
              {feed.logo && <Image src={feed.logo} alt="" width={56} height={56} className="size-14 rounded-full ring-1 ring-line" />}
              <div>
                <h3 className="text-[1.75rem] leading-tight">{feed.name}</h3>
                <p className="text-sm text-muted">{feed.handle}</p>
              </div>
            </div>
            <Button href={feed.url}>View the feed</Button>
          </Reveal>
          {/* Three columns on phones, like the app, and four above. The last post is hidden on phones to keep the rows even. */}
          <ul className="mt-8 grid grid-cols-3 gap-1.5 sm:grid-cols-4 sm:gap-3">
            {feed.posts.map((post, index) => (
              <li key={post.src} className={index === feed.posts.length - 1 && feed.posts.length % 3 === 1 ? "max-sm:hidden" : undefined}>
                <Reveal delay={(index % 4) * 0.05} className="group overflow-hidden rounded-[8px] bg-surface sm:rounded-[12px]">
                  <Image
                    src={post.src}
                    alt={post.alt}
                    width={384}
                    height={504}
                    sizes="(min-width: 1280px) 18rem, (min-width: 640px) 23vw, 31vw"
                    className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
