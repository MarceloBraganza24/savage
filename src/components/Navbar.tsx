"use client";

import Image from "next/image";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "@/lib/data";

const whatsappUrl =
  "https://wa.me/5492926509237?text=Hola%20Savage,%20quiero%20información%20para%20empezar%20a%20entrenar";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="#inicio" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <Image src="/images/logo.webp" alt="Savage Centro de Entrenamiento" width={48} height={48} className="rounded-full" />
          <div className="leading-none">
            <p className="font-display text-3xl tracking-wide text-white">SAVAGE</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Centro de Entrenamiento
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-white/60 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <a href={whatsappUrl} target="_blank" className="hidden items-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 md:flex">
          <MessageCircle size={18} />
          Escribinos
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/95 px-5 py-6 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-white/10 px-5 py-4 text-sm font-semibold text-white/75 transition hover:border-red-500/40 hover:bg-red-600/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}

            <a
              href={whatsappUrl}
              target="_blank"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-red-700"
            >
              <MessageCircle size={18} />
              Escribinos por WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}