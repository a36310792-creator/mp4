"use client"

import React from 'react'
import { TrendingUp, Menu, Zap, CheckCircle2, ChevronDown } from 'lucide-react'
import { MovieCard } from '@/components/movies/MovieCard'
import { AISearch } from '@/components/movies/AISearch'
import { BottomNav } from '@/components/navigation/BottomNav'
import { AdminModal } from '@/components/admin/AdminModal'
import { AppSidebar } from '@/components/navigation/AppSidebar'
import { DiscoverView } from '@/components/views/DiscoverView'
import { WatchlistView } from '@/components/views/WatchlistView'
import { MovieDetailsView } from '@/components/movies/MovieDetailsView'
import { DownloadHubView } from '@/components/movies/DownloadHubView'
import { WebPlayerView } from '@/components/movies/WebPlayerView'
import { AdminDashboardView } from '@/components/views/AdminDashboardView'
import { SponsoredAd } from '@/components/monetization/SponsoredAd'
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query, orderBy } from 'firebase/firestore'
import { cn } from '@/lib/utils'

const AD_URL = "https://www.effectivecpmnetwork.com/wfuss39v?key=3a7661ff64367185f7512707ef7a9732"

const DUMMY_MOVIES = [
  {
    id: 'trial-1',
    title: 'Deadpool & Wolverine',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
    quality: '4K Ultra HD',
    releaseYear: '2024',
    language: 'Hindi',
    synopsis: 'A weary Wolverine finds himself recovering from his injuries when he comes across a loudmouth Deadpool who has traveled back in time to heal his best friend.',
    categories: ['Action', 'Comedy', 'Sci-Fi'],
    industryTag: 'Hollywood',
    videoUrl: 'https://www.youtube.com/embed/73_1biulkYk',
    downloadUrl: 'https://example.com/download/deadpool'
  },
  {
    id: 'trial-2',
    title: 'John Wick: Chapter 4',
    posterUrl: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHazJqc.jpg',
    quality: '1080p Full HD',
    releaseYear: '2023',
    language: 'English',
    synopsis: 'With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table.',
    categories: ['Action', 'Thriller'],
    industryTag: 'Hollywood',
    videoUrl: 'https://www.youtube.com/embed/qEVUrk44GE0',
    downloadUrl: 'https://example.com/download/johnwick'
  },
  {
    id: 'trial-3',
    title: 'Avatar: The Way of Water',
    posterUrl: 'https://image.tmdb.org/t/p/w500/t6HIqrHeCPJ159265r9fR0QzGIE.jpg',
    quality: '4K Ultra HD',
    releaseYear: '2022',
    language: 'English',
    synopsis: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started.',
    categories: ['Sci-Fi', 'Action', 'Adventure'],
    industryTag: 'Hollywood',
    videoUrl: 'https://www.youtube.com/embed/d9MyW72ELq0',
    downloadUrl: 'https://example.com/download/avatar'
  },
  {
    id: 'trial-4',
    title: 'Inception',
    posterUrl: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    quality: '1080p Full HD',
    releaseYear: '2010',
    language: 'English',
    synopsis: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    categories: ['Sci-Fi', 'Thriller', 'Action'],
    industryTag: 'Hollywood',
    videoUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
    downloadUrl: 'https://example.com/download/inception'
  }
]

