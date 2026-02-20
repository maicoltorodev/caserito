"use client"

import React, { useState, useEffect } from 'react'
import { Plus, Search, Edit, Trash2, Image as ImageIcon, Utensils } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn, formatPrice } from '@/lib/utils'
import Link from 'next/link'
import { MenuItem } from '@/lib/cms/types'
import { toast } from 'sonner'

export function MenuItemsTable() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchMenuItems()
  }, [])

  async function fetchMenuItems() {
    try {
      const response = await fetch('/api/menu')
      const data = await response.json()

      if (response.ok) {
        const sortedData = data.sort((a: MenuItem, b: MenuItem) => {
          const categoryOrderA = a.category?.order_index || 0
          const categoryOrderB = b.category?.order_index || 0

          if (categoryOrderA !== categoryOrderB) {
            return categoryOrderA - categoryOrderB
          }
          return a.order_index - b.order_index
        })
        setMenuItems(sortedData)
      } else {
        toast.error('Error al cargar los platillos')
      }
    } catch (error) {
      toast.error('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('¿Estás seguro de eliminar este platillo?')) return

    try {
      const response = await fetch(`/api/menu/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast.success('Platillo eliminado correctamente')
        fetchMenuItems()
      } else {
        toast.error('Error al eliminar el platillo')
      }
    } catch (error) {
      toast.error('Error de conexión')
    }
  }

  if (loading) {
    return (
      <div className="p-20 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#4B2C20] mx-auto"></div>
        <p className="mt-4 text-[#4B2C20]/40 animate-pulse font-serif italic text-sm">Preparando la cocina...</p>
      </div>
    )
  }

  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.tag?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const groupedItems = filteredItems.reduce((acc: Record<string, { items: MenuItem[], order: number }>, item) => {
    const categoryName = item.category?.name || 'Varios'
    const categoryOrder = item.category?.order_index || 9999

    if (!acc[categoryName]) {
      acc[categoryName] = { items: [], order: categoryOrder }
    }
    acc[categoryName].items.push(item)
    return acc
  }, {})

  const sortedCategories = Object.entries(groupedItems)
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([name, data]) => ({ name, items: data.items }))

  return (
    <div className="overflow-x-auto bg-white/20 rounded-3xl overflow-hidden shadow-sm">
      <div className="p-8 border-b border-[#4B2C20]/5 bg-[#4B2C20]/5">
        <div className="relative group max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4B2C20]/30 h-4 w-4 group-focus-within:text-[#4B2C20] transition-colors" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nombre o descripción..."
            className="pl-12 pr-4 py-3.5 w-full bg-white border border-[#4B2C20]/10 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-[#4B2C20]/5 focus:border-[#4B2C20]/20 transition-all text-[#4B2C20] placeholder:text-[#4B2C20]/20"
          />
        </div>
      </div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[#4B2C20]/5 bg-[#4B2C20]/5">
            <th className="px-10 py-6 text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.3em] w-[40%]">Platillo</th>
            <th className="px-10 py-6 text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.3em]">Precio</th>
            <th className="px-10 py-6 text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.3em]">Estado</th>
            <th className="px-10 py-6 text-right text-[10px] font-black text-[#4B2C20]/40 uppercase tracking-[0.3em]">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#4B2C20]/5">
          {sortedCategories.map(({ name, items }) => (
            <React.Fragment key={name}>
              <tr className="bg-[#D4AF37]/5">
                <td colSpan={4} className="px-10 py-4">
                  <div className="flex items-center gap-4">
                    <span className="h-0.5 w-6 bg-[#D4AF37]/20"></span>
                    <span className="text-xs font-black text-[#4B2C20] uppercase tracking-[0.4em]">
                      {name}
                    </span>
                    <Badge className="bg-[#4B2C20] text-[#F5E6CA] border-none text-[9px] h-5 min-w-[20px] justify-center px-1.5 font-bold rounded-lg shadow-sm">
                      {items.length}
                    </Badge>
                  </div>
                </td>
              </tr>
              {items.map((item) => (
                <tr key={item.id} className="group hover:bg-[#4B2C20]/5 transition-all duration-300">
                  <td className="px-10 py-6 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="relative h-16 w-16 mr-6 group-hover:scale-105 transition-transform duration-500 shadow-md rounded-[1.25rem] overflow-hidden">
                        {item.image_url ? (
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full bg-[#4B2C20]/5 flex items-center justify-center">
                            <Utensils className="h-6 w-6 text-[#4B2C20]/10" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col space-y-1">
                        <span className="text-base font-serif font-black text-[#4B2C20] group-hover:text-[#D4AF37] transition-colors">{item.name}</span>
                        <span className="text-[11px] text-[#4B2C20]/40 max-w-[300px] truncate font-bold italic">{item.description}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6 whitespace-nowrap">
                    <span className="text-sm font-black text-[#4B2C20] bg-white px-4 py-2 rounded-xl shadow-sm border border-[#4B2C20]/5">
                      ${formatPrice(item.price)}
                    </span>
                  </td>
                  <td className="px-10 py-6 whitespace-nowrap">
                    <div
                      className={cn(
                        "flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full w-fit shadow-sm",
                        item.is_active ? "text-green-700 bg-green-100" : "text-[#4B2C20]/40 bg-[#4B2C20]/5"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", item.is_active ? "bg-green-600 animate-pulse" : "bg-[#4B2C20]/20")}></span>
                      {item.is_active ? 'Disponible' : 'Oculto'}
                    </div>
                  </td>
                  <td className="px-10 py-5 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                      <Link href={`/admin/menu/${item.id}/edit`}>
                        <Button variant="ghost" size="sm" className="h-11 w-11 p-0 rounded-2xl bg-[#4B2C20] text-[#F5E6CA] hover:bg-[#3D2319] hover:text-[#F5E6CA] shadow-lg shadow-black/10 transition-all active:scale-90">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(item.id)}
                        className="h-11 w-11 p-0 rounded-2xl bg-white border border-red-500/10 text-red-500 hover:bg-red-500 hover:text-white shadow-lg shadow-red-500/5 transition-all active:scale-90"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {menuItems.length === 0 && (
        <div className="p-32 text-center flex flex-col items-center bg-white/40">
          <div className="h-24 w-24 bg-[#4B2C20]/5 rounded-3xl flex items-center justify-center mb-8">
            <Utensils className="h-12 w-12 text-[#4B2C20]/10" />
          </div>
          <h3 className="text-[#4B2C20] font-serif font-black text-3xl mb-4">La cocina está vacía</h3>
          <p className="text-[#4B2C20]/60 text-lg max-w-sm mx-auto mb-10 italic">Comienza a crear el primer platillo de la tradición Caserito.</p>
          <Link href="/admin/menu/new">
            <Button className="bg-[#4B2C20] hover:bg-[#3D2319] text-[#F5E6CA] font-black h-14 px-10 rounded-[1.25rem] shadow-2xl shadow-black/10 transition-all active:scale-95 text-xs uppercase tracking-widest">
              Añadir un Platillo
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
