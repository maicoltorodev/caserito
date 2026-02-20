import Image from "next/image"
import { Utensils, Award, Heart } from "lucide-react"

export function AboutSection() {
  return (
    <section id="nosotros" className="py-20 sm:py-32 px-6 bg-[#F5E6CA] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-[#4B2C20]/5 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-20 items-center">
          <div className="relative group">
            <div className="relative aspect-[4/5] sm:aspect-[4/5] rounded-[3rem] overflow-hidden z-10 shadow-2xl border-8 border-white/50">
              <Image
                src="/images/restaurant-interior.webp"
                alt="Interior del Restaurante Caserito"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#4B2C20]/20 mix-blend-multiply" />
            </div>

            <div className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 w-2/3 h-2/3 border-4 border-[#4B2C20]/20 rounded-[3rem] -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />

            <div className="absolute -bottom-4 -left-4 sm:-bottom-8 sm:-left-8 bg-[#4B2C20] p-6 sm:p-10 rounded-[2.5rem] shadow-2xl z-20">
              <p className="text-[#F5E6CA] font-serif text-3xl sm:text-5xl font-bold leading-none mb-1">1993</p>
              <p className="text-[#F5E6CA]/90 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold">Iniciamos el Sueño</p>
            </div>
          </div>

          <div className="relative pt-8 sm:pt-0">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#4B2C20]/10 rounded-full mb-6">
              <p className="text-[#4B2C20] text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold">
                Nuestra Tradición
              </p>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl text-[#4B2C20] mb-8 leading-[1.1] text-balance">
              El sabor de lo <span className="text-accent italic font-medium underline decoration-[#4B2C20]/20 underline-offset-8">hecho en casa</span>
            </h2>

            <div className="space-y-6 text-[#4B2C20]/70 text-base sm:text-lg leading-relaxed max-w-xl">
              <p>
                <strong className="text-[#4B2C20]">Restaurante Caserito</strong> nació en 1993 con una misión simple: llevar a tu mesa la sazón y el amor de la comida del hogar.
              </p>
              <p>
                Cada plato es una obra maestra de la paciencia y la frescura, utilizando ingredientes de nuestra región para garantizar ese sabor que te recuerda a tu familia.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="flex flex-col items-start gap-3 p-4 bg-white/30 rounded-3xl border border-[#4B2C20]/10 hover:border-[#4B2C20]/30 transition-colors group/stat">
                <div className="w-10 h-10 rounded-xl bg-[#4B2C20]/10 flex items-center justify-center text-[#4B2C20] group-hover/stat:bg-[#4B2C20] group-hover/stat:text-[#F5E6CA] transition-all duration-300">
                  <Utensils size={18} />
                </div>
                <div>
                  <p className="font-serif text-2xl text-[#4B2C20]">+30 Años</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#4B2C20]/60 font-bold">De Historia</p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 p-4 bg-white/30 rounded-3xl border border-[#4B2C20]/10 hover:border-[#4B2C20]/30 transition-colors group/stat">
                <div className="w-10 h-10 rounded-xl bg-[#4B2C20]/10 flex items-center justify-center text-[#4B2C20] group-hover/stat:bg-[#4B2C20] group-hover/stat:text-[#F5E6CA] transition-all duration-300">
                  <Heart size={18} />
                </div>
                <div>
                  <p className="font-serif text-2xl text-[#4B2C20]">100%</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#4B2C20]/60 font-bold">Con Amor</p>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-3 p-4 bg-white/30 rounded-3xl border border-[#4B2C20]/10 hover:border-[#4B2C20]/30 transition-colors group/stat">
                <div className="w-10 h-10 rounded-xl bg-[#4B2C20]/10 flex items-center justify-center text-[#4B2C20] group-hover/stat:bg-[#4B2C20] group-hover/stat:text-[#F5E6CA] transition-all duration-300">
                  <Award size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-serif text-2xl text-[#4B2C20]">Garantía</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#4B2C20]/60 font-bold">De Sabor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
