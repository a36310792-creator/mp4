"use client"

import React from 'react'
import { ExternalLink } from 'lucide-react'

const AD_URL = "https://www.effectivecpmnetwork.com/wfuss39v?key=3a7661ff64367185f7512707ef7a9732"

export function SponsoredAd() {
  const handleClick = () => {
    window.open(AD_URL, '_blank');
  }

  return (
    <div 
      onClick={handleClick}
      className="w-full bg-[#15171e] border border-primary/20 hover:border-primary/50 rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all hover:scale-[1.01] group mb-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
          <ExternalLink className="h-4 w-4 text-primary" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-primary uppercase tracking-widest italic leading-none mb-1">Sponsored Content</span>
          <span className="text-white font-bold text-sm uppercase italic tracking-tight group-hover:text-primary transition-colors">Click Here to Unlock High-Speed Servers</span>
        </div>
      </div>
      <div className="px-3 py-1 bg-primary text-black text-[9px] font-black uppercase italic rounded-lg group-hover:bg-white transition-colors">
        Promoted
      </div>
    </div>
  )
}
