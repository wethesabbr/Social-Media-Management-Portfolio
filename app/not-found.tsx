import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-6 text-center">
      <div>
        <h1 className="section-title">This page isn’t here.</h1>
        <p className="mb-8 mt-5 text-muted">The link may be old, or the project may have moved.</p>
        <Button href="/#work">See all projects</Button>
      </div>
    </section>
  );
}
