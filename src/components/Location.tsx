import { MapPin, Navigation } from "lucide-react";
import Reveal from "./Reveal";

export default function Location() {
  return (
    <Reveal>
        <section id="ubicacion" className="section bg-white/[0.02]">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.4em] text-red-500">
                Ubicación
            </p>
            <h2 className="font-display text-6xl leading-none md:text-8xl">
                EN PLENO CORAZÓN DE LA CIUDAD.
            </h2>

            <div className="mt-8 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-600/15 text-red-500">
                <MapPin />
                </div>
                <div>
                <p className="text-2xl font-bold">Belgrano 1316</p>
                <p className="mt-2 text-white/55">
                    Savage Centro de Entrenamiento
                </p>
                </div>
            </div>

            <a
                href="https://www.google.com/maps/search/?api=1&query=Belgrano%201316"
                target="_blank"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 font-semibold transition hover:bg-white hover:text-black"
                >
                <Navigation size={20} />
                Cómo llegar
            </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
            <iframe
                title="Mapa Savage Centro de Entrenamiento"
                src="https://www.google.com/maps?q=Belgrano%201316&output=embed"
                className="h-[420px] w-full grayscale"
                loading="lazy"
                />
            </div>
        </div>
        </section>
    </Reveal>
  );
}