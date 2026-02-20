import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, Edit, Plus, MessageSquare } from 'lucide-react'
import { cn } from '@/lib/utils'

import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

export interface ActivityItem {
  type: string
  action: string
  entity: string
  created_at: string
}

export function RecentActivity({ activities }: { activities: ActivityItem[] }) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'menu': return { icon: Plus, color: 'text-[#4B2C20]', bgColor: 'bg-[#4B2C20]/10' }
      case 'category': return { icon: Clock, color: 'text-[#4B2C20]', bgColor: 'bg-[#4B2C20]/10' }
      case 'testimonial': return { icon: MessageSquare, color: 'text-[#D4AF37]', bgColor: 'bg-[#D4AF37]/10' }
      default: return { icon: Edit, color: 'text-[#4B2C20]', bgColor: 'bg-[#4B2C20]/5' }
    }
  }

  return (
    <Card className="bg-white/40 backdrop-blur-md border-[#4B2C20]/10 rounded-3xl shadow-xl overflow-hidden">
      <CardHeader className="border-b border-[#4B2C20]/5 bg-[#4B2C20]/5 pb-4">
        <CardTitle className="flex items-center text-[#4B2C20] font-serif text-xl px-2 pt-2">
          <Clock className="mr-3 h-5 w-5 text-[#D4AF37]" />
          Bitácora del Chef
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <div className="space-y-8">
          {activities.length > 0 ? (
            activities.map((activity, index) => {
              const { icon: ActivityIcon, color, bgColor } = getActivityIcon(activity.type)
              // Combinamos tipo, fecha e índice para asegurar una key única
              const itemKey = `activity-${activity.type}-${activity.created_at}-${index}`

              return (
                <div key={itemKey} className="flex items-start space-x-4 group">
                  <div className={cn(
                    "p-2.5 rounded-xl transition-all duration-300 group-hover:scale-110 shadow-sm",
                    bgColor
                  )}>
                    <ActivityIcon className={cn("h-4 w-4", color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black text-[#4B2C20] leading-tight group-hover:text-[#D4AF37] transition-colors cursor-default">
                      {activity.action}
                    </p>
                    <p className="text-[11px] text-[#4B2C20]/60 truncate mb-1.5 flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mr-2" />
                      {activity.entity}
                    </p>
                    <p className="text-[9px] text-[#4B2C20]/40 uppercase tracking-[0.2em] font-black">
                      {formatDistanceToNow(new Date(activity.created_at), { addSuffix: true, locale: es })}
                    </p>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="text-center py-8 text-[#4B2C20]/40 italic text-sm">
              No hay actividad reciente registrada.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
