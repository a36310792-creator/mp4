"use client"

import React from 'react'
import { Bookmark, Film } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function WatchlistView() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
        <div className="relative w-24 h-24 rounded-full bg-secondary/50 border border-white/10 flex items-center justify-center cyan-box-glow">
          <Bookmark className="h-10 w-10 text-primary fill-primary/20" />
        </div>
      </div>
      
      <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter mb-2">Your Watchlist is Empty</h2>
      <p className="text-sm text-muted-foreground/70 max-w-xs mb-8 italic font-medium">
        Movies you save for later will appear here in your premium collection.
      </p>
      
      <Button variant="outline" className="rounded-full border-primary/30 text-primary hover:bg-primary/5 px-8 font-black italic uppercase text-xs tracking-widest h-12">
        <Film className="mr-2 h-4 w-4" />
        Browse Movies
      </Button>
    </div>
  )
}
