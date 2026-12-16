import { GitHubIcon, LinkedInIcon } from "@/components/icons"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"

// Temporary test page for the colors, fonts, logo and icons (build phases 1-2).
// Phase 6 replaces it with Home.
export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col gap-10 px-5 py-16">
      <section className="flex items-center justify-between">
        <Logo />
        <div className="flex items-center text-muted-foreground">
          <span className="flex size-11 items-center justify-center rounded-full hover:bg-muted hover:text-foreground">
            <GitHubIcon className="size-[22px]" />
          </span>
          <span className="flex size-11 items-center justify-center rounded-full hover:bg-muted hover:text-foreground">
            <LinkedInIcon className="size-[22px]" />
          </span>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h1 className="text-4xl leading-tight font-black tracking-tight md:text-6xl">
          Petteri Pinkkilä
        </h1>
        <p className="text-xl font-bold text-brand">Full-stack Web Developer</p>
        <p className="max-w-prose text-base leading-relaxed md:text-lg">
          I build reliable, secure and well-tested web applications with Java,
          Spring Boot and React. This sentence is body text in Lato Regular,
          with <strong>bold emphasis</strong> and{" "}
          <a href="#" className="text-primary underline underline-offset-4">
            a link
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg">Explore projects</Button>
          <Button size="lg" variant="outline">
            About me
          </Button>
          <Button size="lg" variant="secondary">
            Secondary
          </Button>
          <Button size="lg" variant="ghost">
            Ghost
          </Button>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">Section heading</h2>
        <h3 className="text-xl font-bold">Sub heading</h3>
        <p className="text-sm text-muted-foreground">
          Caption in zinc-400, 14 px. Äänekoski, Öljy, Åbo.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-brand/15 px-3 py-1 text-sm font-bold text-brand">
            Featured
          </span>
          <span className="rounded-full bg-secondary px-3 py-1 text-sm">
            Spring Boot
          </span>
          <code className="font-mono text-sm">pnpm build</code>
        </div>
        <div className="max-w-sm rounded-xl border border-border bg-card p-5">
          <p className="font-bold">Card on zinc-900</p>
          <p className="text-sm text-muted-foreground">
            Secondary text on a card.
          </p>
        </div>
      </section>
    </main>
  )
}
