
"use client"

import React from 'react'
import { Search, Sparkles, Zap, Flame, Trophy, Ghost, Music } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface DiscoverViewProps {
  onMovieClick: (movie: any) => void
}

export function DiscoverView({ onMovieClick }: DiscoverViewProps) {
  const genres = [
    { name: 'Action', icon: Zap, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { name: 'Sci-Fi', icon: Sparkles, color: 'text-primary', bg: 'bg-primary/10' },
    { name: 'Horror', icon: Ghost, color: 'text-red-500', bg: 'bg-red-500/10' },
    { name: 'Trending', icon: Flame, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { name: 'Awards', icon: Trophy, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { name: 'Musical', icon: Music, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ]

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-black italic text-white uppercase tracking-tighter cyan-glow mb-2">Discover</h2>
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.3em]">Explore the Cinematic Multiverse</p>
      </div>

      <div className="relative mb-12 group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>
        <Input 
          placeholder="Search by genre, year, or studio..." 
          className="w-full bg-secondary/40 border-white/5 h-16 pl-14 rounded-2xl focus:border-primary/50 cyan-box-glow transition-all"
        />
      </div>

      <h3 className="text-xs font-black uppercase italic text-muted-foreground/60 tracking-widest mb-6 ml-1">Browse Categories</h3>
      
      <div className="grid grid-cols-2 gap-4">
        {genres.map((genre) => (
          <button 
            key={genre.name}
            className="group relative flex flex-col items-center justify-center gap-3 p-8 rounded-3xl bg-secondary/30 border border-white/5 hover:border-primary/40 transition-all hover:scale-[1.02]"
          >
            <div className={cn("p-4 rounded-2xl transition-transform group-hover:scale-110", genre.bg)}>
              <genre.icon className={cn("h-8 w-8", genre.color)} />
            </div>
            <span className="font-black italic uppercase text-sm tracking-tight text-white group-hover:text-primary transition-colors">
              {genre.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
