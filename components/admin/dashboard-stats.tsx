import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Utensils, Package, MessageSquare, TrendingUp, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface DashboardStatsProps {
  menuCount: number
  activeMenuCount: number
  categoriesCount: number
  testimonialsCount: number
  pendingTestimonialsCount: number
}

export function DashboardStats({ menuCount, activeMenuCount, categoriesCount, testimonialsCount, pendingTestimonialsCount }: DashboardStatsProps) {
  const stats = [
    {
      title: 'Total Platillos',
      value: menuCount.toString(),
      change: `${activeMenuCount} activos`,
      icon: Utensils,
      color: 'text-[#4B2C20]',
      bgColor: 'bg-[#4B2C20]/10'
    },
    {
      title: 'Secciones',
      value: categoriesCount.toString(),
      change: 'Arquitectura Carta',
      icon: Package,
      color: 'text-[#4B2C20]',
      bgColor: 'bg-[#4B2C20]/10'
    },
    {
      title: 'Testimonios',
      value: testimonialsCount.toString(),
      change: `${pendingTestimonialsCount} pendientes`,
      icon: MessageSquare,
      color: 'text-[#D4AF37]',
      bgColor: 'bg-[#D4AF37]/10'
    },
    {
      title: 'Actividad',
      value: 'Hoy',
      change: 'En tiempo real',
      icon: TrendingUp,
      color: 'text-[#4B2C20]',
      bgColor: 'bg-[#4B2C20]/5'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-white/40 backdrop-blur-md border-[#4B2C20]/10 rounded-3xl shadow-xl group hover:border-[#D4AF37]/40 transition-all duration-500 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full -mr-12 -mt-12 blur-3xl group-hover:bg-[#D4AF37]/10 transition-colors" />

          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.2em]">
              {stat.title}
            </CardTitle>
            <div className={cn("p-2 rounded-xl transition-all duration-300 group-hover:scale-110 shadow-sm", stat.bgColor)}>
              <stat.icon className={cn("h-4 w-4", stat.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-serif text-[#4B2C20] font-black mb-2">{stat.value}</div>
            <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-[#4B2C20]/40">
              <Sparkles className="h-2 w-2 mr-1.5 text-[#D4AF37]/60" />
              {stat.change}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
