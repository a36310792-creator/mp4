"use client"

import React from 'react'
import { Bookmark, Zap, Play } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface MovieCardProps {
  title: string
  imageUrl: string
  quality?: string
  className?: string
  onClick?: () => void
}

export function MovieCard({ title, imageUrl, quality = '4K', className, onClick }: MovieCardProps) {
  const [isBookmarked, setIsBookmarked] = React.useState(false)

  const handleMainClick = () => {
    window.open('https://motionless-bus.com/Zb9dwj', '_blank');
    if (onClick) onClick();
  }

  return (
    <div 
      className={cn("group relative flex flex-col gap-3 cursor-pointer transition-all duration-500", className)}
      onClick={handleMainClick}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-3xl border border-white/5 cyan-box-glow hover:border-primary/50 transition-all bg-secondary/30">
        <img 
          src={imageUrl} 
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          className="transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Quality Badge */}
        <div className="absolute top-4 left-4">
          <Badge className={cn(
            "font-black text-[9px] px-2.5 py-1 border-none shadow-xl tracking-tighter italic",
            quality.toLowerCase().includes('4k') ? "bg-primary text-black" : "bg-white/20 text-white backdrop-blur-md"
          )}>
            {quality}
          </Badge>
        </div>

        {/* Action Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play className="h-6 w-6 text-black fill-black ml-1" />
          </div>
        </div>

        {/* Bookmark */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsBookmarked(!isBookmarked);
          }}
          className="absolute top-4 right-4 p-2.5 rounded-2xl glass hover:bg-primary/20 transition-colors z-10"
        >
          <Bookmark className={cn("h-4 w-4", isBookmarked ? "fill-primary text-primary" : "text-white")} />
        </button>

        {/* Bottom Tag */}
        <div className="absolute bottom-4 left-4 right-4 glass p-2 rounded-2xl flex items-center justify-center gap-2 text-[9px] font-black italic text-primary uppercase group-hover:bg-primary group-hover:text-black transition-all">
          <Zap className="h-3 w-3 fill-current" />
          Stream Pro
        </div>
      </div>
      <h3 className="font-headline text-xs font-bold truncate px-1 text-white/90 group-hover:text-primary transition-colors tracking-tight uppercase italic">
        {title}
      </h3>
    </div>
  )
}
