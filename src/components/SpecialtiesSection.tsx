import { Link } from "react-router-dom";
import { Activity, ArrowUpRight, Bone, Stethoscope, Target } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { categories } from "@/data/products";

const iconMap = {
  bone: Bone,
  target: Target,
  stethoscope: Stethoscope,
  activity: Activity,
};

const SpecialtiesSection = () => (
  <section id="especialidades" className="border-b border-border bg-paper py-20 md:py-28">
    <div className="container-wide">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Especialidades"
          title="Soluções organizadas por aplicação cirúrgica."
          lead="Navegue pelo portfólio por especialidade e encontre o produto adequado para cada procedimento."
        />
        <Link
          to="/produtos"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
        >
          Ver catálogo completo
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, index) => {
          const Icon = iconMap[category.icon];

          return (
            <Link
              key={category.id}
              to={`/especialidades/${category.slug}`}
              className="group flex flex-col rounded-lg border border-border bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground">
                  0{index + 1}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-paper text-primary transition-colors group-hover:bg-gold/15 group-hover:text-gold">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>

              <h3 className="mt-8 text-lg font-semibold text-foreground">{category.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {category.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-primary">
                Explorar linha
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

export default SpecialtiesSection;
