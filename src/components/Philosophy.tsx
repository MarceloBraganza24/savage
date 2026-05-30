import Image from "next/image";
import Reveal from "./Reveal";

export default function Philosophy() {
  return (
    <section className="relative overflow-hidden px-5 py-32 md:px-10 lg:px-20">
      <div className="absolute inset-0 bg-red-600/10" />
      <Image
        src="/images/pieza-atras.png"
        alt="Filosofía Savage"
        fill
        className="object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-black/75" />

      <div className="container-custom relative z-10 text-center">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.4em] text-red-500">
          Nuestra filosofía
        </p>

        <Reveal>
            <h2 className="mx-auto max-w-5xl font-display text-6xl leading-none md:text-8xl lg:text-9xl">
            LA DISCIPLINA TE LLEVA DONDE LA MOTIVACIÓN NO ALCANZA.
            </h2>
        </Reveal>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-white/65">
          En Savage entrenamos con intención. Técnica, progresión, constancia y
          acompañamiento para que cada persona pueda construir resultados reales.
        </p>
      </div>
    </section>
  );
}