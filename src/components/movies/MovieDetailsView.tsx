
"use client"

import React from 'react'
import { ArrowLeft, Download, Play, Star, Calendar, Languages } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface MovieDetailsViewProps {
  movie: any
  onBack: () => void
}

export function MovieDetailsView({ movie, onBack }: MovieDetailsViewProps) {
  if (!movie) return null;

  return (
    <div className="min-h-screen bg-background animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex items-center justify-between glass border-b-0">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="text-white hover:text-primary rounded-full hover:bg-white/10 p-2"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <span className="text-[10px] font-black italic text-primary uppercase tracking-[0.2em]">Movie Details</span>
        <div className="w-10" /> {/* Spacer for balance */}
      </nav>

      <div className="pt-24 pb-32">
        {/* Hero Poster Section */}
        <div className="relative w-full aspect-[2/3] md:aspect-[16/9] max-w-4xl mx-auto overflow-hidden rounded-[2.5rem] border border-white/5 cyan-box-glow bg-[#15171e]">
          {/* Using standard img tag as requested for details view */}
          <img 
            src={movie.posterUrl} 
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto px-6 mt-8 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black font-headline tracking-tighter italic text-white uppercase leading-none cyan-glow">
              {movie.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-muted-foreground/80">
              {movie.releaseYear && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{movie.releaseYear}</span>
                </div>
              )}
              {movie.quality && (
                <Badge className="bg-primary text-black font-black italic tracking-tighter rounded-md">
                  {movie.quality}
                </Badge>
              )}
              {movie.language && (
                <div className="flex items-center gap-1.5">
                  <Languages className="h-4 w-4 text-primary" />
                  <span>{movie.language}</span>
                </div>
              )}
            </div>
          </div>

          {/* Synopsis */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] flex items-center gap-2">
              <Star className="h-3 w-3 fill-primary" /> Plot Synopsis
            </h3>
            <p className="text-muted-foreground leading-relaxed italic text-sm md:text-base font-medium">
              {movie.synopsis || "No plot summary available for this cinematic experience."}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid gap-4 pt-4">
            <Button 
              asChild
              className="w-full h-16 rounded-2xl bg-primary text-black font-black italic text-lg cyan-box-glow hover:bg-primary/90 flex items-center justify-center gap-3 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <a href={movie.downloadUrl || '#'} target="_blank" rel="noopener noreferrer">
                <Download className="h-6 w-6" />
                DIRECT DOWNLOAD (HIGH SPEED)
              </a>
            </Button>
            
            <Button 
              asChild
              variant="outline"
              className="w-full h-16 rounded-2xl bg-secondary/30 border-white/5 text-white font-black italic text-lg hover:bg-white/5 flex items-center justify-center gap-3"
            >
              <a href={movie.videoUrl || '#'} target="_blank" rel="noopener noreferrer">
                <Play className="h-6 w-6 fill-current" />
                WATCH ONLINE
              </a>
            </Button>
          </div>

          {/* Additional Tags */}
          {movie.categories && movie.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-6">
              {movie.categories.map((cat: string) => (
                <Badge key={cat} variant="secondary" className="bg-white/5 text-muted-foreground rounded-full px-4 py-1.5 border-none hover:text-primary transition-colors">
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
