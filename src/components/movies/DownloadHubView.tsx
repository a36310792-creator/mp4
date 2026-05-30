"use client"

import React from 'react'
import { ArrowLeft, Download, Play, Zap, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SponsoredAd } from '@/components/monetization/SponsoredAd'

const AD_URL = "https://www.effectivecpmnetwork.com/wfuss39v?key=3a7661ff64367185f7512707ef7a9732"

interface DownloadHubViewProps {
  movie: any
  onBack: () => void
  onNext: () => void
}

export function DownloadHubView({ movie, onBack, onNext }: DownloadHubViewProps) {
  const handleAction = (callback: () => void) => {
    window.open(AD_URL, '_blank');
    callback();
  }

  const handleDownload = () => {
    window.open(AD_URL, '_blank');
  }

  return (
    <div className="min-h-screen bg-[#0b0d10] flex flex-col items-center p-6 animate-in fade-in zoom-in-95 duration-500 overflow-y-auto pb-24">
      <button 
        onClick={onBack}
        className="fixed top-8 left-8 text-muted-foreground hover:text-white transition-colors flex items-center gap-2 group z-10"
      >
        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
        <span className="text-[10px] font-black uppercase tracking-widest italic">Back to Details</span>
      </button>

      <div className="max-w-md w-full text-center space-y-8 mt-20">
        <div className="space-y-2">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto border border-primary/20 cyan-box-glow mb-6">
            <Zap className="h-10 w-10 text-primary fill-primary animate-pulse" />
          </div>
          <h2 className="text-3xl font-black italic text-white uppercase tracking-tighter leading-none">Download Hub</h2>
          <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Selected: {movie.title}</p>
        </div>

        {/* Page 3 Ad Slot 1 & 2 */}
        <div className="space-y-4">
          <SponsoredAd />
          <SponsoredAd />
        </div>

        <div className="grid gap-4">
          <Button 
            asChild
            onClick={handleDownload}
            className="w-full h-24 rounded-[2rem] bg-primary text-black font-black italic text-xl shadow-[0_0_40px_rgba(0,229,255,0.4)] hover:shadow-[0_0_60px_rgba(0,229,255,0.6)] transition-all border-none group"
          >
            <a href={movie.downloadUrl || '#'} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center">
              <span className="flex items-center gap-3">
                <Download className="h-8 w-8 animate-bounce" />
                MAIN DIRECT DOWNLOAD
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] opacity-60">High-Speed Premium Link</span>
            </a>
          </Button>

          <Button 
            onClick={() => handleAction(onNext)}
            variant="outline"
            className="w-full h-16 rounded-[1.5rem] border-primary/30 text-primary font-black italic text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-3"
          >
            <Play className="h-6 w-6 fill-current" />
            STREAM ONLINE
          </Button>
        </div>

        {/* Page 3 Ad Slot 3, 4 & 5 */}
        <div className="space-y-4">
          <SponsoredAd />
          <SponsoredAd />
          <SponsoredAd />
        </div>

        <div className="p-5 glass rounded-2xl border-dashed border-white/10 flex items-center gap-4 text-left">
          <ShieldAlert className="h-8 w-8 text-yellow-500 shrink-0" />
          <div className="space-y-1">
            <p className="text-[9px] font-black text-white uppercase">Security Notice</p>
            <p className="text-[9px] text-muted-foreground leading-relaxed uppercase">Direct links are scanned for safety. Use high-speed servers for 4K content to avoid buffering.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
