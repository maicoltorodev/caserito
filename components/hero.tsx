"use client"

import Image from "next/image"
import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"

export function Hero() {
  const [clickCount, setClickCount] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const router = useRouter()

  const handleLogoClick = () => {
    setClickCount((prev) => prev + 1)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setClickCount(0), 1000)
  }

  useEffect(() => {
    if (clickCount === 7) {
      router.push("/login")
      setClickCount(0)
    }
  }, [clickCount, router])

  return (
    <section id="inicio" className="relative min-h-[100vh] min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#F5E6CA]">

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes logo-float {
          0%, 100% { 
            transform: translateY(0) scale(1) rotate(-0.5deg); 
          }
          50% { 
            transform: translateY(-20px) scale(1.05) rotate(0.5deg); 
          }
        }
        .animate-logo-float {
          animation: logo-float 6s ease-in-out infinite;
        }
        @keyframes glow-spin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.25; filter: blur(40px); }
          50%       { opacity: 0.40; filter: blur(32px); }
        }
        .logo-halo {
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            #D4AF37,
            #F5C842,
            #C8860A,
            #4B2C20,
            #D4AF37
          );
          animation: glow-spin 10s linear infinite, glow-pulse 5s ease-in-out infinite;
          z-index: 0;
        }
      `}} />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16 sm:pt-24">
        <div className="mb-8 sm:mb-12 flex justify-center animate-logo-float">
          {/* Wrapper relativo para contener halo + logo */}
          <div className="relative flex items-center justify-center">
            {/* Halo giratorio detrás del logo */}
            <div className="logo-halo" />

            {/* Logo encima del halo */}
            <div
              className="relative w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] select-none z-10"
              onClick={handleLogoClick}
            >
              <Image
                src="/images/logo.png"
                alt="Caserito Restaurante Logo"
                fill
                className="drop-shadow-2xl hover:scale-105 transition-all duration-700 cursor-pointer object-contain"
                priority
              />
            </div>
          </div>
        </div>

        <h1 className="sr-only">Caserito - Restaurante de Comida Casera</h1>

        <p className="font-serif text-2xl sm:text-4xl text-[#4B2C20] italic mb-10 sm:mb-14 text-pretty leading-relaxed max-w-2xl mx-auto">
          "Sabor tradicional hecho en casa con amor y la sazón de siempre."
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-stretch sm:items-center px-4 sm:px-0">
          <a
            href="#menu"
            className="bg-[#4B2C20] text-[#F5E6CA] px-10 py-5 text-sm uppercase tracking-[0.3em] font-bold hover:bg-[#3D2319] transition-all duration-300 rounded-2xl shadow-xl shadow-black/20 text-center"
          >
            Ver Menú de Hoy
          </a>
          <a
            href="#contacto"
            className="backdrop-blur-sm border-2 border-[#4B2C20] text-[#4B2C20] px-10 py-5 text-sm uppercase tracking-[0.3em] font-bold hover:bg-[#4B2C20] hover:text-[#F5E6CA] transition-all duration-300 rounded-2xl text-center"
          >
            Donde Estamos
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30">
        <div className="w-px h-20 bg-gradient-to-b from-[#4B2C20] to-transparent" />
      </div>
    </section>
  )
}
