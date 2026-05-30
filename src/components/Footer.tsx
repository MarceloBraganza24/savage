import Image from "next/image";
import {
  MapPin,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 md:px-10 lg:px-20">
      <div className="container-custom flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.webp"
            alt="Savage"
            width={52}
            height={52}
            className="rounded-full"
          />
          <div>
            <p className="font-display text-3xl">SAVAGE</p>
            <p className="text-xs uppercase tracking-[0.25em] text-white/45">
              Centro de Entrenamiento
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-white/60">
          <a
            href="https://www.instagram.com/savage.entrenamiento"
            target="_blank"
            className="flex items-center gap-2 hover:text-white"
          >
            <span>📸</span>
          </a>

          <a
            href="https://wa.me/5492926509237"
            target="_blank"
            className="flex items-center gap-2 hover:text-white"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Belgrano%201316"
            target="_blank"
            className="flex items-center gap-2 hover:text-white"
          >
            <MapPin size={18} />
            Belgrano 1316
          </a>
        </div>
      </div>
    </footer>
  );
}