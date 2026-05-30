import Image from "next/image";
import { gallery } from "@/lib/data";
import Reveal from "./Reveal";

export default function Gallery() {
  return (
    <section id="instalaciones" className="section">
      <div className="container-custom">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.4em] text-red-500">
              Instalaciones
            </p>
            <h2 className="font-display text-6xl leading-none md:text-8xl">
              UN ESPACIO PREPARADO PARA ENTRENAR DE VERDAD.
            </h2>
          </div>

          <p className="max-w-md text-white/60">
            Fotos verticales tipo reel, pensadas para mostrar el gimnasio con una
            estética más moderna y visual.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((img, index) => (
            <Reveal
                key={img}
            >
                <div
                key={img}
                className="group relative aspect-[9/16] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]"
                >
                <Image
                    src={img}
                    alt={`Instalación Savage ${index + 1}`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-display text-4xl leading-none text-white">
                    SAVAGE
                    </p>
                    <p className="text-sm text-white/60">
                    Centro de Entrenamiento
                    </p>
                </div>
                </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}