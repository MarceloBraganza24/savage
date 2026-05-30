import { services } from "@/lib/data";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section className="section bg-white/[0.02]">
      <div className="container-custom">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.4em] text-red-500">
            Entrenamiento real
          </p>
          <h2 className="font-display text-6xl leading-none md:text-8xl">
            TODO LO QUE NECESITÁS PARA PROGRESAR.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Reveal
            key={service.title}
            >
                <div
                key={service.title}
                className="group card p-7 transition duration-300 hover:-translate-y-2 hover:border-red-500/40"
                >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600/15 text-red-500">
                    <service.icon size={28} />
                </div>
                <h3 className="mb-4 text-xl font-bold">{service.title}</h3>
                <p className="text-sm leading-relaxed text-white/55">
                    {service.text}
                </p>
                </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}