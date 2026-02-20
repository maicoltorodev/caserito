"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Save, Loader2, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'
import { Category } from '@/lib/cms/types'
import { ImageUpload } from '@/components/admin/image-upload'
import { cn } from '@/lib/utils'

export default function NewMenuItemPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category_id: '',
    image_url: '',
    tag: '',
    is_active: true
  })

  useEffect(() => {
    fetchCategories()
  }, [])

  async function fetchCategories() {
    try {
      const response = await fetch('/api/categories')
      const data = await response.json()

      if (response.ok) {
        setCategories(data)
      }
    } catch (error) {
      toast.error('Error al cargar categorías')
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    try {
      const menuItemData = {
        ...formData,
        price: parseFloat(formData.price),
        order_index: 0,
        tag: formData.tag || null
      }

      const response = await fetch('/api/menu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(menuItemData),
      })

      if (response.ok) {
        toast.success('¡Creación exitosa, Chef!')
        router.push('/admin/menu')
      } else {
        const error = await response.json()
        toast.error(error.error || 'Error al crear el platillo')
      }
    } catch (error) {
      toast.error('Error de conexión')
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex items-center gap-6">
          <Link href="/admin/menu">
            <Button variant="ghost" size="sm" className="h-14 w-14 rounded-full bg-white border border-[#4B2C20]/10 hover:bg-[#4B2C20] hover:text-[#F5E6CA] transition-all shadow-sm">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2 text-[#D4AF37] mb-2">
              <Sparkles className="h-4 w-4" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-black">Sazón Tradicional</span>
            </div>
            <h1 className="text-5xl font-serif text-[#4B2C20] font-black tracking-tighter">Nuevo Platillo</h1>
            <p className="text-[#4B2C20]/60 text-base mt-2 font-medium italic">Incorpore una nueva joya culinaria a la carta de Caserito</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Link href="/admin/menu" className="flex-1 md:flex-none">
            <Button variant="ghost" className="w-full text-[#4B2C20]/40 hover:text-[#4B2C20] hover:bg-[#4B2C20]/5 h-14 px-10 rounded-2xl font-black uppercase tracking-widest text-[10px]">
              Cerrar
            </Button>
          </Link>
          <Button
            onClick={onSubmit}
            disabled={loading}
            className="flex-1 md:flex-none bg-[#4B2C20] hover:bg-[#3D2319] text-[#F5E6CA] font-black h-14 px-12 rounded-2xl shadow-xl shadow-black/10 transition-all active:scale-95 text-[10px] uppercase tracking-widest"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-3" /> : <Save className="h-4 w-4 mr-3" />}
            {loading ? 'Guardando...' : 'Añadir Plato'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10">
        <Card className="bg-white/50 backdrop-blur-md border-[#4B2C20]/10 shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-10 border-b border-[#4B2C20]/5 bg-[#4B2C20]/5">
            <CardTitle className="text-xs uppercase tracking-[0.4em] text-[#4B2C20]/40 font-black">Esencia y Detalles</CardTitle>
          </CardHeader>
          <CardContent className="p-10 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-xs uppercase tracking-widest text-[#4B2C20]/70 font-black ml-1">Nombre del Platillo *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-white border-[#4B2C20]/25 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/20 focus-visible:border-[#4B2C20]/50 text-[#4B2C20] font-bold text-base placeholder:text-[#4B2C20]/30"
                  placeholder="Ej: Bandeja Paisa Especial"
                  required
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="price" className="text-xs uppercase tracking-widest text-[#4B2C20]/70 font-black ml-1">Precio Sugerido (COP) *</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                  className="bg-white border-[#4B2C20]/25 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/20 focus-visible:border-[#4B2C20]/50 text-[#4B2C20] font-bold text-base placeholder:text-[#4B2C20]/30"
                  placeholder="35000"
                  required
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="category" className="text-xs uppercase tracking-widest text-[#4B2C20]/70 font-black ml-1">Sección en la Carta *</Label>
                <Select value={formData.category_id} onValueChange={(value) => setFormData(prev => ({ ...prev, category_id: value }))}>
                  <SelectTrigger className="bg-white border-[#4B2C20]/25 h-14 rounded-2xl focus:ring-[#4B2C20]/20 text-[#4B2C20] font-bold text-base">
                    <SelectValue placeholder="Selecciona una sección" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#F5E6CA] border-[#4B2C20]/15 text-[#4B2C20] rounded-xl">
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id} className="focus:bg-[#4B2C20] focus:text-[#F5E6CA] font-bold">
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label htmlFor="tag" className="text-xs uppercase tracking-widest text-[#4B2C20]/70 font-black ml-1">Distintivo (Opcional)</Label>
                <Input
                  id="tag"
                  value={formData.tag}
                  onChange={(e) => setFormData(prev => ({ ...prev, tag: e.target.value }))}
                  className="bg-white border-[#4B2C20]/25 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/20 focus-visible:border-[#4B2C20]/50 text-[#4B2C20] font-bold text-base placeholder:text-[#4B2C20]/30"
                  placeholder="Ej: Recomendado"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="description" className="text-xs uppercase tracking-widest text-[#4B2C20]/70 font-black ml-1">Descripción / Sazón del Plato</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                placeholder="Describe la experiencia y los ingredientes principales..."
                className="bg-white border-[#4B2C20]/25 focus-visible:ring-[#4B2C20]/20 focus-visible:border-[#4B2C20]/50 text-[#4B2C20] resize-none py-5 px-6 rounded-2xl font-bold text-base placeholder:text-[#4B2C20]/30"
              />
            </div>

            <div className="space-y-4">
              <Label className="text-xs uppercase tracking-widest text-[#4B2C20]/70 font-black ml-1">Fotografía del Plato</Label>
              <ImageUpload
                value={formData.image_url}
                onChange={(url) => setFormData(prev => ({ ...prev, image_url: url }))}
                onRemove={() => setFormData(prev => ({ ...prev, image_url: '' }))}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/50 backdrop-blur-md border-[#4B2C20]/10 shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-10 border-b border-[#4B2C20]/5 bg-[#4B2C20]/5">
            <CardTitle className="text-xs uppercase tracking-[0.4em] text-[#4B2C20]/40 font-black">Disponibilidad</CardTitle>
          </CardHeader>
          <CardContent className="p-10 group">
            <div className="flex items-center space-x-4 p-6 bg-[#4B2C20]/5 border-2 border-[#4B2C20]/5 rounded-[2rem] transition-all hover:border-[#D4AF37]/20">
              <Checkbox
                id="is_active"
                checked={formData.is_active}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: !!checked }))}
                className="h-6 w-6 border-[#4B2C20]/20 data-[state=checked]:bg-[#4B2C20] data-[state=checked]:border-[#4B2C20] rounded-lg"
              />
              <div className="flex flex-col">
                <Label htmlFor="is_active" className="text-base font-black text-[#4B2C20] cursor-pointer">Platillo Activo</Label>
                <span className="text-xs text-[#4B2C20]/60 font-bold italic">Si se activa, los clientes podrán verlo en la carta web de inmediato.</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
