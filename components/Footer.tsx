import Image from "next/image";
import Link from "next/link";
import { BackToTop } from "./BackToTop";
import { SocialLinks } from "./ui/SocialLinks";
import { navigation } from "@/data/navigation";
import { mailto, personal } from "@/data/personal";

const underline =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo hover:bg-[length:100%_1px]";

export function Footer() {
  return (
    <footer className="shell pb-8 pt-20">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr]">
        <div>
          <Image src={personal.avatar} alt="" width={56} height={56} className="size-14 rounded-[12px] ring-1 ring-line" />
          <p className="mt-5 font-serif text-2xl tracking-tight">{personal.name}</p>
          <p className="mt-1 max-w-[18rem] text-sm leading-relaxed text-muted">{personal.title}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-3">Pages</p>
          <ul className="text-sm">
            {[...navigation, { id: "contact", label: "Contact", href: "/#contact" }].map((item) => (
              <li key={item.id} className="py-1.5">
                <Link href={item.href} className={underline}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-3">Get in touch</p>
          <a href={mailto} className={`break-all text-sm ${underline}`}>
            {personal.email}
          </a>
          <SocialLinks className="mt-5" />
        </div>
      </div>
      <div className="mt-16 flex items-center justify-between gap-4 border-t border-line pt-6 text-[13px] text-muted">
        <p>
          © {new Date().getFullYear()} {personal.name}
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
