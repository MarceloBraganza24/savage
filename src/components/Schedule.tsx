import { Clock } from "lucide-react";
import Reveal from "./Reveal";

export default function Schedule() {
  return (
    <section id="horarios" className="section">
      <div className="container-custom">
        <Reveal>
            <div className="card relative overflow-hidden p-8 md:p-14">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-600/20 blur-3xl" />

            <div className="relative z-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/15 text-red-500">
                    <Clock size={32} />
                </div>
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.4em] text-red-500">
                    Horarios
                </p>
                <h2 className="font-display text-6xl leading-none md:text-8xl">
                    EMPEZÁ A ENTRENAR CON NOSOTROS.
                </h2>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-3xl bg-white/[0.04] p-8">
                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/45">
                    Lunes a Viernes
                    </p>
                    <p className="font-display text-5xl text-white">
                    7:00 A 11:40
                    </p>
                    <p className="mt-3 font-display text-5xl text-white">
                    13:00 A 21:00
                    </p>
                </div>

                <div className="rounded-3xl bg-red-600 p-8">
                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/70">
                    Sábados
                    </p>
                    <p className="font-display text-5xl text-white">
                    9:00 A 12:30
                    </p>
                    <p className="mt-6 text-sm text-white/80">
                    Escribinos para más información o visitanos en el gimnasio.
                    </p>
                </div>
                </div>
            </div>
            </div>
        </Reveal>
      </div>
    </section>
  );
}