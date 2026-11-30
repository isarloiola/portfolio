import { InteractiveTimeline } from "@/components/interactive/InteractiveTimeline";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timelineEntries } from "@/data/timeline";

export function ExperienceSection() {
  return (
    <section id="experiencia" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Trajetória"
          title="Formação, experiência prática e projetos no ar"
          description="Como venho unindo estudos em Análise e Desenvolvimento de Sistemas, trabalho diário em TI e construção de soluções reais."
        />

        <Reveal>
          <InteractiveTimeline entries={timelineEntries} />
        </Reveal>
      </div>
    </section>
  );
}
