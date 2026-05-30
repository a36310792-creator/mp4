
"use client"

import React from 'react'
import Image from 'next/image'
import { Bookmark, Zap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface MovieCardProps {
  title: string
  imageUrl: string
  quality?: '4K' | 'HD' | 'SD'
  isPro?: boolean
  className?: string
}

export function MovieCard({ title, imageUrl, quality = '4K', isPro = true, className }: MovieCardProps) {
  const [isBookmarked, setIsBookmarked] = React.useState(false)

  return (
    <div className={cn("group relative flex flex-col gap-2 cursor-pointer transition-all duration-300", className)}>
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/5 cyan-box-glow hover:border-primary/50 transition-colors bg-secondary">
        <Image 
          src={imageUrl} 
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, 25vw"
          unoptimized={imageUrl.startsWith('http')}
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className={cn(
            "font-black text-[10px] px-2 py-0.5 border-none",
            quality === '4K' ? "bg-primary text-black" : "bg-white/20 text-white"
          )}>
            {quality}
          </Badge>
        </div>

        {/* Bookmark */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsBookmarked(!isBookmarked);
          }}
          className="absolute top-3 right-3 p-2 rounded-xl glass hover:bg-white/10 transition-colors"
        >
          <Bookmark className={cn("h-4 w-4", isBookmarked ? "fill-primary text-primary" : "text-white")} />
        </button>

        {/* Pro Access Overlay */}
        {isPro && (
          <div className="absolute bottom-3 left-3 right-3 glass p-2 rounded-xl flex items-center justify-center gap-2 text-[10px] font-bold text-primary group-hover:bg-primary group-hover:text-black transition-all">
            <Zap className="h-3 w-3 fill-current" />
            STREAM PRO
          </div>
        )}
      </div>
      <h3 className="font-headline text-xs md:text-sm font-semibold truncate px-1 group-hover:text-primary transition-colors">
        {title}
      </h3>
    </div>
  )
}