export default function Home() {
  const db = useFirestore()
  const [isAdminModalOpen, setIsAdminModalOpen] = React.useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState('')
  
  // Tab State
  const [activeTab, setActiveTab] = React.useState('home')
  
  // Drill-down View State
  const [activeDrillDown, setActiveDrillDown] = React.useState<'main' | 'details' | 'hub' | 'player'>('main')
  const [selectedMovie, setSelectedMovie] = React.useState<any>(null)
  
  // Filtering States
  const [activeGenre, setActiveGenre] = React.useState('ALL')
  const [activeIndustry, setActiveIndustry] = React.useState('ALL')

  // Local Persistence State
  const [movies, setMovies] = React.useState<any[]>([])

  // Initialize from LocalStorage
  React.useEffect(() => {
    const saved = localStorage.getItem('savedMovies')
    if (saved) {
      try {
        setMovies(JSON.parse(saved))
      } catch (e) {
        setMovies(DUMMY_MOVIES)
      }
    } else {
      setMovies(DUMMY_MOVIES)
      localStorage.setItem('savedMovies', JSON.stringify(DUMMY_MOVIES))
    }
  }, [])

  // Local Data Handlers
  const handleMovieAdded = (newMovie: any) => {
    const updatedMovies = [newMovie, ...movies]
    setMovies(updatedMovies)
    localStorage.setItem('savedMovies', JSON.stringify(updatedMovies))
  }

  const handleMovieDeleted = (movieId: string) => {
    const updatedMovies = movies.filter(m => m.id !== movieId)
    setMovies(updatedMovies)
    localStorage.setItem('savedMovies', JSON.stringify(updatedMovies))
  }

  const handleMovieUpdated = (updatedMovie: any) => {
    const updatedMovies = movies.map(m => m.id === updatedMovie.id ? updatedMovie : m)
    setMovies(updatedMovies)
    localStorage.setItem('savedMovies', JSON.stringify(updatedMovies))
  }
  
  const moviesQuery = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, 'movies'), orderBy('createdAt', 'desc'))
  }, [db])

  const { data: firestoreMovies } = useCollection(moviesQuery)

  const allMovies = React.useMemo(() => {
    const firestoreList = firestoreMovies || []
    const combined = [...firestoreList, ...movies]
    const unique = Array.from(new Map(combined.map(item => [item.id || item.title, item])).values())
    return unique
  }, [firestoreMovies, movies])

  const filteredMovies = React.useMemo(() => {
    return allMovies.filter((movie: any) => {
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGenre = activeGenre === 'ALL' || (movie.categories && movie.categories.some((cat: string) => cat.toUpperCase() === activeGenre));
      const matchesIndustry = activeIndustry === 'ALL' || (movie.industryTag && movie.industryTag.toUpperCase() === activeIndustry);
      
      return matchesSearch && matchesGenre && matchesIndustry;
    })
  }, [allMovies, searchQuery, activeGenre, activeIndustry])

  const handleCardClick = (movie: any) => {
    window.open(AD_URL, '_blank');
    setSelectedMovie(movie)
    setActiveDrillDown('details')
  }

  const handleSidebarCategorySelect = (value: string, type: 'genre' | 'industry') => {
    if (type === 'genre') {
      setActiveGenre(value.toUpperCase());
      setActiveIndustry('ALL');
    } else {
      setActiveIndustry(value.toUpperCase());
      setActiveGenre('ALL');
    }
    setActiveTab('home');
    setIsSidebarOpen(false);
  }

  // Admin Dashboard View
  if (activeTab === 'admin-dashboard') {
    return (
      <AdminDashboardView 
        onBack={() => setActiveTab('home')}
        movies={movies}
        onMovieAdded={handleMovieAdded}
        onMovieDeleted={handleMovieDeleted}
        onMovieUpdated={handleMovieUpdated}
      />
    )
  }

  // Drill-down View Routing
  if (activeDrillDown === 'details' && selectedMovie) {
    return (
      <MovieDetailsView 
        movie={selectedMovie} 
        onBack={() => setActiveDrillDown('main')} 
        onNext={() => setActiveDrillDown('hub')}
        onWatch={() => setActiveDrillDown('player')}
      />
    )
  }

  if (activeDrillDown === 'hub' && selectedMovie) {
    return (
      <DownloadHubView 
        movie={selectedMovie} 
        onBack={() => setActiveDrillDown('details')} 
        onNext={() => setActiveDrillDown('player')}
      />
    )
  }

  if (activeDrillDown === 'player' && selectedMovie) {
    return (
      <WebPlayerView 
        movie={selectedMovie} 
        onBack={() => setActiveDrillDown('details')} 
      />
    )
  }

  return (
    <main className="max-w-5xl mx-auto pt-8 px-4 pb-32">
      <AppSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onSelectCategory={handleSidebarCategorySelect}
      />

      {/* Persistent Header */}
      <header className="mb-10 flex flex-col items-center gap-6 relative">
        <div className="bg-primary/10 border border-primary/20 rounded-full px-4 py-2 flex items-center gap-2 text-[10px] font-bold text-primary italic uppercase tracking-wider">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Streaming Pro
        </div>
        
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

      {/* Conditional View Rendering */}
      {activeTab === 'home' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-8">
            <AISearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          </div>

          <div className="flex flex-col items-center gap-2 mb-10 px-4">
            <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black italic">SPONSORED PREMIUM CONTENT</span>
            <div className="w-full max-w-xl bg-secondary/30 rounded-2xl p-5 flex items-center gap-5 border border-white/5 cyan-box-glow backdrop-blur-md">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <Zap className="h-6 w-6 text-primary fill-primary animate-pulse" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white font-black italic text-lg tracking-tight uppercase leading-none">UNLOCK HIGH SPEED SERVER</span>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-[#28a745] fill-[#28a745]" />
                  <span className="text-[#28a745] text-[10px] font-black uppercase tracking-widest italic">VERIFIED SECURE LINK</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ad Slot 1 */}
          <div className="mb-8">
            <SponsoredAd />
          </div>

          <div className="space-y-4 mb-12">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 px-4 -mx-4 md:mx-0">
              {['ALL', 'ACTION', 'HORROR', 'ANIME', 'SCI-FI'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveGenre(cat)}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-[11px] font-black italic tracking-wider transition-all uppercase whitespace-nowrap",
                    activeGenre === cat 
                      ? "bg-primary text-black cyan-box-glow" 
                      : "bg-secondary/50 text-muted-foreground hover:text-white border border-transparent hover:border-white/10"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 px-4 -mx-4 md:mx-0">
              {['ALL', 'BOLLYWOOD', 'HOLLYWOOD', 'YEAR: ALL'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => !cat.includes('YEAR') && setActiveIndustry(cat)}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-[11px] font-black italic tracking-wider transition-all uppercase border whitespace-nowrap flex items-center gap-2",
                    activeIndustry === cat 
                      ? "bg-secondary/30 text-primary border-primary cyan-box-glow" 
                      : "bg-secondary/50 text-muted-foreground border-transparent hover:border-white/10 hover:text-white"
                  )}
                >
                  {cat}
                  {cat.includes('YEAR') && <ChevronDown className="h-3 w-3" />}
                </button>
              ))}
            </div>
          </div>

          <section className="mb-12">
            <div className="flex items-center gap-2 mb-8 justify-center">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-black font-headline tracking-tight uppercase italic">Dynamic Library</h2>
            </div>

            {filteredMovies.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {filteredMovies.map((movie: any) => (
                  <MovieCard 
                    key={movie.id}
                    title={movie.title}
                    imageUrl={movie.posterUrl}
                    quality={movie.quality || '4K'}
                    onClick={() => handleCardClick(movie)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center glass rounded-3xl border-dashed border-white/10">
                <p className="text-muted-foreground font-medium italic">No movies found in this category.</p>
              </div>
            )}
          </section>

          {/* Ad Slot 2 */}
          <div className="mt-8">
            <SponsoredAd />
          </div>
        </div>
      )}

      {activeTab === 'discover' && <DiscoverView onMovieClick={handleCardClick} />}
      {activeTab === 'watchlist' && <WatchlistView />}

      <AdminModal 
        isOpen={isAdminModalOpen} 
        onClose={() => setIsAdminModalOpen(false)} 
        movies={movies}
        onMovieAdded={handleMovieAdded}
        onSwitchToDashboard={() => {
          setActiveTab('admin-dashboard');
          setIsAdminModalOpen(false);
        }}
      />

      <BottomNav 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onSettingsClick={() => setIsAdminModalOpen(true)} 
      />
    </main>
  )
}
