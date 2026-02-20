"use client"

import { Menu } from 'lucide-react'

interface HeaderProps {
  onMenuClick?: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="bg-white/40 backdrop-blur-md border-b border-[#4B2C20]/10 z-20">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-[#4B2C20]/60 hover:text-[#4B2C20] transition-colors"
        >
          <Menu className="h-6 w-6" />
        </button>

        <div className="flex items-center space-x-6 ml-auto">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#4B2C20] font-black">Administrador</span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-[#4B2C20]/40 font-bold">Panel Caserito</span>
          </div>
        </div>
      </div>
    </header>
  )
}
