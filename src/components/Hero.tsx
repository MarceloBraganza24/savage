import Image from "next/image";
import { ArrowRight, Dumbbell } from "lucide-react";
import Reveal from "./Reveal";

const whatsappUrl =
  "https://wa.me/5492926509237?text=Hola%20Savage,%20quiero%20información%20para%20empezar%20a%20entrenar";

export default function Hero() {
  return (
    <Reveal>
        <section
        id="inicio"
        className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 md:px-10 lg:px-20"
        >
        <Image
            src="/images/mancuernas.jpeg"
            alt="Savage Centro de Entrenamiento"
            fill
            priority
            className="object-cover opacity-45
            relative mx-auto
            drop-shadow-2xl
            animate-pulse"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
        <div className="absolute inset-0 red-gradient" />

        <div className="container-custom relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-200">
                <Dumbbell size={16} />
                Nueva forma de entrenar
            </div>

            <h1 className="font-display text-7xl leading-[0.9] tracking-wide text-white md:text-8xl lg:text-[120px]">
                ENTRENÁ <br />
                CON <span className="text-red-600">PROPÓSITO</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
                Fuerza, salud y rendimiento en un espacio diseñado para progresar.
                Entrenamiento semi personalizado, equipamiento premium y una
                comunidad que empuja.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                href={whatsappUrl}
                target="_blank"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-red-600 px-8 py-4 font-semibold text-white transition hover:bg-red-700"
                >
                Quiero empezar
                <ArrowRight
                    size={20}
                    className="transition group-hover:translate-x-1"
                />
                </a>

                <a
                href="#instalaciones"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
                >
                Ver instalaciones
                </a>
            </div>
            </div>

            <div className="relative hidden lg:block">
            <div className="absolute -inset-8 rounded-full bg-red-600/20 blur-3xl" />
            <Image
                src="/images/logo.webp"
                alt="Logo Savage"
                width={520}
                height={520}
                className="relative mx-auto drop-shadow-2xl"
            />
            </div>
        </div>
        </section>
    </Reveal>
  );
}