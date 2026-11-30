import { HokageApiPlayground } from "@/components/interactive/HokageApiPlayground";
import { HokagePassportCard } from "@/components/interactive/HokagePassportCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HokageShowcaseSection() {
  return (
    <section
      id="ecossistema"
      className="border-b border-border bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Hokage22B · Passaporte & API Aberta"
          title="Meu Passaporte digital e API pública funcionando ao vivo"
          description="Construí um ecossistema com perfil verificável, materiais práticos de IA e uma API aberta gratuita que qualquer site ou aplicativo pode consultar em tempo real."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-6">
            <HokagePassportCard />
          </Reveal>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <HokageApiPlayground />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
