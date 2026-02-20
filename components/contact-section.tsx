import { MapPin, Clock, Phone, Instagram, Send } from "lucide-react"

interface ContactSectionProps {
  restaurantInfo: Record<string, string | null>
}

export function ContactSection({ restaurantInfo }: ContactSectionProps) {
  return (
    <section id="contacto" className="py-20 sm:py-32 px-6 relative overflow-hidden bg-[#F5E6CA]">
      <div className="absolute top-0 left-0 w-1/3 h-full bg-[#4B2C20]/5 skew-x-12 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-24">
          <div className="max-w-2xl text-center sm:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#4B2C20]/10 rounded-full mb-6">
              <p className="text-[#4B2C20] text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold">
                Visítanos en nuestra casa
              </p>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#4B2C20] leading-[1.1] text-balance">
              Ven a disfrutar del mejor <span className="text-[#D4AF37] italic">sabor de hogar</span>
            </h2>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-[10px] sm:text-sm text-[#4B2C20]/60 uppercase tracking-widest mb-4 font-bold">¿Tienes hambre?</p>
            <a
              href={restaurantInfo.whatsapp || "https://wa.me/573124567890"}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 bg-[#4B2C20] text-[#F5E6CA] px-10 py-5 rounded-2xl hover:bg-[#3D2319] transition-all shadow-xl shadow-black/20 w-full sm:w-auto font-bold uppercase tracking-widest text-xs"
            >
              <Send size={18} />
              Pedir por WhatsApp
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 items-start">
          <div className="lg:col-span-1 space-y-6">
            <div className="group bg-white/40 backdrop-blur-sm border border-[#4B2C20]/10 p-8 rounded-[2.5rem] hover:border-[#4B2C20]/40 transition-all duration-300 shadow-sm">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-[#4B2C20]/10 flex items-center justify-center text-[#4B2C20] group-hover:bg-[#4B2C20] group-hover:text-[#F5E6CA] transition-all duration-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#4B2C20] mb-2">Ubicación</h3>
                  <p className="text-[#4B2C20]/70 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                    {restaurantInfo.address || "Calle de la Sazón #15-84\nBogotá, Colombia"}
                  </p>
                </div>
              </div>
            </div>

            <div className="group bg-white/40 backdrop-blur-sm border border-[#4B2C20]/10 p-8 rounded-[2.5rem] hover:border-[#4B2C20]/40 transition-all duration-300 shadow-sm">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-[#4B2C20]/10 flex items-center justify-center text-[#4B2C20] group-hover:bg-[#4B2C20] group-hover:text-[#F5E6CA] transition-all duration-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#4B2C20] mb-2">Horario</h3>
                  <div className="text-[#4B2C20]/70 space-y-2 text-sm sm:text-base font-medium">
                    <p className="flex justify-between gap-4"><span>Lun - Sáb:</span> {restaurantInfo.hours_week || "11:30 AM - 4:00 PM"}</p>
                    <p className="flex justify-between gap-4"><span>Dom y Festivos:</span> {restaurantInfo.hours_weekend || "11:30 AM - 5:00 PM"}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="group bg-white/40 backdrop-blur-sm border border-[#4B2C20]/10 p-8 rounded-[2.5rem] hover:border-[#4B2C20]/40 transition-all duration-300 shadow-sm">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-[#4B2C20]/10 flex items-center justify-center text-[#4B2C20] group-hover:bg-[#4B2C20] group-hover:text-[#F5E6CA] transition-all duration-500">
                  <Instagram size={24} />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#4B2C20] mb-2">Social</h3>
                  <div className="space-y-1">
                    <a href={`https://instagram.com/${restaurantInfo.instagram || "caserito.restaurante"}`} target="_blank" className="block text-[#4B2C20]/70 hover:text-[#4B2C20] transition-colors text-sm sm:text-base font-bold">@{restaurantInfo.instagram || "caserito.restaurante"}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 relative">
            <div className="relative aspect-square sm:aspect-video lg:aspect-square xl:aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63622.25515939368!2d-74.11897048046878!3d4.701954999706557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9bb0038f0c17%3A0xf64cc1bad62bc4e9!2sRestaurante%20Caserito!5e0!3m2!1ses-419!2sco!4v1771613382635!5m2!1ses-419!2sco"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Restaurante Caserito en Google Maps"
                className="grayscale opacity-80 contrast-125"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#4B2C20]/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#4B2C20]/5 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
