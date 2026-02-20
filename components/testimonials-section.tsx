"use client"

import { Star, Quote, Send, ChevronRight, ChevronLeft } from "lucide-react"
import { Testimonial } from "@/lib/cms/types"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface TestimonialsSectionProps {
    initialTestimonials: Testimonial[]
}

export function TestimonialsSection({ initialTestimonials }: TestimonialsSectionProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [step, setStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        comment: "",
        rating: 5,
        customer_name: "",
        honeypot: ""
    })

    const handleSubmit = async () => {
        if (!formData.comment || !formData.customer_name) return

        setIsSubmitting(true)
        try {
            const response = await fetch('/api/testimonials', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                toast.success('¡Gracias por tu opinión!', {
                    description: 'Tu comentario pasará por revisión antes de publicarse.'
                })
                setIsOpen(false)
                setStep(1)
                setFormData({ comment: "", rating: 5, customer_name: "", honeypot: "" })
            } else if (response.status === 429) {
                // Rate limited — mensaje amable, no de error
                toast('¡Ya nos contaste tu experiencia hoy! 🙏', {
                    description: 'Puedes dejar otra reseña mañana. ¡Nos alegra que sigas con nosotros!',
                })
                setIsOpen(false)
            } else {
                toast.error('Algo salió mal', {
                    description: 'Por favor intenta de nuevo en unos momentos.'
                })
            }
        } catch (error) {
            toast.error('Error de conexión', {
                description: 'Verifica tu conexión a internet e intenta de nuevo.'
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    const nextStep = () => {
        if (step === 1 && !formData.comment.trim()) {
            toast.error("Por favor escribe tu comentario")
            return
        }
        if (step === 2 && !formData.customer_name.trim()) {
            toast.error("Por favor escribe tu nombre")
            return
        }
        setStep(step + 1)
    }

    const prevStep = () => setStep(step - 1)

    return (
        <section id="testimonios" className="py-24 sm:py-32 px-6 bg-[#F5E6CA] relative overflow-hidden">
            {/* Elementos decorativos */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#4B2C20]/5 -skew-x-12 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 sm:gap-12 mb-16 sm:mb-24">
                    <div className="max-w-2xl text-center md:text-left">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#4B2C20]/10 rounded-full mb-6 mx-auto md:mx-0">
                            <span className="w-2 h-2 bg-[#4B2C20] rounded-full animate-pulse" />
                            <p className="text-[#4B2C20] text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold">
                                Lo que dicen de nosotros
                            </p>
                        </div>
                        <h2 className="font-serif text-5xl sm:text-7xl text-[#4B2C20] leading-[1.1]">
                            Sabor que cuenta <span className="text-[#D4AF37] italic">historias</span>
                        </h2>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-6">
                        <div className="flex flex-col items-center md:items-end text-center md:text-right">
                            <p className="text-5xl sm:text-6xl font-serif text-[#4B2C20] font-black leading-none mb-2">4.4/5</p>
                            <div className="flex gap-1.5 mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="text-[#D4AF37] fill-[#D4AF37]" size={16} />
                                ))}
                            </div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#4B2C20]/60 font-bold italic">Nuestros clientes aman la sazón</p>
                        </div>

                        <Dialog open={isOpen} onOpenChange={setIsOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" className="rounded-2xl px-10 py-7 font-bold bg-[#4B2C20] text-[#F5E6CA] hover:bg-[#3D2319] shadow-xl shadow-black/10 transition-all border-none">
                                    Contar mi Experiencia
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md bg-[#F5E6CA] border-[#4B2C20]/20 p-0 overflow-hidden gap-0 rounded-[2.5rem]">
                                <DialogTitle className="sr-only">Dejar Testimonio</DialogTitle>
                                <DialogDescription className="sr-only">
                                    Comparte tu experiencia en Restaurante Caserito. Tu opinión nos ayuda a seguir mejorando.
                                </DialogDescription>
                                <div className="p-8 bg-[#4B2C20] border-b border-[#F5E6CA]/10">
                                    <h3 className="text-2xl font-serif text-[#F5E6CA]">Tu Opinión</h3>
                                    <p className="text-[#F5E6CA]/70 text-sm mt-1">¿Qué tal estuvo el sazón de hoy?</p>
                                </div>
                                <div className="p-8 min-h-[350px] flex flex-col">
                                    <AnimatePresence mode="wait">
                                        {step === 1 && (
                                            <motion.div
                                                key="step1"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="flex-1 flex flex-col gap-5"
                                            >
                                                <label className="text-xs font-bold text-[#4B2C20]/60 uppercase tracking-widest">Tu Mensaje</label>
                                                <Textarea
                                                    placeholder="Escribe aquí tu experiencia..."
                                                    className="flex-1 bg-white/40 border-[#4B2C20]/10 focus:border-[#4B2C20]/40 resize-none text-base rounded-2xl text-[#4B2C20]"
                                                    value={formData.comment}
                                                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                                                />
                                                <div className="flex justify-end">
                                                    <Button onClick={nextStep} className="rounded-xl px-8 bg-[#4B2C20] text-[#F5E6CA] hover:bg-[#3D2319]">
                                                        Continuar <ChevronRight className="ml-2 h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </motion.div>
                                        )}
                                        {step === 2 && (
                                            <motion.div
                                                key="step2"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="flex-1 flex flex-col gap-5"
                                            >
                                                <label className="text-xs font-bold text-[#4B2C20]/60 uppercase tracking-widest">¿Cómo te llamas?</label>
                                                <Input
                                                    placeholder="Tu nombre"
                                                    className="bg-white/40 border-[#4B2C20]/10 focus:border-[#4B2C20]/40 text-lg h-14 rounded-2xl text-[#4B2C20]"
                                                    value={formData.customer_name}
                                                    onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                                                />
                                                <div className="flex justify-between mt-auto">
                                                    <Button variant="ghost" onClick={prevStep} className="text-[#4B2C20]/60 hover:text-[#4B2C20]">
                                                        <ChevronLeft className="mr-2 h-4 w-4" /> Atrás
                                                    </Button>
                                                    <Button onClick={nextStep} className="rounded-xl px-8 bg-[#4B2C20] text-[#F5E6CA] hover:bg-[#3D2319]">
                                                        Continuar <ChevronRight className="ml-2 h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </motion.div>
                                        )}
                                        {step === 3 && (
                                            <motion.div
                                                key="step3"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="flex-1 flex flex-col gap-8 items-center justify-center text-center"
                                            >
                                                <label className="text-xs font-bold text-[#4B2C20]/60 uppercase tracking-widest">Califica nuestra sazón</label>
                                                <div className="flex gap-3">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <button
                                                            key={star}
                                                            onClick={() => setFormData({ ...formData, rating: star })}
                                                            className="transition-all hover:scale-125 focus:outline-none"
                                                        >
                                                            <Star
                                                                size={40}
                                                                className={cn(
                                                                    "transition-colors",
                                                                    star <= formData.rating ? "fill-[#D4AF37] text-[#D4AF37]" : "text-[#4B2C20]/10"
                                                                )}
                                                            />
                                                        </button>
                                                    ))}
                                                </div>
                                                <p className="text-[#4B2C20] font-serif italic text-xl">
                                                    {formData.rating === 5 ? "¡Me encantó!" :
                                                        formData.rating >= 4 ? "¡Muy rico!" :
                                                            "Gracias por visitarnos"}
                                                </p>

                                                <div className="flex justify-between w-full mt-auto">
                                                    <Button variant="ghost" onClick={prevStep} className="text-[#4B2C20]/60 hover:text-[#4B2C20]">
                                                        <ChevronLeft className="mr-2 h-4 w-4" /> Atrás
                                                    </Button>
                                                    <Button
                                                        onClick={handleSubmit}
                                                        disabled={isSubmitting}
                                                        className="rounded-xl px-8 bg-[#4B2C20] text-[#F5E6CA] hover:bg-[#3D2319] font-bold"
                                                    >
                                                        {isSubmitting ? 'Enviando...' : 'Publicar'}
                                                        {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
                                                    </Button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                                <div className="flex gap-2 justify-center pb-8">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className={cn("h-1.5 rounded-full transition-all duration-500", step === i ? "w-10 bg-[#4B2C20]" : "w-3 bg-[#4B2C20]/10")} />
                                    ))}
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>

                {initialTestimonials.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                        {initialTestimonials.map((testi, i) => (
                            <div
                                key={testi.id}
                                className="group bg-white/50 border-2 border-[#4B2C20]/5 p-8 sm:p-12 rounded-[2.5rem] hover:border-[#D4AF37]/20 transition-all duration-700 hover:shadow-2xl hover:shadow-black/5 relative flex flex-col justify-between"
                                style={{ transform: `rotate(${i % 2 === 0 ? '-1' : '1'}deg)` }}
                            >
                                <div className="absolute top-8 right-10 text-[#4B2C20] opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Quote size={50} />
                                </div>

                                <div>
                                    <div className="flex gap-1.5 mb-8">
                                        {[...Array(testi.rating)].map((_, i) => (
                                            <Star key={i} className="text-[#D4AF37] fill-[#D4AF37]" size={14} />
                                        ))}
                                    </div>

                                    <p className="text-[#4B2C20]/80 text-lg sm:text-xl italic mb-10 leading-relaxed font-serif">
                                        "{testi.comment}"
                                    </p>
                                </div>

                                <div className="flex items-center gap-5 pt-8 border-t border-[#4B2C20]/10">
                                    <div className="relative shrink-0">
                                        <div className="w-14 h-14 rounded-2xl bg-[#4B2C20] flex items-center justify-center text-[#F5E6CA] font-serif text-2xl font-black shadow-lg">
                                            {testi.customer_name.charAt(0)}
                                        </div>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-serif text-[#4B2C20] text-xl leading-tight mb-1 truncate">{testi.customer_name}</p>
                                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Cliente Caserito</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 px-6 text-center border-4 border-dashed border-[#4B2C20]/10 rounded-[3rem] bg-white/20 max-w-4xl mx-auto">
                        <Quote className="h-20 w-20 text-[#4B2C20]/10 mb-8" />
                        <h3 className="text-3xl sm:text-4xl font-serif text-[#4B2C20] mb-4">¡Sé el primero en opinar!</h3>
                        <p className="text-[#4B2C20]/60 text-xl max-w-md mx-auto leading-relaxed italic">
                            Ven y prueba nuestra sazón tradicional. Tu opinión es lo más importante para nosotros.
                        </p>
                    </div>
                )}
            </div>
        </section>
    )
}
