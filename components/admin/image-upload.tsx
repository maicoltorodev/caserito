"use client"

import { useState, useRef } from 'react'
import { X, ImageIcon, Loader2, Camera, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'

interface ImageUploadProps {
    value: string
    onChange: (url: string) => void
    onRemove: () => void
}

export function ImageUpload({ value, onChange, onRemove }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const convertToWebP = (file: File): Promise<Blob> => {
        return new Promise((resolve, reject) => {
            const img = new Image()
            img.onload = () => {
                const canvas = document.createElement('canvas')
                canvas.width = img.width
                canvas.height = img.height
                const ctx = canvas.getContext('2d')
                if (!ctx) { reject(new Error('Error de contexto canvas')); return }
                ctx.drawImage(img, 0, 0)
                canvas.toBlob((blob) => {
                    if (blob) resolve(blob)
                    else reject(new Error('Error de conversión'))
                }, 'image/webp', 0.8)
            }
            img.onerror = (e) => reject(e)
            img.src = URL.createObjectURL(file)
        })
    }

    const deleteOldImage = async (url: string) => {
        if (!url) return
        try {
            await fetch('/api/upload', {
                method: 'DELETE',
                body: JSON.stringify({ url }),
                headers: { 'Content-Type': 'application/json' }
            })
        } catch (error) {
            console.error('Error deleting old image:', error)
        }
    }

    const handleRemove = async (e: React.MouseEvent) => {
        e.stopPropagation() // No abrir el file picker al hacer click en ✕
        if (value) {
            await deleteOldImage(value)
        }
        onRemove()
        toast.info('Imagen eliminada')
    }

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            const file = e.target.files?.[0]
            if (!file) return

            if (!file.type.startsWith('image/')) {
                toast.error('Solo se permiten imágenes')
                return
            }

            setUploading(true)
            toast.info('Optimizando imagen...', { duration: 2000 })

            const webpBlob = await convertToWebP(file)

            const MAX_SIZE = 2 * 1024 * 1024
            if (webpBlob.size > MAX_SIZE) {
                toast.error(`Imagen muy pesada (${(webpBlob.size / 1024 / 1024).toFixed(1)}MB). Intenta reducirla.`)
                setUploading(false)
                return
            }

            const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.webp`
            const filePath = `menu/${fileName}`

            const formData = new FormData()
            formData.append('file', webpBlob)
            formData.append('path', filePath)

            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            })

            const result = await response.json()

            if (!response.ok) throw new Error(result.error || 'Error en el servidor')

            if (value) await deleteOldImage(value)

            onChange(result.publicUrl)
            toast.success('¡Imagen subida y optimizada!')
        } catch (error: any) {
            console.error('Error uploading:', error)
            toast.error('Error al subir: ' + (error.message || 'Inténtalo de nuevo'))
        } finally {
            setUploading(false)
            // Reset input para permitir subir el mismo archivo de nuevo
            if (inputRef.current) inputRef.current.value = ''
        }
    }

    return (
        <div className="w-full">
            {/* Input oculto */}
            <input
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={handleUpload}
                disabled={uploading}
                accept="image/jpeg,image/png,image/webp"
            />

            {value ? (
                /* ── Estado: CON imagen ── */
                <div className="relative group w-full aspect-video max-h-72 rounded-3xl overflow-hidden border-2 border-[#4B2C20]/15 shadow-lg">
                    <img
                        src={value}
                        alt="Vista previa"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Overlay al hover */}
                    <div
                        className="absolute inset-0 bg-[#1a0f0a]/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-4 cursor-pointer backdrop-blur-[2px]"
                        onClick={() => !uploading && inputRef.current?.click()}
                    >
                        {uploading ? (
                            <div className="flex flex-col items-center gap-3">
                                <Loader2 className="h-10 w-10 text-[#F5E6CA] animate-spin" />
                                <span className="text-[#F5E6CA]/80 text-xs font-black uppercase tracking-widest">Subiendo...</span>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-3">
                                <div className="h-14 w-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                                    <RefreshCw className="h-6 w-6 text-[#F5E6CA]" />
                                </div>
                                <span className="text-[#F5E6CA] text-xs font-black uppercase tracking-[0.2em]">Click para cambiar</span>
                            </div>
                        )}
                    </div>

                    {/* Botón ✕ para eliminar — siempre visible en corner */}
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute top-3 right-3 h-9 w-9 rounded-xl bg-[#1a0f0a]/70 hover:bg-red-600 border border-white/10 text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg backdrop-blur-sm z-10"
                        title="Eliminar imagen"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            ) : (
                /* ── Estado: SIN imagen ── */
                <div
                    onClick={() => !uploading && inputRef.current?.click()}
                    className="w-full aspect-video max-h-72 rounded-3xl border-2 border-dashed border-[#4B2C20]/25 bg-[#4B2C20]/[0.03] hover:bg-[#4B2C20]/[0.06] hover:border-[#4B2C20]/40 transition-all duration-300 flex flex-col items-center justify-center gap-5 cursor-pointer group"
                >
                    {uploading ? (
                        <div className="flex flex-col items-center gap-4">
                            <Loader2 className="h-12 w-12 text-[#4B2C20]/40 animate-spin" />
                            <span className="text-[#4B2C20]/50 text-xs font-black uppercase tracking-widest">Procesando imagen...</span>
                        </div>
                    ) : (
                        <>
                            <div className="h-20 w-20 rounded-3xl bg-[#4B2C20]/8 border-2 border-[#4B2C20]/10 group-hover:border-[#4B2C20]/25 group-hover:bg-[#4B2C20]/12 flex items-center justify-center transition-all duration-300">
                                <Camera className="h-9 w-9 text-[#4B2C20]/30 group-hover:text-[#4B2C20]/50 transition-colors duration-300" />
                            </div>
                            <div className="text-center space-y-1.5">
                                <p className="text-sm font-black text-[#4B2C20]/60 group-hover:text-[#4B2C20]/80 uppercase tracking-[0.15em] transition-colors">
                                    Click para subir foto
                                </p>
                                <p className="text-[10px] font-bold text-[#4B2C20]/35 uppercase tracking-widest">
                                    JPG · PNG · WebP &nbsp;·&nbsp; Máx 2 MB
                                </p>
                                <p className="text-[9px] font-black text-[#D4AF37]/70 uppercase tracking-widest italic">
                                    Se optimiza automáticamente
                                </p>
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}
