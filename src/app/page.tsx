"use client"

import React from 'react'
import { TrendingUp, Sparkles, Menu } from 'lucide-react'
import { MovieCard } from '@/components/movies/MovieCard'
import { AISearch } from '@/components/movies/AISearch'
import { BottomNav } from '@/components/navigation/BottomNav'
import { AdminModal } from '@/components/admin/AdminModal'
import { AppSidebar } from '@/components/navigation/AppSidebar'
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query, orderBy } from 'firebase/firestore'

export default function Home() {
  const db = useFirestore()
  const [isAdminModalOpen, setIsAdminModalOpen] = React.useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState('')
  
  const moviesQuery = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, 'movies'), orderBy('createdAt', 'desc'))
  }, [db])

  const { data: movies, loading } = useCollection(moviesQuery)

  const filteredMovies = React.useMemo(() => {
    if (!movies) return []
    return movies.filter((movie: any) => 
      movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [movies, searchQuery])

  return (
    <main className="max-w-5xl mx-auto pt-8 px-4 pb-32">
      {/* Sidebar Component */}
      <AppSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Header Section */}
      <header className="mb-10 flex flex-col items-center gap-6 relative">
        <div className="bg-primary/10 border border-primary/20 rounded-full px-4 py-2 flex items-center gap-2 text-[10px] font-bold text-primary italic uppercase tracking-wider">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Streaming Pro
        </div>
        
        {/* Brand Area with Menu Button */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 rounded-full hover:bg-white/5 text-white transition-colors lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2"
          >
            <Menu className="h-8 w-8" />
          </button>
          
          <h1 className="text-[40px] md:text-[60px] font-black font-headline tracking-tighter italic text-white text-center uppercase leading-none" 
              style={{ textShadow: '0 0 20px rgba(0, 229, 255, 0.5)' }}>
            4KMOVIES
          </h1>
        </div>
      </header>

      {/* Semantic AI Search */}
      <div className="mb-12">
        <AISearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      </div>

      {/* Movie Grid */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-black font-headline tracking-tight uppercase italic">Dynamic Library</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="aspect-[2/3] bg-secondary/50 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : movies && movies.length > 0 ? (
          filteredMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredMovies.map((movie: any) => (
                <MovieCard 
                  key={movie.id}
                  title={movie.title}
                  imageUrl={movie.posterUrl}
                  quality={movie.quality || '4K'}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center glass rounded-3xl border-dashed border-white/10">
              <p className="text-muted-foreground font-medium italic">No movies found matching your search.</p>
            </div>
          )
        ) : (
          <div className="py-20 text-center glass rounded-3xl border-dashed border-white/10">
            <Sparkles className="h-10 w-10 text-primary/20 mx-auto mb-4" />
            <p className="text-muted-foreground font-medium italic">The cinematic library is currently empty.</p>
            <p className="text-xs text-muted-foreground/60 mt-2">Open Settings to publish movies.</p>
          </div>
        )}
      </section>

      {/* Admin Modal */}
      <AdminModal 
        isOpen={isAdminModalOpen} 
        onClose={() => setIsAdminModalOpen(false)} 
      />

      {/* Mobile Navigation */}
      <BottomNav onSettingsClick={() => setIsAdminModalOpen(true)} />
    </main>
  )
}
