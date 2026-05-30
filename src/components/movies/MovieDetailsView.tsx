"use client"

import React from 'react'
import { ArrowLeft, Sparkles, Star, Calendar, Languages, ShieldCheck, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SponsoredAd } from '@/components/monetization/SponsoredAd'

const AD_URL = "https://www.effectivecpmnetwork.com/wfuss39v?key=3a7661ff64367185f7512707ef7a9732"

interface MovieDetailsViewProps {
  movie: any
  onBack: () => void
  onNext: () => void
  onWatch: () => void
}

export function MovieDetailsView({ movie, onBack, onNext, onWatch }: MovieDetailsViewProps) {
  const handleAction = (callback: () => void) => {
    window.open(AD_URL, '_blank');
    callback();
  }

  return (
    <div className="min-h-screen bg-[#0b0d10] animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex items-center justify-between glass border-none">
        <button 
          onClick={onBack}
          className="text-white hover:text-primary rounded-full hover:bg-white/10 p-2 transition-all flex items-center gap-2"
        >
          <ArrowLeft className="h-6 w-6" />
          <span className="text-[10px] font-black uppercase tracking-widest italic">Library</span>
        </button>
        <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
          <ShieldCheck className="h-3 w-3 text-primary" />
          <span className="text-[9px] font-black italic text-primary uppercase tracking-[0.2em]">Verified Hub</span>
        </div>
      </nav>

      <div className="pt-24 px-6 max-w-4xl mx-auto space-y-8">
        {/* Page 2 Ad Slot 1 & 2 */}
        <div className="space-y-4">
          <SponsoredAd />
          <SponsoredAd />
        </div>

        <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-white/5 cyan-box-glow">
          <img 
            src={movie.posterUrl} 
            alt={movie.title}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10] via-transparent to-transparent" />
        </div>

        <div className="space-y-4">
          <Badge className="bg-primary text-black font-black italic tracking-tighter text-xs px-3 py-1 rounded-lg">
            {movie.quality || '4K ULTRA HD'}
          </Badge>
          <h1 className="text-4xl md:text-7xl font-black font-headline tracking-tighter italic text-white uppercase leading-none cyan-glow">
            {movie.title}
          </h1>
          
          <div className="flex flex-wrap gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
            <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3 text-primary" /> {movie.releaseYear || '2024'}</span>
            <span className="flex items-center gap-1.5"><Languages className="h-3 w-3 text-primary" /> {movie.language || 'Hindi'}</span>
            <span className="flex items-center gap-1.5"><Star className="h-3 w-3 text-primary fill-primary" /> Premium Content</span>
          </div>
        </div>

        <div className="space-y-4 bg-secondary/30 p-8 rounded-[2rem] border border-white/5">
          <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] flex items-center gap-2">
            <Sparkles className="h-3 w-3" /> Synopsis
          </h3>
          <p className="text-muted-foreground leading-relaxed italic text-sm md:text-base font-medium">
            {movie.synopsis || "High-speed cinematic injection. No further details available for this production."}
          </p>
        </div>

        {/* Page 2 Ad Slot 3 & 4 */}
        <div className="space-y-4">
          <SponsoredAd />
          <SponsoredAd />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button 
            onClick={() => handleAction(onNext)}
            className="w-full h-16 rounded-[1.5rem] bg-secondary text-white font-black italic text-lg hover:bg-white/5 transition-all border-none"
          >
            GET DOWNLOAD LINKS
          </Button>
          <Button 
            onClick={() => handleAction(onWatch)}
            className="w-full h-16 rounded-[1.5rem] bg-primary text-black font-black italic text-lg shadow-[0_0_20px_rgba(0,229,255,0.2)] hover:shadow-[0_0_40px_rgba(0,229,255,0.4)] transition-all border-none"
          >
            <Play className="mr-2 h-6 w-6 fill-current" />
            WATCH ONLINE
          </Button>
        </div>
      </div>
    </div>
  )
}
