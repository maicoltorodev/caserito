const items = [
  "Ajiaco Calientico",
  "Bandeja Paisa",
  "Pechuga a la Plancha",
  "Jugos Naturales",
  "Sancocho de Gallina",
  "Sobrebarriga al Horno",
  "Arroz con Leche",
  "Sazón Casera",
]

export function MarqueeBanner() {
  return (
    <div className="bg-[#4B2C20] py-5 overflow-hidden border-y-2 border-[#D4AF37]/30">
      <div className="flex marquee-scroll whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-10 text-sm uppercase tracking-[0.4em] text-[#F5E6CA] font-bold"
          >
            {item}
            <span className="mx-10 text-[#D4AF37]/50">{"❖"}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
