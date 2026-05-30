"use client"

import React from 'react'
import { TrendingUp, Bolt, Search, Sparkles } from 'lucide-react'
import { HeroHub } from '@/components/movies/HeroHub'
import { MovieCard } from '@/components/movies/MovieCard'
import { CategoryPills } from '@/components/movies/CategoryPills'
import { AISearch } from '@/components/movies/AISearch'
import { BottomNav } from '@/components/navigation/BottomNav'
import { MovieCuration } from '@/components/movies/MovieCuration'
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query, orderBy } from 'firebase/firestore'

export default function Home() {
  const [activeGenre, setActiveGenre] = React.useState('ALL')
  const db = useFirestore()
  
  const moviesQuery = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, 'movies'), orderBy('createdAt', 'desc'))
  }, [db])

  const { data: movies, loading } = useCollection(moviesQuery)

  const genres = ['ALL', 'ACTION', 'HORROR', 'ANIME', 'SCI-FI', 'DRAMA']

  const filteredMovies = movies?.filter(m => activeGenre === 'ALL' || (m as any).genre?.toUpperCase() === activeGenre) || []

  return (
    <main className="max-w-4xl mx-auto pt-6 px-0 pb-32">
      {/* Header */}
      <header className="px-6 mb-8 flex justify-between items-center">
        <div className="flex flex-col">
          <h1 className="text-2xl font-black font-headline tracking-tighter italic text-white cyan-glow uppercase">
            4KMovies
          </h1>
        </div>
        <div className="bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 flex items-center gap-2 text-[11px] font-bold text-primary italic">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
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
        className="mb-6"
      />

      {/* Trending Content */}
      <section className="px-4 mb-10">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-black font-headline tracking-tight uppercase italic">Dynamic Library</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-[2/3] bg-secondary rounded-2xl" />
            ))}
          </div>
        ) : filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filteredMovies.map((movie: any) => (
              <MovieCard 
                key={movie.id}
                title={movie.title}
                imageUrl={movie.posterUrl}
                quality={movie.quality as any}
                isPro={true}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground">
            <p>No movies found. Add some in the Admin panel!</p>
          </div>
        )}
      </section>

      {/* AI Curation */}
      <MovieCuration />

      {/* Navigation */}
      <BottomNav />
    </main>
  )
}
