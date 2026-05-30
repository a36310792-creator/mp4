
"use client"

import React from 'react'
import { cn } from '@/lib/utils'

interface CategoryPillsProps {
  categories: string[]
  activeCategory: string
  onCategoryChange: (category: string) => void
  className?: string
}

export function CategoryPills({ categories, activeCategory, onCategoryChange, className }: CategoryPillsProps) {
  return (
    <div className={cn("flex gap-2 overflow-x-auto pb-4 px-4 scrollbar-hide no-scrollbar", className)}>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "whitespace-nowrap rounded-full px-5 py-2 text-xs font-bold transition-all border",
            activeCategory === category 
              ? "bg-primary text-black border-primary cyan-box-glow" 
              : "bg-secondary text-muted-foreground border-white/5 hover:border-white/20"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
