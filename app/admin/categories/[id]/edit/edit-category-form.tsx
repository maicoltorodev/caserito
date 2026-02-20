"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Save, Loader2, Package, Sparkles } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import Link from 'next/link'
import { toast } from 'sonner'
import { Category } from '@/lib/cms/types'

interface EditCategoryFormProps {
    category: Category
}

export default function EditCategoryForm({ category }: EditCategoryFormProps) {
    const router = useRouter()
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState({
        name: category.name,
        description: category.description || '',
        order_index: category.order_index.toString(),
        is_active: category.is_active
    })

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setSaving(true)

        try {
            const categoryData = {
                ...formData,
                order_index: parseInt(formData.order_index) || 0
            }

            const response = await fetch(`/api/categories/${category.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(categoryData),
            })

            if (response.ok) {
                toast.success('¡Sección actualizada correctamente!')
                router.push('/admin/categories')
            } else {
                const error = await response.json()
                toast.error(error.error || 'Error al actualizar')
            }
        } catch (error) {
            toast.error('Error de conexión')
        } finally {
            setSaving(false)
        }
    }

    return (
        <form onSubmit={onSubmit} className="space-y-12 max-w-4xl mx-auto pb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="flex items-center gap-6">
                    <Link href="/admin/categories">
                        <Button variant="ghost" type="button" size="sm" className="h-14 w-14 rounded-full bg-white border border-[#4B2C20]/10 hover:bg-[#4B2C20] hover:text-[#F5E6CA] transition-all shadow-sm">
                            <ArrowLeft className="h-6 w-6" />
                        </Button>
                    </Link>
                    <div>
                        <div className="flex items-center gap-2 text-[#D4AF37] mb-2">
                            <Sparkles className="h-4 w-4" />
                            <span className="text-[10px] uppercase tracking-[0.4em] font-black">Refinamiento de Carta</span>
                        </div>
                        <h1 className="text-5xl font-serif text-[#4B2C20] font-black tracking-tighter">Editar Sección</h1>
                        <p className="text-[#4B2C20]/60 text-base mt-2 font-medium italic">Ajuste los parámetros de la categoría "{formData.name}"</p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <Link href="/admin/categories" className="flex-1 md:flex-none">
                        <Button variant="ghost" type="button" className="w-full text-[#4B2C20]/40 hover:text-[#4B2C20] hover:bg-[#4B2C20]/5 h-14 px-10 rounded-2xl font-black uppercase tracking-widest text-[10px]">
                            Cancelar
                        </Button>
                    </Link>
                    <Button
                        type="submit"
                        disabled={saving}
                        className="flex-1 md:flex-none bg-[#4B2C20] hover:bg-[#3D2319] text-[#F5E6CA] font-black h-14 px-12 rounded-2xl shadow-xl shadow-black/10 transition-all active:scale-95 text-[10px] uppercase tracking-widest"
                    >
                        {saving ? <Loader2 className="h-4 w-4 animate-spin mr-3" /> : <Save className="h-4 w-4 mr-3" />}
                        {saving ? 'Guardando...' : 'Guardar Sección'}
                    </Button>
                </div>
            </div>

            <Card className="bg-white/50 backdrop-blur-md border border-[#4B2C20]/10 shadow-2xl rounded-[2.5rem] overflow-hidden">
                <CardHeader className="p-10 border-b border-[#4B2C20]/5 bg-[#4B2C20]/5">
                    <CardTitle className="text-xs uppercase tracking-[0.4em] text-[#4B2C20]/40 font-black">Parámetros Culinarios</CardTitle>
                </CardHeader>
                <CardContent className="p-10 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-4">
                            <Label htmlFor="name" className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Nombre Maestro *</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                className="bg-white border-[#4B2C20]/10 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base placeholder:text-[#4B2C20]/20"
                                required
                            />
                        </div>

                        <div className="space-y-4">
                            <Label htmlFor="order_index" className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Posición en Carta</Label>
                            <Input
                                id="order_index"
                                type="number"
                                value={formData.order_index}
                                onChange={(e) => setFormData(prev => ({ ...prev, order_index: e.target.value }))}
                                className="bg-white border-[#4B2C20]/10 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] font-bold text-base"
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <Label htmlFor="description" className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">Descripción / Nota al Pie</Label>
                        <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            rows={3}
                            className="bg-white border-[#4B2C20]/10 focus-visible:ring-[#4B2C20]/10 text-[#4B2C20] resize-none py-6 px-6 rounded-2xl font-bold text-base placeholder:text-[#4B2C20]/20 leading-relaxed"
                            placeholder="Breve reseña sobre lo que el comensal encontrará aquí..."
                        />
                    </div>

                    <div className="flex items-center space-x-4 p-6 bg-[#4B2C20]/5 border-2 border-[#4B2C20]/5 rounded-[2rem] transition-all hover:border-[#D4AF37]/20">
                        <Checkbox
                            id="is_active"
                            checked={formData.is_active}
                            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: !!checked }))}
                            className="h-6 w-6 border-[#4B2C20]/20 data-[state=checked]:bg-[#4B2C20] data-[state=checked]:border-[#4B2C20] rounded-lg"
                        />
                        <div className="flex flex-col">
                            <Label htmlFor="is_active" className="text-base font-black text-[#4B2C20] cursor-pointer">Sección Activa</Label>
                            <span className="text-xs text-[#4B2C20]/60 font-bold italic">Si se desactiva, esta categoría y sus platos dejarán de ser visibles.</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </form>
    )
}
