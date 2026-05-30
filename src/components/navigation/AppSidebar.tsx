"use client"

import React from 'react'
import { X, ChevronRight, Film, Globe, PlayCircle, Tv, Zap, Ghost } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SponsoredAd } from '@/components/monetization/SponsoredAd'

interface AppSidebarProps {
  isOpen: boolean
  onClose: () => void
  onSelectCategory: (value: string, type: 'genre' | 'industry') => void
}

export function AppSidebar({ isOpen, onClose, onSelectCategory }: AppSidebarProps) {
  const categories = [
    { label: 'Bollywood', icon: Film, type: 'industry', value: 'BOLLYWOOD' },
    { label: 'Hollywood', icon: Globe, type: 'industry', value: 'HOLLYWOOD' },
    { label: 'South Movie', icon: PlayCircle, type: 'industry', value: 'TOLLYWOOD' },
    { label: 'Web Series', icon: Tv, type: 'industry', value: 'WEB SERIES' },
    { label: 'Animation', icon: Zap, type: 'genre', value: 'ANIME' },
    { label: 'Cartoon', icon: Ghost, type: 'genre', value: 'ANIME' },
  ] as const

  return (
    <>
      {/* Backdrop */}
      <div 
        className={cn(
          "fixed inset-0 bg-black/60 backdrop-blur-sm z-[150] transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Sidebar Drawer */}
      <aside 
        className={cn(
          "fixed top-0 left-0 h-full w-72 bg-[#15171e] border-r border-white/5 z-[200] transition-transform duration-500 ease-in-out cyan-box-glow",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <span className="text-xl font-black italic text-primary cyan-glow tracking-tighter uppercase">Menu</span>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/5 text-muted-foreground hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Ad Banner */}
          <div className="mb-6">
            <SponsoredAd />
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-2 overflow-y-auto no-scrollbar">
            {categories.map((item) => (
              <button
                key={item.label}
                onClick={() => onSelectCategory(item.value, item.type)}
                className="group flex items-center justify-between p-4 rounded-2xl text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/20"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm uppercase tracking-wide italic">{item.label}</span>
                </div>
                <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              </button>
            ))}
          </nav>

          {/* Footer Branding */}
          <div className="mt-auto pt-8 border-t border-white/5">
            <p className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.3em] italic text-center">
              4KMOVIES Premium
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
