"use client"

import React from 'react'
import { ArrowLeft, LayoutDashboard, ShieldCheck, Film, PlusCircle, Sparkles, Check, Edit3, Trash2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

interface AdminDashboardViewProps {
  onBack: () => void
  movies: any[]
  onMovieAdded: (movie: any) => void
  onMovieDeleted: (movieId: string) => void
  onMovieUpdated: (movie: any) => void
}

export function AdminDashboardView({ onBack, movies, onMovieAdded, onMovieDeleted, onMovieUpdated }: AdminDashboardViewProps) {
  const [editingMovieId, setEditingMovieId] = React.useState<string | null>(null)
  const [isPublishing, setIsPublishing] = React.useState(false)

  // Form States
  const [title, setTitle] = React.useState('')
  const [posterUrl, setPosterUrl] = React.useState('')
  const [videoUrl, setVideoUrl] = React.useState('')
  const [quality, setQuality] = React.useState('4K Ultra HD')
  const [industryTag, setIndustryTag] = React.useState('Hollywood')
  const [downloadUrl, setDownloadUrl] = React.useState('')
  const [releaseYear, setReleaseYear] = React.useState(new Date().getFullYear().toString())
  const [language, setLanguage] = React.useState('Hindi')
  const [synopsis, setSynopsis] = React.useState('')
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([])

  const categories = ['Action', 'Horror', 'Anime', 'Sci-Fi', 'Bollywood', 'Hollywood', 'Web Series']

  const resetForm = () => {
    setTitle('')
    setPosterUrl('')
    setVideoUrl('')
    setDownloadUrl('')
    setSynopsis('')
    setSelectedCategories([])
    setEditingMovieId(null)
    setQuality('4K Ultra HD')
    setIndustryTag('Hollywood')
    setLanguage('Hindi')
  }

  const handleEdit = (movie: any) => {
    setEditingMovieId(movie.id)
    setTitle(movie.title)
    setPosterUrl(movie.posterUrl)
    setVideoUrl(movie.videoUrl || '')
    setDownloadUrl(movie.downloadUrl || '')
    setQuality(movie.quality || '4K Ultra HD')
    setIndustryTag(movie.industryTag || 'Hollywood')
    setReleaseYear(movie.releaseYear || new Date().getFullYear().toString())
    setLanguage(movie.language || 'Hindi')
    setSynopsis(movie.synopsis || '')
    setSelectedCategories(movie.categories || [])
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsPublishing(true)

    const movieData = {
      id: editingMovieId || `local-${Date.now()}`,
      title,
      posterUrl,
      videoUrl,
      quality,
      industryTag,
      downloadUrl,
      releaseYear,
      language,
      synopsis,
      categories: selectedCategories,
      createdAt: new Date().toISOString()
    }

    if (editingMovieId) {
      onMovieUpdated(movieData)
    } else {
      onMovieAdded(movieData)
    }

    setTimeout(() => {
      setIsPublishing(false)
      resetForm()
    }, 800)
  }

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  return (
    <div className="min-h-screen bg-background pb-32 animate-in fade-in duration-500">
      {/* Dashboard Nav */}
      <nav className="sticky top-0 z-50 glass border-none p-6 mb-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button 
            onClick={onBack}
            variant="ghost"
            className="text-primary hover:text-white uppercase font-black italic gap-2 rounded-full"
          >
            <ArrowLeft className="h-4 w-4" />
            Exit Admin / Back to Website
          </Button>
          <div className="flex items-center gap-3 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span className="text-[10px] font-black italic text-primary uppercase tracking-widest">Secure Terminal Active</span>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black italic text-primary cyan-glow uppercase tracking-tighter mb-2">
            ADMIN CONTROL CENTER
          </h1>
          <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-[0.4em]">Advanced Cinematic Management</p>
        </div>

        {/* Management Form */}
        <div className="glass rounded-[2.5rem] p-8 md:p-12 mb-16 border-primary/10 cyan-box-glow">
          <div className="flex items-center gap-3 mb-10">
            <PlusCircle className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-black italic uppercase text-white tracking-tight">
              {editingMovieId ? 'Update Cinematic' : 'Inject New Release'}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Production Title</Label>
                  <Input 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                    placeholder="Enter movie title" 
                    className="bg-[#15171e] border-none h-12 rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Poster Image URL</Label>
                  <Input 
                    value={posterUrl} 
                    onChange={(e) => setPosterUrl(e.target.value)} 
                    placeholder="High-res image source" 
                    className="bg-[#15171e] border-none h-12 rounded-xl"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Quality</Label>
                    <Select value={quality} onValueChange={setQuality}>
                      <SelectTrigger className="bg-[#15171e] border-none h-12 rounded-xl text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#15171e] border-primary/20">
                        <SelectItem value="4K Ultra HD">4K Ultra HD</SelectItem>
                        <SelectItem value="1080p Full HD">1080p Full HD</SelectItem>
                        <SelectItem value="720p HD">720p HD</SelectItem>
                        <SelectItem value="480p SD">480p SD</SelectItem>
                        <SelectItem value="CAM Rip">CAM Rip</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Industry</Label>
                    <Select value={industryTag} onValueChange={setIndustryTag}>
                      <SelectTrigger className="bg-[#15171e] border-none h-12 rounded-xl text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#15171e] border-primary/20">
                        <SelectItem value="Hollywood">Hollywood</SelectItem>
                        <SelectItem value="Bollywood">Bollywood</SelectItem>
                        <SelectItem value="Tollywood">Tollywood</SelectItem>
                        <SelectItem value="Anime">Anime</SelectItem>
                        <SelectItem value="K-Drama">K-Drama</SelectItem>
                        <SelectItem value="Web Series">Web Series</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Direct Stream URL</Label>
                  <Input 
                    value={videoUrl} 
                    onChange={(e) => setVideoUrl(e.target.value)} 
                    placeholder="Watch online endpoint" 
                    className="bg-[#15171e] border-none h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Download Repository Link</Label>
                  <Input 
                    value={downloadUrl} 
                    onChange={(e) => setDownloadUrl(e.target.value)} 
                    placeholder="High speed server link" 
                    className="bg-[#15171e] border-none h-12 rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Release Year</Label>
                    <Input 
                      value={releaseYear} 
                      onChange={(e) => setReleaseYear(e.target.value)} 
                      className="bg-[#15171e] border-none h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Language</Label>
                    <Input 
                      value={language} 
                      onChange={(e) => setLanguage(e.target.value)} 
                      className="bg-[#15171e] border-none h-12 rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Classification Categories</Label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={cn(
                      "px-4 py-2 rounded-full text-[11px] font-bold transition-all border",
                      selectedCategories.includes(cat)
                        ? "bg-primary text-black border-primary cyan-box-glow"
                        : "bg-[#15171e] text-muted-foreground border-white/5 hover:border-primary/30"
                    )}
                  >
                    {cat}
                    {selectedCategories.includes(cat) && <Check className="inline-block ml-1.5 h-3 w-3" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Plot Synopsis</Label>
              <Textarea 
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
                placeholder="Draft the cinematic narrative..."
                className="bg-[#15171e] border-none min-h-[120px] rounded-2xl resize-none p-4"
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1 h-16 font-black italic text-xl cyan-box-glow rounded-2xl bg-primary text-black hover:bg-primary/90" disabled={isPublishing}>
                {isPublishing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Film className="mr-2 h-5 w-5" />}
                {editingMovieId ? 'UPDATE RELEASE' : 'INITIALIZE WORLDWIDE RELEASE'}
              </Button>
              {editingMovieId && (
                <Button type="button" onClick={resetForm} variant="outline" className="h-16 px-6 rounded-2xl border-white/10 text-muted-foreground hover:text-white">
                  CANCEL
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* Manage Content List */}
        <div className="space-y-8">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-5 w-5 text-primary" />
            <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">Manage Content</h3>
          </div>

          <div className="space-y-4">
            {movies.map((movie) => (
              <div 
                key={movie.id} 
                className="flex items-center justify-between p-4 bg-[#15171e] rounded-3xl border border-white/5 hover:border-primary/20 transition-all group"
              >
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="w-14 h-20 rounded-xl overflow-hidden shrink-0 border border-white/10">
                    <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="font-bold text-base text-white truncate uppercase italic group-hover:text-primary transition-colors">{movie.title}</h4>
                    <div className="flex gap-2">
                      <span className="text-[9px] font-black text-primary/60 uppercase tracking-widest">{movie.quality}</span>
                      <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">•</span>
                      <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">{movie.industryTag}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pr-4">
                  <button 
                    onClick={() => handleEdit(movie)}
                    className="p-3 rounded-2xl bg-primary/10 text-primary hover:bg-primary hover:text-black transition-all"
                    title="Edit"
                  >
                    <Edit3 className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => {
                      if (window.confirm('Delete this release permanently?')) {
                        onMovieDeleted(movie.id)
                      }
                    }}
                    className="p-3 rounded-2xl bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-all"
                    title="Delete"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
            {movies.length === 0 && (
              <div className="text-center py-20 glass rounded-[2.5rem] border-dashed border-white/10">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.5em]">No cinematic artifacts discovered</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
