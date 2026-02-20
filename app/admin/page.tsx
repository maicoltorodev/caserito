import { getDashboardStats, getRecentActivity } from '@/lib/supabase/queries'
import { DashboardStats } from '@/components/admin/dashboard-stats'
import { RecentActivity } from '@/components/admin/recent-activity'
import { Utensils, Package, MessageSquare, TrendingUp, ArrowRight, Sparkles } from 'lucide-react'

// Garantiza que el dashboard siempre muestre datos en tiempo real
export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const [stats, activities] = await Promise.all([
    getDashboardStats(),
    getRecentActivity()
  ])

  return (
    <div className="space-y-12 pb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-[#D4AF37] mb-2">
            <Sparkles className="h-4 w-4" />
            <span className="text-[10px] uppercase tracking-[0.4em] font-black">Control de Cocina</span>
          </div>
          <h1 className="text-5xl font-serif text-[#4B2C20] font-black tracking-tighter">Dashboard</h1>
          <p className="text-[#4B2C20]/60 text-base mt-2 font-medium italic">Coordine la tradición culinaria de Caserito en tiempo real</p>
        </div>
      </div>

      <DashboardStats
        menuCount={stats.menuCount}
        activeMenuCount={stats.activeMenuCount}
        categoriesCount={stats.categoriesCount}
        testimonialsCount={stats.testimonialsCount}
        pendingTestimonialsCount={stats.pendingTestimonialsCount}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <RecentActivity activities={activities} />

        <div className="bg-white/40 backdrop-blur-md rounded-[2.5rem] border border-[#4B2C20]/10 p-10 shadow-xl group">
          <div className="flex items-center space-x-4 mb-10">
            <div className="p-3 bg-[#4B2C20] rounded-2xl shadow-md">
              <TrendingUp className="h-6 w-6 text-[#F5E6CA]" />
            </div>
            <h2 className="text-2xl font-serif text-[#4B2C20] font-black uppercase tracking-tighter">Acciones Maestras</h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <a
              href="/admin/menu/new"
              className="group flex items-center p-6 bg-white border border-[#4B2C20]/10 rounded-3xl hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#D4AF37]/5 hover:-translate-y-1"
            >
              <div className="h-14 w-14 bg-[#4B2C20]/5 rounded-2xl flex items-center justify-center mr-6 group-hover:bg-[#D4AF37]/10 transition-colors">
                <Utensils className="h-7 w-7 text-[#4B2C20] group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-black text-[#4B2C20] text-lg transition-colors font-serif">Añadir Platillo</p>
                <p className="text-xs text-[#4B2C20]/40 font-bold uppercase tracking-widest mt-0.5">Cree una nueva experiencia</p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#4B2C20]/20 group-hover:text-[#D4AF37] group-hover:translate-x-2 transition-all" />
            </a>

            <a
              href="/admin/categories/new"
              className="group flex items-center p-6 bg-white border border-[#4B2C20]/10 rounded-3xl hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#D4AF37]/5 hover:-translate-y-1"
            >
              <div className="h-14 w-14 bg-[#4B2C20]/5 rounded-2xl flex items-center justify-center mr-6 group-hover:bg-[#D4AF37]/10 transition-colors">
                <Package className="h-7 w-7 text-[#4B2C20] group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-black text-[#4B2C20] text-lg transition-colors font-serif">Nueva Sección</p>
                <p className="text-xs text-[#4B2C20]/40 font-bold uppercase tracking-widest mt-0.5">Organice su arte culinario</p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#4B2C20]/20 group-hover:text-[#D4AF37] group-hover:translate-x-2 transition-all" />
            </a>

            <a
              href="/admin/testimonials"
              className="group flex items-center p-6 bg-white border border-[#4B2C20]/10 rounded-3xl hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#D4AF37]/5 hover:-translate-y-1"
            >
              <div className="h-14 w-14 bg-[#4B2C20]/5 rounded-2xl flex items-center justify-center mr-6 group-hover:bg-[#D4AF37]/10 transition-colors">
                <MessageSquare className="h-7 w-7 text-[#4B2C20] group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-black text-[#4B2C20] text-lg transition-colors font-serif">Voz del Comensal</p>
                <p className="text-xs text-[#4B2C20]/40 font-bold uppercase tracking-widest mt-0.5">Modere la gratitud de sus clientes</p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#4B2C20]/20 group-hover:text-[#D4AF37] group-hover:translate-x-2 transition-all" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
