import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import fachada1 from "@/assets/products/fachada-1.png.asset.json";
import fachada2 from "@/assets/products/fachada-2.png.asset.json";
import fachada3 from "@/assets/products/fachada-3.png.asset.json";
import fachada4 from "@/assets/products/fachada-4.png.asset.json";
import fachada5 from "@/assets/products/fachada-5.png.asset.json";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos — Carcki Esquadrias de PVC" },
      { name: "description", content: "Galeria de obras com esquadrias Carcki: residências, apartamentos e empreendimentos comerciais." },
      { property: "og:title", content: "Projetos — Carcki" },
      { property: "og:description", content: "Obras realizadas com esquadrias de PVC Carcki." },
      { property: "og:url", content: "/projetos" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projetos" }],
  }),
  component: ProjectsPage,
});

const projects = [
  { name: "Casa Branca com Palmeiras", ratio: "4/5", img: fachada1.url },
  { name: "Residência com Piscina", ratio: "3/4", img: fachada2.url },
  { name: "Casa com Garagem", ratio: "4/5", img: fachada3.url },
  { name: "Fachada com Grandes Vãos", ratio: "3/4", img: fachada4.url },
  { name: "Vista Aérea", ratio: "4/5", img: fachada5.url },
];

function ProjectsPage() {
  return (
    <SiteLayout>
      <section className="pt-40 pb-20">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-6">Projetos</p>
            <h1 className="font-display text-5xl md:text-7xl text-ink max-w-4xl leading-[1.02]">
              Qualidade comprovada <span className="italic">em cada obra.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-2xl text-lg text-foreground/75 leading-relaxed">
              Cada projeto é único, mas todos têm algo em comum: a assinatura de qualidade da Carcki. Nossas esquadrias já transformaram residências, apartamentos e empreendimentos comerciais, sempre garantindo conforto, sofisticação e segurança.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-32">
        <div className="container-x grid md:grid-cols-2 gap-x-6 gap-y-20">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 0.1} className={i % 3 === 0 ? "md:mt-20" : ""}>
              <div className="overflow-hidden bg-stone group" style={{ aspectRatio: p.ratio }}>
                <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" loading="lazy" />
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <h2 className="font-display text-2xl text-ink">{p.name}</h2>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
