"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Save, Info, MapPin, Phone, Instagram, Clock, Loader2, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface SettingsFormProps {
    initialData: Record<string, string>
}

export default function SettingsForm({ initialData }: SettingsFormProps) {
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState(initialData)
    const router = useRouter()

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setSaving(true)

        try {
            const response = await fetch('/api/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (response.ok) {
                toast.success('¡Configuración de Caserito actualizada!')
                router.refresh()
            } else {
                toast.error('Error al actualizar la configuración')
            }
        } catch (error) {
            toast.error('Error de conexión')
        } finally {
            setSaving(false)
        }
    }

    return (
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-16 pb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 -mt-8 sticky top-0 bg-[#F5E6CA]/95 backdrop-blur-md py-8 z-10 border-b border-[#4B2C20]/5">
                <div>
                    <div className="flex items-center gap-2 text-[#D4AF37] mb-2">
                        <Sparkles className="h-4 w-4" />
                        <span className="text-[10px] uppercase tracking-[0.4em] font-black">Identidad de Marca</span>
                    </div>
                    <h1 className="text-5xl font-serif text-[#4B2C20] font-black tracking-tighter">Configuración</h1>
                    <p className="text-[#4B2C20]/60 text-base mt-2 font-medium italic">Defina la esencia y alma digital de Caserito</p>
                </div>
                <Button
                    type="submit"
                    disabled={saving}
                    className="bg-[#4B2C20] hover:bg-[#3D2319] text-[#F5E6CA] font-black h-14 px-12 rounded-[1.25rem] shadow-xl shadow-black/10 transition-all active:scale-95 min-w-[200px] text-xs uppercase tracking-widest"
                >
                    {saving ? <Loader2 className="h-4 w-4 animate-spin mr-3" /> : <Save className="h-4 w-4 mr-3" />}
                    {saving ? 'Guardando...' : 'Guardar Cambios'}
                </Button>
            </div>

            {/* Sección: Identidad */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[#D4AF37]">
                        <div className="h-10 w-10 bg-[#4B2C20] rounded-xl flex items-center justify-center shadow-md">
                            <Info className="h-5 w-5 text-[#F5E6CA]" />
                        </div>
                        <h2 className="text-xs uppercase tracking-[0.3em] font-black text-[#4B2C20]">Propósito Culinario</h2>
                    </div>
                    <p className="text-sm text-[#4B2C20]/60 leading-relaxed font-bold italic pr-8">
                        La voz y el alma de su marca. Estos detalles definen cómo se presenta su arte casero ante el mundo.
                    </p>
                </div>

                <Card className="lg:col-span-2 bg-white/50 backdrop-blur-md border border-[#4B2C20]/10 shadow-2xl rounded-[2.5rem] overflow-hidden">
                    <CardContent className="p-10 space-y-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Nombre del Restaurante</Label>
                                <Input
                                    value={formData.name || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                    className="bg-white border-[#4B2C20]/10 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base"
                                />
                            </div>
                            <div className="space-y-4">
                                <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Instagram (@usuario)</Label>
                                <div className="relative group">
                                    <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4B2C20]/20 group-focus-within:text-[#D4AF37] transition-colors" />
                                    <Input
                                        value={formData.instagram || ''}
                                        onChange={(e) => setFormData(prev => ({ ...prev, instagram: e.target.value }))}
                                        className="bg-white border-[#4B2C20]/10 h-14 pl-12 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base placeholder:text-[#4B2C20]/20"
                                        placeholder="@caserito_cocina"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Filosofía de Cocina (Eslogan)</Label>
                            <Textarea
                                value={formData.description || ''}
                                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                rows={3}
                                className="bg-white border-[#4B2C20]/10 focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] resize-none py-6 px-6 rounded-2xl font-bold text-base placeholder:text-[#4B2C20]/20 leading-relaxed"
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Sección: Localización y Contacto */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-[#4B2C20]/5 pt-16">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[#D4AF37]">
                        <div className="h-10 w-10 bg-[#4B2C20] rounded-xl flex items-center justify-center shadow-md">
                            <MapPin className="h-5 w-5 text-[#F5E6CA]" />
                        </div>
                        <h2 className="text-xs uppercase tracking-[0.3em] font-black text-[#4B2C20]">Ubicación y Sabor</h2>
                    </div>
                    <p className="text-sm text-[#4B2C20]/60 leading-relaxed font-bold italic pr-8">
                        Facilite la llegada de sus comensales. Una ubicación clara proyecta cercanía y calidez.
                    </p>
                </div>

                <Card className="lg:col-span-2 bg-white/50 backdrop-blur-md border border-[#4B2C20]/10 shadow-2xl rounded-[2.5rem] overflow-hidden">
                    <CardContent className="p-10 space-y-10">
                        <div className="space-y-4">
                            <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Dirección Física</Label>
                            <div className="relative group">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4B2C20]/20 group-focus-within:text-[#D4AF37] transition-colors" />
                                <Input
                                    value={formData.address || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                                    className="bg-white border-[#4B2C20]/10 h-14 pl-12 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Línea Telefónica</Label>
                                <div className="relative group">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4B2C20]/20 group-focus-within:text-[#D4AF37] transition-colors" />
                                    <Input
                                        value={formData.phone || ''}
                                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                        className="bg-white border-[#4B2C20]/10 h-14 pl-12 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base"
                                    />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Vínculo de WhatsApp</Label>
                                <Input
                                    value={formData.whatsapp || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                                    className="bg-white border-[#4B2C20]/10 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base placeholder:text-[#4B2C20]/20"
                                    placeholder="https://wa.me/57..."
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Sección: Horarios */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-[#4B2C20]/5 pt-16">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[#D4AF37]">
                        <div className="h-10 w-10 bg-[#4B2C20] rounded-xl flex items-center justify-center shadow-md">
                            <Clock className="h-5 w-5 text-[#F5E6CA]" />
                        </div>
                        <h2 className="text-xs uppercase tracking-[0.3em] font-black text-[#4B2C20]">Tiempos de Gracia</h2>
                    </div>
                    <p className="text-sm text-[#4B2C20]/60 leading-relaxed font-bold italic pr-8">
                        La hospitalidad no tiene prisa. Defina sus momentos de atención para recibir a cada comensal.
                    </p>
                </div>

                <Card className="lg:col-span-2 bg-white/50 backdrop-blur-md border border-[#4B2C20]/10 shadow-2xl rounded-[2.5rem] overflow-hidden">
                    <CardContent className="p-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            <div className="space-y-4">
                                <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Días Laborales</Label>
                                <Input
                                    value={formData.hours_week || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, hours_week: e.target.value }))}
                                    className="bg-white border-[#4B2C20]/10 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base"
                                    placeholder="Lun - Jue: 12pm - 9pm"
                                />
                            </div>
                            <div className="space-y-4">
                                <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Fin de Semana</Label>
                                <Input
                                    value={formData.hours_weekend || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, hours_weekend: e.target.value }))}
                                    className="bg-white border-[#4B2C20]/10 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base"
                                    placeholder="Vie - Sab: 12pm - 11pm"
                                />
                            </div>
                            <div className="space-y-4">
                                <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Día del Señor (Dom)</Label>
                                <Input
                                    value={formData.hours_sunday || ''}
                                    onChange={(e) => setFormData(prev => ({ ...prev, hours_sunday: e.target.value }))}
                                    className="bg-white border-[#4B2C20]/10 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base"
                                    placeholder="12pm - 8pm"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </form>
    )
}
