"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Search, Edit, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { Category } from '@/lib/cms/types'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { Package as PackageIcon } from 'lucide-react'

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchCategories()
    }, [])

    async function fetchCategories() {
        try {
            const response = await fetch('/api/categories')
            const data = await response.json()
            if (response.ok) {
                const sortedData = data.sort((a: Category, b: Category) => a.order_index - b.order_index)
                setCategories(sortedData)
            }
        } catch (error) {
            toast.error('Error al cargar categorías')
        } finally {
            setLoading(false)
        }
    }

    async function handleDelete(id: string) {
        if (!confirm('¿Estás seguro? Esto podría afectar a los platillos vinculados.')) return
        try {
            const response = await fetch(`/api/categories/${id}`, { method: 'DELETE' })
            if (response.ok) {
                toast.success('Categoría eliminada')
                fetchCategories()
            }
        } catch (error) {
            toast.error('Error al eliminar')
        }
    }

    return (
        <div className="space-y-12 pb-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-5xl font-serif text-[#4B2C20] font-black tracking-tighter">Categorías</h1>
                    <p className="text-[#4B2C20]/60 text-base mt-2 font-medium italic">Gestione las secciones de la carta de Caserito</p>
                </div>
                <Link href="/admin/categories/new">
                    <Button className="bg-[#4B2C20] hover:bg-[#3D2319] text-[#F5E6CA] font-black h-14 px-10 rounded-[1.25rem] shadow-xl shadow-black/10 transition-all active:scale-95 text-xs uppercase tracking-widest">
                        <Plus className="mr-3 h-5 w-5" />
                        Crear Sección
                    </Button>
                </Link>
            </div>

            <div className="bg-white/30 backdrop-blur-md rounded-[2.5rem] border border-[#4B2C20]/10 shadow-2xl overflow-hidden">
                {loading ? (
                    <div className="p-24 text-center">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#4B2C20] mx-auto"></div>
                        <p className="mt-6 text-[#4B2C20]/40 font-serif italic text-lg animate-pulse">Sincronizando secciones...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-[#4B2C20]/5 bg-[#4B2C20]/5">
                                    <th className="px-10 py-6 text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.3em]">Nombre de Sección</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.3em]">Orden en Carta</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.3em]">Estado</th>
                                    <th className="px-10 py-6 text-right text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.3em]">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#4B2C20]/5">
                                {categories.map((cat) => (
                                    <tr key={cat.id} className="group hover:bg-[#4B2C20]/5 transition-all duration-300">
                                        <td className="px-10 py-8 whitespace-nowrap">
                                            <div className="flex items-center gap-6">
                                                <div className="h-14 w-14 bg-[#4B2C20] rounded-2xl flex items-center justify-center border border-[#D4AF37]/20 group-hover:scale-105 transition-transform duration-500 shadow-md">
                                                    <PackageIcon className="h-6 w-6 text-[#F5E6CA]" />
                                                </div>
                                                <span className="text-xl font-serif font-black text-[#4B2C20] group-hover:text-[#D4AF37] transition-colors">{cat.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 whitespace-nowrap">
                                            <span className="text-sm font-black text-[#4B2C20] bg-white px-4 py-2 rounded-xl shadow-sm border border-[#4B2C20]/5">
                                                #{cat.order_index}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8 whitespace-nowrap">
                                            <div
                                                className={cn(
                                                    "flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full w-fit shadow-sm",
                                                    cat.is_active ? "text-green-700 bg-green-100" : "text-[#4B2C20]/40 bg-[#4B2C20]/5"
                                                )}
                                            >
                                                <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", cat.is_active ? "bg-green-600 animate-pulse" : "bg-[#4B2C20]/20")}></span>
                                                {cat.is_active ? 'Disponible' : 'Oculta'}
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 whitespace-nowrap text-right">
                                            <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                                                <Link href={`/admin/categories/${cat.id}/edit`}>
                                                    <Button variant="ghost" size="sm" className="h-11 w-11 p-0 rounded-2xl bg-[#4B2C20] text-[#F5E6CA] hover:bg-[#3D2319] hover:text-[#F5E6CA] shadow-lg shadow-black/10 transition-all active:scale-90">
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                </Link>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDelete(cat.id)}
                                                    className="h-11 w-11 p-0 rounded-2xl bg-white border border-red-500/10 text-red-500 hover:bg-red-500 hover:text-white shadow-lg shadow-red-500/5 transition-all active:scale-90"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {!loading && categories.length === 0 && (
                    <div className="p-32 text-center flex flex-col items-center bg-white/40">
                        <PackageIcon className="h-20 w-20 text-[#4B2C20]/10 mb-8" />
                        <h3 className="text-[#4B2C20] font-serif font-black text-3xl mb-4">No hay secciones</h3>
                        <p className="text-[#4B2C20]/60 text-lg max-w-sm mx-auto mb-10 italic">Defina la estructura de su carta (ej: Entradas, Fuertes, Bebidas).</p>
                    </div>
                )}
            </div>
        </div>
    )
}
