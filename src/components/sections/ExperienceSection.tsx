import { InteractiveTimeline } from "@/components/interactive/InteractiveTimeline";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timelineEntries } from "@/data/timeline";

export function ExperienceSection() {
  return (
    <section id="experiencia" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Experiência"
          title="Trajetória profissional, acadêmica e prática"
          description="Marcos organizados a partir da formação em Análise e Desenvolvimento de Sistemas, vivência em TI e entregas reais — sem datas ou títulos inventados."
        />

        <Reveal>
          <InteractiveTimeline entries={timelineEntries} />
        </Reveal>
      </div>
    </section>
  );
}
