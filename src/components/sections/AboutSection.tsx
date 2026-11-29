import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profileData } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="sobre" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="Sobre"
          title="Engenharia prática conectada a problemas reais"
          description={profileData.about.lead}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <Reveal>
              <div className="space-y-4 text-base leading-relaxed text-foreground-secondary">
                {profileData.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="pt-2">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-foreground-muted">
                  Áreas de interesse e aprofundamento
                </p>
                <div className="flex flex-wrap gap-2">
                  {profileData.about.interests.map((interest) => (
                    <Badge key={interest} variant="default">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {profileData.about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-border bg-surface p-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {fact.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-medium text-foreground">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profileData.about.principles.map((principle, idx) => (
              <div
                key={principle.id}
                className="rounded-2xl border border-border bg-surface/70 p-5"
              >
                <span className="font-mono text-xs text-accent">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
