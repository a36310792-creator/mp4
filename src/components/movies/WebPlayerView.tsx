
"use client"

import React from 'react'
import { ArrowLeft, Play, Maximize, Volume2, Settings } from 'lucide-react'

interface WebPlayerViewProps {
  movie: any
  onBack: () => void
}

export function WebPlayerView({ movie, onBack }: WebPlayerViewProps) {
  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col animate-in fade-in duration-700">
      <header className="p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        <button 
          onClick={onBack}
          className="text-white/60 hover:text-white transition-colors flex items-center gap-3 group"
        >
          <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">Back to Hub</span>
            <span className="text-sm font-bold truncate max-w-[200px] uppercase italic">{movie.title}</span>
          </div>
        </button>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[9px] font-black italic text-primary uppercase tracking-widest">Live 4K Stream</span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-full max-w-5xl aspect-video bg-[#0b0d10] rounded-3xl border border-white/5 cyan-box-glow overflow-hidden group flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-24 h-24 rounded-full bg-primary/20 backdrop-blur-xl flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer border border-primary/40">
                <Play className="h-10 w-10 text-primary fill-primary ml-1" />
             </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex flex-col gap-6">
              <div className="h-1 w-full bg-white/10 rounded-full relative overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-1/3 bg-primary" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <Play className="h-6 w-6 text-white cursor-pointer hover:text-primary transition-colors fill-current" />
                  <Volume2 className="h-6 w-6 text-white cursor-pointer hover:text-primary transition-colors" />
                  <span className="text-[10px] font-bold text-white/60">12:45 / 02:18:00</span>
                </div>
                <div className="flex items-center gap-6">
                  <Settings className="h-6 w-6 text-white cursor-pointer hover:text-primary transition-colors" />
                  <Maximize className="h-6 w-6 text-white cursor-pointer hover:text-primary transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="p-8 text-center bg-gradient-to-t from-black/80 to-transparent">
        <p className="text-[9px] font-black italic text-muted-foreground uppercase tracking-[0.5em] animate-pulse">
          INITIALIZING SECURE ENCRYPTED STREAM...
        </p>
      </footer>
    </div>
  )
}
