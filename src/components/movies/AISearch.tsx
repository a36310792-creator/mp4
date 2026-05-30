
"use client"

import React from 'react'
import { Search, Sparkles, X, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { semanticMovieSearch, SemanticMovieSearchOutput } from '@/ai/flows/semantic-movie-search'
import { Badge } from '@/components/ui/badge'

export function AISearch() {
  const [query, setQuery] = React.useState('')
  const [isSearching, setIsSearching] = React.useState(false)
  const [results, setResults] = React.useState<SemanticMovieSearchOutput | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    
    setIsSearching(true)
    try {
      const output = await semanticMovieSearch(query)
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
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>
        <Input 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies, mood, or 'gritty 90s sci-fi'..." 
          className="w-full bg-secondary border-white/5 rounded-full pl-12 pr-12 py-6 text-sm focus:border-primary/50 cyan-box-glow transition-all"
        />
        <div className="absolute inset-y-0 right-4 flex items-center">
          {isSearching ? (
            <Loader2 className="h-5 w-5 text-primary animate-spin" />
          ) : query ? (
            <button type="button" onClick={() => { setQuery(''); setResults(null); }} className="text-muted-foreground hover:text-white">
              <X className="h-5 w-5" />
            </button>
          ) : (
            <Sparkles className="h-5 w-5 text-accent animate-pulse" />
          )}
        </div>
      </form>

      {results && (
        <div className="mt-4 p-4 rounded-2xl glass animate-in fade-in slide-in-from-top-4 duration-300">
          <h4 className="text-[10px] font-black tracking-widest text-accent uppercase mb-3 flex items-center gap-2">
            <Sparkles className="h-3 w-3" /> AI Insights Found
          </h4>
          <div className="flex flex-wrap gap-2">
            {results.genres.map(g => <Badge key={g} variant="outline" className="border-primary/30 text-primary">{g}</Badge>)}
            {results.keywords.map(k => <Badge key={k} variant="secondary">{k}</Badge>)}
            {results.mood.map(m => <Badge key={m} variant="secondary" className="bg-accent/20 text-accent border-accent/20">{m}</Badge>)}
            {results.timePeriod && <Badge variant="outline">{results.timePeriod}</Badge>}
            {results.audience?.map(a => <Badge key={a} variant="outline" className="bg-white/5">{a}</Badge>)}
          </div>
          <p className="mt-4 text-xs text-muted-foreground italic font-medium">
            Discovering titles matching these criteria...
          </p>
        </div>
      )}
    </div>
  )
}
