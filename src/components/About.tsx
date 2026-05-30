import { highlights } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="metodo" className="section">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.4em] text-red-500">
              Método Savage
            </p>
            <Reveal>
                <h2 className="font-display text-6xl leading-none md:text-8xl">
                NO SOMOS UN GIMNASIO MÁS.
                </h2>
            </Reveal>
          </div>

          <div>
            <p className="text-xl leading-relaxed text-white/70">
              Savage es un centro de entrenamiento pensado para personas que
              quieren entrenar mejor. Acá no venís solamente a usar máquinas:
              venís a aprender, progresar, ganar fuerza y construir una mejor
              versión de vos.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.title} className="card p-6">
                  <item.icon className="mb-5 text-red-500" size={28} />
                  <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-white/55">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}