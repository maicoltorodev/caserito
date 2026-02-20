import { Button } from '@/components/ui/button'
import { Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { MenuItemsTable } from '@/components/admin/menu-items-table'

export default function MenuPage() {
  return (
    <div className="space-y-12 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-[#D4AF37] mb-2">
            <Sparkles className="h-4 w-4" />
            <span className="text-[10px] uppercase tracking-[0.4em] font-black">Carta de la Casa</span>
          </div>
          <h1 className="text-5xl font-serif text-[#4B2C20] font-black tracking-tighter">Nuestro Menú</h1>
          <p className="text-[#4B2C20]/60 text-base mt-2 font-medium italic">Gestione los platillos y secretos culinarios de Caserito</p>
        </div>
        <Link href="/admin/menu/new">
          <Button className="bg-[#4B2C20] hover:bg-[#3D2319] text-[#F5E6CA] font-black h-14 px-10 rounded-[1.25rem] shadow-xl shadow-black/10 transition-all active:scale-95 text-xs uppercase tracking-widest">
            <Plus className="mr-3 h-5 w-5" />
            Agregar Platillo
          </Button>
        </Link>
      </div>

      <div className="bg-white/30 backdrop-blur-md rounded-[2.5rem] border border-[#4B2C20]/10 shadow-2xl overflow-hidden">
        <MenuItemsTable />
      </div>
    </div>
  )
}
