"use client"

import React from 'react'
import { Search, Sparkles, X, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { semanticMovieSearch, SemanticMovieSearchOutput } from '@/ai/flows/semantic-movie-search'
import { Badge } from '@/components/ui/badge'

interface AISearchProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
}

export function AISearch({ searchQuery, onSearchChange }: AISearchProps) {
  const [isSearching, setIsSearching] = React.useState(false)
  const [results, setResults] = React.useState<SemanticMovieSearchOutput | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    
    setIsSearching(true)
    try {
      const output = await semanticMovieSearch(searchQuery)
      setResults(output)
    } catch (error) {
      console.error(error)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className="px-4 mb-8">
      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>
        <Input 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search movies, mood, or 'gritty 90s sci-fi'..." 
          className="w-full bg-secondary/80 backdrop-blur-sm border-white/5 rounded-full pl-12 pr-12 h-14 text-sm focus:border-primary/50 cyan-box-glow transition-all"
        />
        <div className="absolute inset-y-0 right-4 flex items-center gap-2">
          {isSearching ? (
            <Loader2 className="h-5 w-5 text-primary animate-spin" />
          ) : searchQuery ? (
            <button type="button" onClick={() => { onSearchChange(''); setResults(null); }} className="text-muted-foreground hover:text-white">
              <X className="h-5 w-5" />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="bg-white/10 text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/5">Action</div>
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            </div>
          )}
        </div>
      </form>

      {results && (
        <div className="mt-4 p-5 rounded-3xl glass animate-in fade-in slide-in-from-top-4 duration-300">
          <h4 className="text-[10px] font-black tracking-widest text-primary uppercase mb-4 flex items-center gap-2">
            <Sparkles className="h-3 w-3" /> AI CURATION ENGINE
          </h4>
          <div className="flex flex-wrap gap-2">
            {results.genres.map(g => <Badge key={g} variant="outline" className="border-primary/30 text-primary bg-primary/5">{g}</Badge>)}
            {results.keywords.map(k => <Badge key={k} variant="secondary" className="bg-white/5 border-none">{k}</Badge>)}
            {results.mood.map(m => <Badge key={m} variant="secondary" className="bg-primary/10 text-primary border-none">{m}</Badge>)}
            {results.timePeriod && <Badge variant="outline" className="border-white/10">{results.timePeriod}</Badge>}
          </div>
          <p className="mt-4 text-[11px] text-muted-foreground italic font-medium">
            Parsing metadata to find matching cinematic experiences...
          </p>
        </div>
      )}
    </div>
  )
}
