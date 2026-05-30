import Image from "next/image";
import { MessageCircle } from "lucide-react";
import Reveal from "./Reveal";

const whatsappUrl =
  "https://wa.me/5492926509237?text=Hola%20Savage,%20quiero%20información%20para%20empezar%20a%20entrenar";

export default function CTA() {
  return (
    <section className="relative overflow-hidden px-5 py-32 text-center md:px-10 lg:px-20">
      <div className="absolute inset-0 red-gradient" />
      <div className="container-custom relative z-10">
        <Reveal>
            <Image
            src="/images/logo.webp"
            alt="Logo Savage"
            width={180}
            height={180}
            className="mx-auto mb-8 rounded-full"
            />
        </Reveal>

         <Reveal>
            <h2 className="mx-auto max-w-4xl font-display text-6xl leading-none md:text-8xl lg:text-9xl">
            TU MEJOR VERSIÓN EMPIEZA HOY.
            </h2>
        </Reveal>

        <Reveal>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
            Escribinos, contanos tu objetivo y te asesoramos para que empieces a
            entrenar en Savage.
            </p>
        </Reveal>

        <Reveal>
            <a
            href={whatsappUrl}
            target="_blank"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-red-600 px-9 py-5 font-bold text-white transition hover:bg-red-700"
            >
            <MessageCircle />
            Escribinos al WhatsApp
            </a>
        </Reveal>
      </div>
    </section>
  );
}