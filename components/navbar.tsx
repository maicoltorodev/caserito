"use client"

import { useState } from "react"
import Image from "next/image"

const navLinks = [
  { label: "El Sabor", href: "#inicio" },
  { label: "Menú", href: "#menu" },
  { label: "Nuestra Casa", href: "#nosotros" },
  { label: "Sazón", href: "#testimonios" },
  { label: "Ubícanos", href: "#contacto" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F5E6CA]/90 backdrop-blur-md border-b border-[#4B2C20]/10">
      <div className="mx-auto max-w-7xl px-6 py-3 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Caserito Restaurante"
            width={60}
            height={60}
            className="object-contain"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-2xl tracking-tighter text-[#4B2C20] font-black">
              Caserito
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#4B2C20]/70 font-bold">
              Desde 1993
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-widest text-[#4B2C20]/80 hover:text-[#4B2C20] font-bold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="bg-[#4B2C20] text-[#F5E6CA] px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-[#3D2319] transition-colors duration-300 rounded-xl"
          >
            Pide un Domicilio
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative z-[70] w-12 h-12 flex items-center justify-center bg-[#4B2C20]/10 rounded-xl transition-all duration-300 active:scale-95"
          aria-label={isOpen ? "Cerrar" : "Menú"}
        >
          <div className="flex flex-col gap-1.5 w-6 items-end">
            <span className={`h-0.5 bg-[#4B2C20] rounded-full transition-all duration-300 ${isOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`} />
            <span className={`h-0.5 bg-[#4B2C20] rounded-full transition-all duration-300 ${isOpen ? "opacity-0" : "w-4"}`} />
            <span className={`h-0.5 bg-[#4B2C20] rounded-full transition-all duration-300 ${isOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5"}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#F5E6CA] z-[60] transition-all duration-700 lg:hidden flex flex-col items-center justify-center ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        style={{ height: '100dvh' }}
      >
        <div className="flex flex-col items-center justify-center w-full gap-8 px-6 relative">
          <Image
            src="/images/logo.png"
            alt="Logo Caserito"
            width={120}
            height={120}
            className={`mb-4 transition-all duration-1000 ${isOpen ? "scale-100 rotate-0" : "scale-50 rotate-12"}`}
          />

          <div className="flex flex-col items-center gap-6">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-serif text-4xl text-[#4B2C20] hover:scale-110 transition-all duration-700 transform ${isOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                  }`}
                style={{ transitionDelay: `${isOpen ? i * 100 + 300 : 0}ms` }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="https://wa.me/573124567890"
            target="_blank"
            className={`mt-10 bg-[#4B2C20] text-[#F5E6CA] px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] transition-all duration-1000 shadow-2xl shadow-black/20 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            style={{ transitionDelay: `${isOpen ? 700 : 0}ms` }}
          >
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </nav>
  )
}
