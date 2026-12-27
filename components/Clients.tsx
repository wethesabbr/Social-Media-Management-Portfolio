import Image from "next/image";
import { TextReveal } from "./ui/Reveal";
import { clients } from "@/data/clients";
import type { Client } from "@/data/types";

export function Clients() {
  return (
    <section id="clients" className="py-24 md:py-32">
      <div className="shell text-center">
        <TextReveal className="text-[clamp(2.25rem,5vw,3.75rem)] leading-none">From Startups to Global Names.</TextReveal>
      </div>
      <div className="marquee mt-14 overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max">
          {/* Four copies fill wide screens. The track moves by half its width, so the loop is seamless. */}
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
              {clients.map((client, index) => (
                <li key={index} className="mr-16 md:mr-24">
                  <ClientMark client={client} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientMark({ client }: { client: Client }) {
  if (client.isPlaceholder) {
    return <span className="grid h-12 w-36 place-items-center rounded-[8px] border border-dashed border-muted/50 text-[13px] text-muted">{client.name}</span>;
  }
  return (
    <span className="flex h-12 items-center gap-3 whitespace-nowrap font-serif text-[1.7rem] tracking-tight text-muted transition-colors duration-500 hover:text-fg [&:hover_img]:grayscale-0">
      {client.logo && (
        <Image src={client.logo} alt="" width={44} height={44} className="size-11 rounded-full object-cover grayscale transition duration-500" />
      )}
      {client.name}
    </span>
  );
}
