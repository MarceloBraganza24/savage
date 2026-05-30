import { stats } from "@/lib/data";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="section bg-white/[0.02]">
      <div className="container-custom">
        <div className="grid gap-5 md:grid-cols-4">
          {stats.map((stat) => (
            <Reveal
            key={stat.label}
            >
                <div key={stat.label} className="card p-8 text-center">
                <p className="font-display text-6xl text-red-600 md:text-7xl">
                    {stat.value}
                </p>
                <p className="mt-2 text-sm uppercase tracking-[0.25em] text-white/50">
                    {stat.label}
                </p>
                </div>
          </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}