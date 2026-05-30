
"use client"

import React from 'react'
import { TrendingUp, Bolt } from 'lucide-react'
import { HeroHub } from '@/components/movies/HeroHub'
import { MovieCard } from '@/components/movies/MovieCard'
import { CategoryPills } from '@/components/movies/CategoryPills'
import { AISearch } from '@/components/movies/AISearch'
import { BottomNav } from '@/components/navigation/BottomNav'
import { MovieCuration } from '@/components/movies/MovieCuration'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export default function Home() {
  const [activeGenre, setActiveGenre] = React.useState('ALL')
  const [activeOrigin, setActiveOrigin] = React.useState('ALL')

  const genres = ['ALL', 'ACTION', 'HORROR', 'ANIME', 'SCI-FI', 'DRAMA']
  const origins = ['ALL', 'BOLLYWOOD', 'HOLLYWOOD', 'GLOBAL']

  const trendingMovies = PlaceHolderImages.filter(img => img.id.startsWith('movie-'))

  return (
    <main className="max-w-4xl mx-auto pt-6 px-0 pb-32">
      {/* Header */}
      <header className="px-6 mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-black font-headline tracking-tighter italic text-primary cyan-glow">
          CINEMACE
        </h1>
        <div className="bg-accent/20 border border-accent/30 rounded-full px-3 py-1 flex items-center gap-2 text-[10px] font-black text-accent italic">
          <Bolt className="h-3 w-3 fill-current" />
          STREAMING PRO
        </div>
      </header>

      {/* AI Semantic Search */}
      <AISearch />

      {/* Hero Featured */}
      <HeroHub />

      {/* Filters */}
      <CategoryPills 
        categories={genres} 
        activeCategory={activeGenre} 
        onCategoryChange={setActiveGenre}
        className="mb-2"
      />
      <CategoryPills 
        categories={origins} 
        activeCategory={activeOrigin} 
        onCategoryChange={setActiveOrigin}
      />

      {/* Trending Content */}
      <section className="px-4 mb-10">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-black font-headline tracking-tight uppercase italic">Trending Content</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trendingMovies.map((movie, idx) => (
            <MovieCard 
              key={movie.id}
              title={movie.description}
              imageUrl={movie.imageUrl}
              quality={idx % 2 === 0 ? '4K' : 'HD'}
              isPro={idx % 3 !== 0}
            />
          ))}
        </div>
      </section>

      {/* AI Curation */}
      <MovieCuration />

      {/* Personal Recommendation Feed - Grid Repeat */}
      <section className="px-4 mb-10">
        <div className="flex items-center gap-2 mb-6">
          <Bolt className="h-5 w-5 text-accent" />
          <h2 className="text-lg font-black font-headline tracking-tight uppercase italic">For You</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trendingMovies.slice().reverse().map((movie, idx) => (
            <MovieCard 
              key={`${movie.id}-foryou`}
              title={movie.description}
              imageUrl={movie.imageUrl}
              quality="4K"
              isPro={true}
            />
          ))}
        </div>
      </section>

      {/* Navigation */}
      <BottomNav />
    </main>
  )
}
