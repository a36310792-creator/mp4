"use client"

import React from 'react'
import { ArrowLeft, Maximize, Volume2, Settings, Loader2 } from 'lucide-react'
import { SponsoredAd } from '@/components/monetization/SponsoredAd'

export function WebPlayerView({ movie, onBack }: WebPlayerViewProps) {
  const [isLoading, setIsLoading] = React.useState(true);

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col animate-in fade-in duration-700 overflow-y-auto">
      <header className="p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent absolute top-0 left-0 right-0 z-10">
        <button 
          onClick={onBack}
          className="text-white/60 hover:text-white transition-colors flex items-center gap-3 group"
        >
          <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">Back to Details</span>
            <span className="text-sm font-bold truncate max-w-[200px] uppercase italic">{movie.title}</span>
          </div>
        </button>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[9px] font-black italic text-primary uppercase tracking-widest">Live 4K Stream</span>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-start bg-[#0b0d10] pt-24 pb-32 px-4 gap-8">
        
        {/* Page 4 Ad Slot 1 & 2 */}
        <div className="w-full max-w-5xl space-y-4">
          <SponsoredAd />
          <SponsoredAd />
        </div>

        <div className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl border border-white/5 cyan-box-glow overflow-hidden group shrink-0">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0b0d10] z-20">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="text-[10px] font-black italic text-muted-foreground uppercase tracking-[0.3em]">Establishing Secure Connection...</p>
            </div>
          )}
          
          <iframe 
            src={movie.videoUrl} 
            className="w-full h-full border-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={() => setIsLoading(false)}
          />

          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none">
            <div className="flex items-center justify-between opacity-60">
               <span className="text-[10px] font-bold text-white uppercase italic tracking-widest">Cinema Studio Stream</span>
               <div className="flex gap-4">
                 <Settings className="h-5 w-5 text-white" />
                 <Maximize className="h-5 w-5 text-white" />
               </div>
            </div>
          </div>
        </div>

        {/* Page 4 Ad Slot 3, 4 & 5 */}
        <div className="w-full max-w-5xl space-y-4">
          <SponsoredAd />
          <SponsoredAd />
          <SponsoredAd />
        </div>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 p-8 text-center bg-[#0b0d10] border-t border-white/5 z-10">
        <p className="text-[9px] font-black italic text-muted-foreground uppercase tracking-[0.5em] animate-pulse">
          INITIALIZING SECURE ENCRYPTED STREAM...
        </p>
      </footer>
    </div>
  )
}

interface WebPlayerViewProps {
  movie: any
  onBack: () => void
}
