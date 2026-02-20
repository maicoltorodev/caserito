"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Star, Trash2, CheckCircle, XCircle, MessageSquare } from 'lucide-react'
import { toast } from 'sonner'
import { Testimonial } from '@/lib/cms/types'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

interface TestimonialsListProps {
    initialTestimonials: Testimonial[]
}

export default function TestimonialsList({ initialTestimonials }: TestimonialsListProps) {
    const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials)
    const router = useRouter()

    async function handleToggleStatus(testimonial: Testimonial) {
        try {
            const response = await fetch(`/api/testimonials/${testimonial.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    is_approved: !testimonial.is_approved
                }),
            })

            if (response.ok) {
                toast.success(testimonial.is_approved ? 'Testimonio ocultado' : 'Testimonio aprobado')
                setTestimonials(prev => prev.map(t =>
                    t.id === testimonial.id ? { ...t, is_approved: !t.is_approved } : t
                ))
                router.refresh()
            }
        } catch (error) {
            toast.error('Error al actualizar estado')
        }
    }

    async function handleDelete(id: string) {
        if (!confirm('¿Estás seguro de eliminar este testimonio?')) return
        try {
            const response = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' })
            if (response.ok) {
                toast.success('Testimonio eliminado')
                setTestimonials(prev => prev.filter(t => t.id !== id))
                router.refresh()
            }
        } catch (error) {
            toast.error('Error al eliminar')
        }
    }

    return (
        <div className="bg-white/30 backdrop-blur-md rounded-[2.5rem] border border-[#4B2C20]/10 shadow-2xl overflow-hidden">
            <div className="divide-y divide-[#4B2C20]/5">
                {testimonials.map((testi) => (
                    <div key={testi.id} className="p-10 group hover:bg-[#4B2C20]/5 transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                            <div className="space-y-4 flex-1">
                                <div className="flex items-center gap-5">
                                    <div className="h-14 w-14 bg-[#4B2C20] rounded-2xl flex items-center justify-center border border-[#D4AF37]/20 text-[#F5E6CA] font-serif font-black text-2xl shadow-md transition-transform group-hover:scale-105">
                                        {testi.customer_name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-serif font-black text-[#4B2C20] group-hover:text-[#D4AF37] transition-colors">{testi.customer_name}</h3>
                                        <div className="flex gap-1.5 mt-1.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={14}
                                                    className={cn(
                                                        "transition-all",
                                                        i < testi.rating ? "fill-[#D4AF37] text-[#D4AF37]" : "text-[#4B2C20]/10"
                                                    )}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <Badge
                                        className={cn(
                                            "ml-4 px-4 py-1.5 rounded-full text-[9px] uppercase tracking-[0.2em] font-black border-none shadow-sm",
                                            testi.is_approved ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                                        )}
                                    >
                                        {testi.is_approved ? 'Público' : 'Moderación'}
                                    </Badge>
                                </div>
                                <div className="relative">
                                    <p className="text-[#4B2C20] italic leading-relaxed text-lg pl-6 border-l-4 border-[#D4AF37]/30 bg-white/40 py-6 rounded-r-[1.5rem] pr-8 font-serif">
                                        "{testi.comment}"
                                    </p>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[10px] text-[#4B2C20]/40 uppercase tracking-[0.2em] font-black">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[#D4AF37]">Recibido:</span>
                                        <span>{new Date(testi.created_at).toLocaleDateString()}</span>
                                    </div>
                                    {!testi.is_approved && (
                                        <div className="flex items-center gap-2 text-orange-700/80 bg-orange-100 px-3 py-1.5 rounded-lg">
                                            <span className="animate-pulse">⚠️ Pendiente de revisión</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex gap-3 self-end md:self-start pt-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleToggleStatus(testi)}
                                    className={cn(
                                        "h-12 px-6 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-sm border-2",
                                        testi.is_approved
                                            ? "border-orange-500/20 text-orange-600 bg-white hover:bg-orange-500 hover:text-white"
                                            : "border-green-500/20 text-green-600 bg-white hover:bg-green-500 hover:text-white"
                                    )}
                                >
                                    {testi.is_approved ? <XCircle className="h-4 w-4 mr-2" /> : <CheckCircle className="h-4 w-4 mr-2" />}
                                    {testi.is_approved ? 'Ocultar' : 'Aprobar'}
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDelete(testi.id)}
                                    className="h-12 w-12 p-0 rounded-2xl bg-white border border-red-500/10 text-red-500 hover:bg-red-500 hover:text-white shadow-sm transition-all active:scale-90"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
                {testimonials.length === 0 && (
                    <div className="p-32 text-center flex flex-col items-center bg-white/40">
                        <MessageSquare className="h-20 w-20 text-[#4B2C20]/10 mb-8" />
                        <h3 className="text-[#4B2C20] font-serif font-black text-3xl mb-4">Silencio en la mesa</h3>
                        <p className="text-[#4B2C20]/60 text-lg max-w-sm mx-auto italic font-bold">No hay testimonios pendientes por moderar en este momento.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
