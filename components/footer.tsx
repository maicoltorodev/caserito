import Image from "next/image"


interface FooterProps {
  restaurantInfo: Record<string, string | null>
}

export function Footer({ restaurantInfo }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#4B2C20] py-20 px-6 relative overflow-hidden border-t-4 border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="relative w-24 h-24 mb-6">
            <Image
              src="/images/logo.png"
              alt="Restaurante Caserito Logo"
              fill
              className="object-contain brightness-110"
            />
          </div>

          <h3 className="font-serif text-4xl text-[#F5E6CA] mb-2 font-black tracking-tighter">Caserito</h3>
          <p className="text-[#D4AF37] text-sm tracking-[0.4em] uppercase mb-12 font-bold max-w-lg">
            {restaurantInfo.description || "Sabor tradicional hecho en casa"}
          </p>



          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 w-full max-w-xl">
            {["Inicio", "Menu", "Nosotros", "Contacto"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs uppercase tracking-[0.2em] font-bold text-[#F5E6CA]/50 hover:text-[#F5E6CA] transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="w-20 h-px bg-[#D4AF37]/30 mb-8" />

          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#F5E6CA]/40 font-bold">
              &copy; {currentYear} {restaurantInfo.name || "Restaurante Caserito"}
            </p>
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#F5E6CA]/30">
              Bogotá, Colombia · Sabor hecho en casa
            </p>
          </div>
        </div>
      </div>

      {/* Elemento decorativo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
    </footer>
  )
}
