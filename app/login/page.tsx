"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Utensils, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)

    const formData = new FormData(event.currentTarget)
    const username = formData.get('username') as string
    const password = formData.get('password') as string

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('¡Bienvenido, Chef!')
        window.location.href = '/admin'
      } else {
        toast.error(data.error || 'Credenciales incorrectas')
      }
    } catch (error) {
      toast.error('Error de conexión')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-[#F5E6CA] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-[#4B2C20]/5 skew-x-12 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1/3 h-full bg-[#D4AF37]/5 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1000px] px-6 flex flex-col md:flex-row shadow-2xl rounded-[3rem] overflow-hidden border-4 border-white">
        {/* Left Side: Branding (Visible on Desktop) */}
        <div className="hidden md:flex md:w-1/2 bg-[#4B2C20] p-12 flex-col justify-center items-center text-center space-y-8">
          <div className="relative w-56 h-56 animate-logo-float">
            <Image
              src="/images/logo.png"
              alt="Caserito"
              fill
              className="object-contain brightness-110"
            />
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-5xl text-[#F5E6CA] font-black tracking-tighter">Caserito</h2>
            <p className="text-[#D4AF37] tracking-[0.4em] font-bold uppercase text-xs">CMS de Administración</p>
          </div>
          <p className="text-[#F5E6CA]/60 italic font-serif text-lg leading-relaxed">
            "Sabor tradicional hecho en casa con amor."
          </p>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 bg-white/80 backdrop-blur-md p-10 md:p-16">
          {/* Mobile Header */}
          <div className="md:hidden flex flex-col items-center mb-12 text-center">
            <div className="relative w-32 h-32 mb-6">
              <Image src="/images/logo.png" alt="Caserito" fill className="object-contain" />
            </div>
            <h1 className="text-3xl font-serif text-[#4B2C20] font-black">Caserito Admin</h1>
          </div>

          <div className="space-y-10">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-3xl font-serif text-[#4B2C20] font-bold">Bienvenido, Chef</h2>
              <p className="text-[#4B2C20]/60 text-sm font-medium italic">Ingresa tus credenciales para gestionar el sazón.</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="username" className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">
                    Nombre de Usuario
                  </Label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4B2C20]/30" />
                    <Input
                      id="username"
                      name="username"
                      type="text"
                      placeholder="Chef Principal"
                      required
                      disabled={isLoading}
                      className="bg-[#F5E6CA]/30 border-[#4B2C20]/10 pl-12 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/20 focus-visible:border-[#4B2C20]/30 text-[#4B2C20] placeholder:text-[#4B2C20]/20 transition-all text-base"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="password" className="text-xs uppercase tracking-widest text-[#4B2C20]/40 font-black ml-1">
                    Contraseña Maestra
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4B2C20]/30" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      required
                      disabled={isLoading}
                      className="bg-[#F5E6CA]/30 border-[#4B2C20]/10 pl-12 pr-12 h-14 rounded-2xl focus-visible:ring-[#4B2C20]/20 focus-visible:border-[#4B2C20]/30 text-[#4B2C20] placeholder:text-[#4B2C20]/20 transition-all text-base"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4B2C20]/20 hover:text-[#4B2C20] transition-colors focus:outline-none"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-15 bg-[#4B2C20] hover:bg-[#3D2319] text-[#F5E6CA] font-black text-xs uppercase tracking-[0.2em] rounded-[1.25rem] transition-all shadow-xl shadow-black/10 active:scale-[0.97]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center">
                    <Utensils className="animate-spin mr-3 h-5 w-5" />
                    Autenticando...
                  </span>
                ) : (
                  <span className="flex items-center justify-center w-full">
                    Ingresar a la Cocina
                    <ArrowRight className="ml-3 h-5 w-5" />
                  </span>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(-0.5deg); }
          50% { transform: translateY(-15px) rotate(0.5deg); }
        }
        .animate-logo-float {
          animation: float 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
