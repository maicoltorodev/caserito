"use client"

import { useState } from "react"
import Image from "next/image"
import { Sparkles, ChefHat, ChevronLeft, ChevronRight, UtensilsCrossed } from "lucide-react"
import { Category, MenuItem } from "@/lib/cms/types"
import { formatPrice } from "@/lib/utils"

interface MenuSectionProps {
  initialCategories: Category[]
  initialMenuItems: MenuItem[]
}

export function MenuSection({ initialCategories, initialMenuItems }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>(
    initialCategories[0]?.id || ""
  )

  const activeCategoryName = initialCategories.find(c => c.id === activeCategory)?.name || ""
  const filteredItems = initialMenuItems.filter(item => item.category_id === activeCategory)

  return (
    <section id="menu" className="py-24 sm:py-32 px-6 bg-[#F5E6CA] relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 left-0 w-1/4 h-full bg-[#4B2C20]/5 -skew-x-12 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-[#4B2C20]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div className="max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#4B2C20]/10 rounded-full mb-6 mx-auto md:mx-0">
              <Sparkles className="text-[#4B2C20] animate-pulse" size={14} />
              <p className="text-[#4B2C20] text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold">
                Nuestra Cocina
              </p>
            </div>
            <h2 className="font-serif text-5xl sm:text-7xl text-[#4B2C20] leading-[1.1] text-balance">
              El Menú de <span className="text-[#D4AF37] italic">Hoy</span>
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-[#4B2C20]/60 italic">
            <ChefHat size={20} className="text-[#4B2C20]" />
            <p>Sabor artesanal desde el corazón</p>
          </div>
        </div>

        {/* Categorías Navigation */}
        <div className="relative mb-12 sm:mb-16">
          {/* Mobile Navigation (Arrows) */}
          <div className="flex md:hidden items-center justify-between gap-4 px-4 py-3 bg-white/40 backdrop-blur-sm rounded-2xl border border-[#4B2C20]/10 shadow-lg">
            <button
              onClick={() => {
                const currentIndex = initialCategories.findIndex(c => c.id === activeCategory)
                const prevIndex = (currentIndex - 1 + initialCategories.length) % initialCategories.length
                setActiveCategory(initialCategories[prevIndex].id)
              }}
              className="p-3 text-[#4B2C20] hover:bg-[#4B2C20]/10 rounded-xl transition-colors active:scale-90"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex-1 text-center min-w-0 px-2">
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#4B2C20]/40 font-black mb-1">
                Sección Actual
              </p>
              <div className="relative overflow-hidden h-8">
                <h3 key={activeCategory} className="font-serif text-xl sm:text-2xl text-[#4B2C20] truncate animate-in fade-in slide-in-from-bottom-2 duration-500 font-black">
                  {activeCategoryName}
                </h3>
              </div>
            </div>

            <button
              onClick={() => {
                const currentIndex = initialCategories.findIndex(c => c.id === activeCategory)
                const nextIndex = (currentIndex + 1) % initialCategories.length
                setActiveCategory(initialCategories[nextIndex].id)
              }}
              className="p-3 text-[#4B2C20] hover:bg-[#4B2C20]/10 rounded-xl transition-colors active:scale-90"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Desktop & Tablet Navigation (Pills) */}
          <div className="hidden md:flex flex-wrap justify-center gap-4 sm:gap-6">
            {initialCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`group relative px-10 py-5 transition-all duration-500 rounded-[2rem] border-2 overflow-hidden whitespace-nowrap ${activeCategory === cat.id
                  ? "bg-[#4B2C20] border-[#4B2C20] text-[#F5E6CA] shadow-2xl shadow-black/20 scale-105"
                  : "bg-white/40 border-[#4B2C20]/10 text-[#4B2C20]/60 hover:border-[#4B2C20]/30 hover:text-[#4B2C20] hover:bg-white/60 shadow-lg shadow-black/5"
                  }`}
              >
                {/* Background Glow Effect on Active */}
                {activeCategory === cat.id && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/20 to-transparent animate-pulse" />
                )}

                <span className={`relative z-10 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-black transition-all duration-500 ${activeCategory === cat.id ? "tracking-[0.25em]" : "group-hover:tracking-[0.25em]"
                  }`}>
                  {cat.name}
                </span>

                {/* Subtle bottom indicator for non-active */}
                {activeCategory !== cat.id && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-[#D4AF37] group-hover:w-1/3 transition-all duration-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Indicators dots for mobile */}
          <div className="flex md:hidden justify-center gap-1.5 mt-6">
            {initialCategories.map((cat) => (
              <div
                key={cat.id}
                className={`h-1 rounded-full transition-all duration-500 ${activeCategory === cat.id ? "w-6 bg-[#4B2C20]" : "w-1.5 bg-[#4B2C20]/20"}`}
              />
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 min-h-[40vh]">
            {filteredItems.map((item, i) => (
              <div
                key={item.id}
                className="group relative flex gap-6 p-5 sm:p-8 bg-white/20 hover:bg-white/40 rounded-[2.5rem] transition-all duration-700 items-start sm:items-center animate-fade-in border-2 border-transparent hover:border-[#4B2C20]/5 shadow-sm hover:shadow-xl hover:shadow-black/5"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Image Container */}
                {item.image_url ? (
                  <div className="relative w-24 h-24 sm:w-36 sm:h-36 flex-shrink-0 overflow-hidden rounded-[2rem] shadow-xl border-4 border-white group-hover:scale-105 transition-all duration-700">
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 96px, 144px"
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                      onError={(e) => {
                        // Si la URL existe pero falla, mostrar fallback
                        const target = e.currentTarget as HTMLImageElement
                        target.style.display = 'none'
                        target.parentElement!.classList.add('no-image')
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 sm:w-36 sm:h-36 rounded-[2rem] bg-[#4B2C20]/8 flex flex-col items-center justify-center flex-shrink-0 border-2 border-[#4B2C20]/10 gap-2 transition-all duration-700 group-hover:bg-[#4B2C20]/12">
                    <UtensilsCrossed size={28} className="text-[#4B2C20]/25 sm:w-9 sm:h-9 group-hover:text-[#D4AF37]/50 transition-colors duration-500" />
                    <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#4B2C20]/20 font-black hidden sm:block">Sin foto</span>
                  </div>
                )}

                <div className="flex-1 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-serif text-xl sm:text-2xl text-[#4B2C20] group-hover:text-[#D4AF37] transition-colors duration-300 leading-tight">
                          {item.name}
                        </h3>
                        {item.tag && (
                          <span className="text-[9px] uppercase tracking-[0.2em] font-bold bg-[#D4AF37] text-white px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
                            {item.tag}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="font-serif text-xl sm:text-2xl text-[#4B2C20] font-black whitespace-nowrap">
                      ${formatPrice(item.price)}
                    </div>
                  </div>

                  <p className="text-[#4B2C20]/70 text-sm sm:text-base leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center space-y-6 animate-fade-in">
            <div className="w-24 h-24 rounded-full bg-[#4B2C20]/5 flex items-center justify-center animate-pulse">
              <ChefHat size={40} className="text-[#4B2C20]/40" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-2xl text-[#4B2C20]">Cocinando...</h3>
              <p className="text-[#4B2C20]/60 max-w-md mx-auto">
                Estamos preparando los mejores ingredientes para esta sección.
              </p>
            </div>
          </div>
        )}

        {/* Bottom CTA or Decoration */}
        <div className="mt-24 text-center">
          <div className="inline-block p-1 bg-gradient-to-r from-transparent via-[#4B2C20]/10 to-transparent w-full h-px mb-8" />
          <p className="text-[#4B2C20]/60 italic font-serif text-lg">
            * Servido con el calor y amor de nuestra casa
          </p>
        </div>
      </div>
    </section>
  )
}
