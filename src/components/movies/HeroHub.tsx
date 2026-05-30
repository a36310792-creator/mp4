
"use client"

import React from 'react'
import Image from 'next/image'
import { Play, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroHub() {
  const heroImage = "https://picsum.photos/seed/deadpool/1200/800"

  return (
    <section className="relative w-full px-4 mb-8">
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[2rem] overflow-hidden border border-white/5 cyan-box-glow">
        <Image 
          src={heroImage} 
          alt="Deadpool & Wolverine"
          fill
          className="object-cover"
          priority
          data-ai-hint="action movie"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 md:bottom-10 md:left-10">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black tracking-widest text-primary uppercase italic">NEW RELEASE LIVE!</span>
            <h1 className="text-3xl md:text-5xl font-black font-headline tracking-tighter italic cyan-glow uppercase">
              Deadpool & Wolverine
            </h1>
            <p className="text-muted-foreground text-[10px] md:text-xs font-medium uppercase tracking-wider">
              4K Hindi • Action • Comedy • 2h 8m
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button className="rounded-full bg-primary text-black font-black px-8 hover:bg-primary/90 cyan-box-glow h-11">
              <Play className="mr-2 h-4 w-4 fill-current" />
              WATCH NOW
            </Button>
            <Button variant="outline" className="rounded-full bg-black/40 backdrop-blur-md border-white/10 font-bold px-6 h-11">
              <Info className="mr-2 h-4 w-4" />
              DETAILS
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
