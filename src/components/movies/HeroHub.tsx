"use client"

import React from 'react'
import Image from 'next/image'
import { Play, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroHub() {
  const heroImage = "https://picsum.photos/seed/marvel/1200/800"

  return (
    <section className="relative w-full mb-12">
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-white/5 cyan-box-glow">
        <Image 
          src={heroImage} 
          alt="Featured Content"
          fill
          className="object-cover"
          priority
          data-ai-hint="action movie"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        
        <div className="absolute bottom-8 left-8 right-8 flex flex-col gap-6 md:bottom-12 md:left-12 max-w-2xl">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-black tracking-[0.2em] text-primary uppercase italic">NEW RELEASE LIVE!</span>
            <h1 className="text-4xl md:text-6xl font-black font-headline tracking-tighter italic cyan-glow uppercase leading-none">
              Deadpool & Wolverine
            </h1>
            <p className="text-muted-foreground/80 text-[11px] md:text-xs font-bold uppercase tracking-widest flex items-center gap-3">
              <span>4K Hindi</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>Action</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>Comedy</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>2h 8m</span>
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Button className="rounded-full bg-primary text-black font-black px-10 hover:bg-primary/90 cyan-box-glow h-12 text-sm italic">
              <Play className="mr-2 h-5 w-5 fill-current" />
              WATCH NOW
            </Button>
            <Button variant="outline" className="rounded-full bg-white/5 backdrop-blur-md border-white/10 font-bold px-8 h-12 text-sm hover:bg-white/10 italic">
              <Info className="mr-2 h-5 w-5" />
              DETAILS
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}