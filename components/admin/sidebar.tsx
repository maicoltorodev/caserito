"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Home,
  Utensils,
  MessageSquare,
  Settings,
  LogOut,
  Package
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: Home },
  { name: 'Menú', href: '/admin/menu', icon: Utensils },
  { name: 'Categorías', href: '/admin/categories', icon: Package },
  { name: 'Testimonios', href: '/admin/testimonials', icon: MessageSquare },
  { name: 'Configuración', href: '/admin/settings', icon: Settings },
]

import Image from 'next/image'
import { X } from 'lucide-react'

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      window.location.href = '/login'
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return (
    <>
      {/* Overlay para mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[#4B2C20]/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <div className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col w-72 bg-[#F5E6CA] border-r border-[#4B2C20]/10 transition-transform duration-300 transform lg:translate-x-0 lg:static lg:inset-0 shadow-2xl lg:shadow-none",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between px-8 h-20 border-b border-[#4B2C20]/10 bg-[#4B2C20]/5">
          <div className="flex items-center">
            <div className="relative w-8 h-8 mr-3">
              <Image src="/images/logo.png" alt="Logo" fill className="object-contain" />
            </div>
            <h1 className="text-xl font-serif text-[#4B2C20] tracking-tight font-black">Caserito <span className="text-[#D4AF37] font-sans text-[10px] uppercase font-bold tracking-widest ml-1">ADMIN</span></h1>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 text-[#4B2C20]/60 hover:text-[#4B2C20] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center px-6 py-4 text-sm font-bold rounded-2xl transition-all duration-300 group relative',
                  isActive
                    ? 'bg-[#4B2C20] text-[#F5E6CA] shadow-lg shadow-black/10'
                    : 'text-[#4B2C20]/60 hover:bg-[#4B2C20]/10 hover:text-[#4B2C20]'
                )}
              >
                <item.icon className={cn(
                  "mr-4 h-5 w-5 transition-transform group-hover:scale-110",
                  isActive ? "text-[#D4AF37]" : "text-[#4B2C20]/40 group-hover:text-[#4B2C20]"
                )} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-6 border-t border-[#4B2C20]/10 bg-[#4B2C20]/5">
          <div className="flex items-center mb-6 px-2">
            <div className="h-10 w-10 bg-[#4B2C20] rounded-xl flex items-center justify-center border border-[#D4AF37]/20 mr-3 overflow-hidden shadow-md">
              <Image src="/images/logo.png" alt="Admin" width={24} height={24} className="brightness-110" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-black text-[#4B2C20] truncate uppercase tracking-tighter">Administrador</p>
              <p className="text-[10px] text-[#4B2C20]/40 uppercase tracking-widest truncate font-bold">Caserito Activo</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-6 py-4 text-sm font-bold text-[#4B2C20]/40 rounded-2xl hover:bg-red-500/10 hover:text-red-500 transition-all group"
          >
            <LogOut className="mr-4 h-5 w-5 transition-transform group-hover:-translate-x-1" />
            Cerrar Sesión
          </button>
        </div>
      </div>
    </>
  )
}
