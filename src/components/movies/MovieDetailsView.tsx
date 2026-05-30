
"use client"

import React from 'react'
import { ArrowLeft, Download, Play, Star, Calendar, Languages, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface MovieDetailsViewProps {
  movie: any
  onBack: () => void
}

export function MovieDetailsView({ movie, onBack }: MovieDetailsViewProps) {
  if (!movie) return null;

  return (
    <div className="min-h-screen bg-[#0b0d10] animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Cinematic Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex items-center justify-between glass border-none">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="text-white hover:text-primary rounded-full hover:bg-white/10 px-4 flex items-center gap-2 group transition-all"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest italic">Back to Library</span>
        </Button>
        <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
          <ShieldCheck className="h-3 w-3 text-primary" />
          <span className="text-[9px] font-black italic text-primary uppercase tracking-[0.2em]">Secure Stream</span>
        </div>
      </nav>

      <div className="pt-24 pb-40">
        {/* Large Cinematic Hero Poster */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] max-w-6xl mx-auto overflow-hidden rounded-[2.5rem] md:rounded-[3rem] border border-white/5 cyan-box-glow bg-[#15171e] group">
          <img 
            src={movie.posterUrl} 
            alt={movie.title}
            className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/20 to-transparent" />
          
          {/* Floating Badge on Poster */}
          <div className="absolute bottom-8 left-8">
             <Badge className="bg-primary text-black font-black italic tracking-tighter text-sm px-4 py-1.5 rounded-xl cyan-box-glow border-none">
                {movie.quality || '4K ULTRA HD'}
             </Badge>
          </div>
        </div>

        {/* Detailed Metadata Section */}
        <div className="max-w-4xl mx-auto px-6 mt-12 space-y-10">
          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tighter italic text-white uppercase leading-none cyan-glow">
              {movie.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
              {movie.releaseYear && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Year: {movie.releaseYear}</span>
                </div>
              )}
              {movie.language && (
                <div className="flex items-center gap-2">
                  <Languages className="h-4 w-4 text-primary" />
                  <span>{movie.language}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary fill-primary" />
                <span>Verified Content</span>
              </div>
            </div>
          </div>

          {/* Synopsis with Premium Accent */}
          <div className="space-y-4 bg-secondary/20 p-8 rounded-[2rem] border border-white/5 backdrop-blur-sm">
            <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] flex items-center gap-2">
              <span className="w-8 h-px bg-primary/30" /> Cinematic Plot
            </h3>
            <p className="text-muted-foreground leading-relaxed italic text-base md:text-lg font-medium">
              {movie.synopsis || "This high-octane cinematic experience awaits your command. No further data available for this classified production."}
            </p>
          </div>

          {/* MASSIVE GLOWING ACTION BUTTONS */}
          <div className="grid gap-6 pt-6">
            <Button 
              asChild
              className="w-full h-20 rounded-[2rem] bg-primary text-black font-black italic text-xl shadow-[0_0_40px_rgba(0,229,255,0.3)] hover:shadow-[0_0_60px_rgba(0,229,255,0.5)] transition-all hover:scale-[1.01] active:scale-[0.98] border-none"
            >
              <a href={movie.downloadUrl || '#'} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-4">
                <Download className="h-8 w-8 animate-bounce" />
                DIRECT DOWNLOAD (HIGH SPEED)
              </a>
            </Button>
            
            <Button 
              asChild
              variant="outline"
              className="w-full h-20 rounded-[2rem] bg-transparent border-2 border-primary/40 text-primary font-black italic text-xl hover:bg-primary/5 hover:border-primary transition-all flex items-center justify-center gap-4"
            >
              <a href={movie.videoUrl || '#'} target="_blank" rel="noopener noreferrer">
                <Play className="h-7 w-7 fill-current" />
                WATCH ONLINE NOW
              </a>
            </Button>
          </div>

          {/* Classification Tags */}
          {movie.categories && movie.categories.length > 0 && (
            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-6">
              {movie.categories.map((cat: string) => (
                <Badge key={cat} variant="secondary" className="bg-[#15171e] text-muted-foreground/80 rounded-full px-6 py-2 border border-white/5 hover:text-primary hover:border-primary/20 transition-all cursor-default font-bold italic text-[10px] uppercase tracking-widest">
                  {cat}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
