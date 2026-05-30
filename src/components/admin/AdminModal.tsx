
"use client"

import React from 'react'
import { X, ShieldCheck, PlusCircle, Loader2, Sparkles, ArrowLeft, Check, Film } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useFirestore } from '@/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { useToast } from '@/hooks/use-toast'
import { errorEmitter } from '@/firebase/error-emitter'
import { FirestorePermissionError } from '@/firebase/errors'
import { cn } from '@/lib/utils'

interface AdminModalProps {
  isOpen: boolean
  onClose: () => void
}

type AdminView = 'LOGIN' | 'QUICK_PUBLISH' | 'MANAGEMENT'

export function AdminModal({ isOpen, onClose }: AdminModalProps) {
  const db = useFirestore()
  const { toast } = useToast()
  
  // Auth State
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)
  const [currentView, setCurrentView] = React.useState<AdminView>('LOGIN')

  // Form State
  const [title, setTitle] = React.useState('')
  const [posterUrl, setPosterUrl] = React.useState('')
  const [videoUrl, setVideoUrl] = React.useState('')
  const [quality, setQuality] = React.useState('4K Ultra HD')
  
  // Advanced Form State
  const [industryTag, setIndustryTag] = React.useState('Hollywood')
  const [watchOnlineUrl, setWatchOnlineUrl] = React.useState('')
  const [downloadUrl, setDownloadUrl] = React.useState('')
  const [releaseYear, setReleaseYear] = React.useState(new Date().getFullYear().toString())
  const [language, setLanguage] = React.useState('Hindi')
  const [synopsis, setSynopsis] = React.useState('')
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([])
  
  const [isPublishing, setIsPublishing] = React.useState(false)

  const categories = ['Action', 'Horror', 'Anime', 'Sci-Fi', 'Bollywood', 'Hollywood', 'Web Series']

  if (!isOpen) return null

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === 'dhirajdhakad405@gmail.com' && password === '923688') {
      setIsLoggedIn(true)
      setCurrentView('QUICK_PUBLISH')
      toast({
        title: "Access Granted",
        description: "Welcome to the 4KMovies Control Center."
      })
    } else {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Invalid credentials. Please verify your identity."
      })
    }
  }

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  const handleAddMovie = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!db) return
    setIsPublishing(true)
    
    const movieData = {
      title,
      posterUrl,
      videoUrl: videoUrl || watchOnlineUrl,
      quality,
      industryTag: currentView === 'MANAGEMENT' ? industryTag : null,
      downloadUrl: currentView === 'MANAGEMENT' ? downloadUrl : null,
      releaseYear: currentView === 'MANAGEMENT' ? releaseYear : null,
      language: currentView === 'MANAGEMENT' ? language : null,
      synopsis: currentView === 'MANAGEMENT' ? synopsis : null,
      categories: currentView === 'MANAGEMENT' ? selectedCategories : [],
      createdAt: serverTimestamp()
    }

    addDoc(collection(db, "movies"), movieData)
      .then(() => {
        toast({
          title: "Cinema Published",
          description: `${title} is now available in the 4K library.`
        })
        setTitle('')
        setPosterUrl('')
        setVideoUrl('')
        setWatchOnlineUrl('')
        setDownloadUrl('')
        setSynopsis('')
        setSelectedCategories([])
        if (currentView === 'MANAGEMENT') setCurrentView('QUICK_PUBLISH')
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: 'movies',
          operation: 'create',
          requestResourceData: movieData
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => {
        setIsPublishing(false)
      })
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl animate-in fade-in duration-300 overflow-y-auto">
      <div className={cn(
        "relative w-full transition-all duration-500 glass border-primary/20 cyan-box-glow p-8 overflow-hidden",
        currentView === 'MANAGEMENT' ? "max-w-3xl rounded-3xl" : "max-w-lg rounded-[2.5rem]"
      )}>
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-white z-10"
        >
          <X className="h-6 w-6" />
        </button>

        {currentView === 'LOGIN' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                <ShieldCheck className="text-primary h-6 w-6" />
              </div>
              <h2 className="text-2xl font-black italic text-primary cyan-glow uppercase tracking-tighter">Admin Login</h2>
              <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Secure Studio Access</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Terminal Email</Label>
                <Input 
                  type="email"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="bg-[#15171e] border-none h-12 rounded-xl"
                  placeholder="name@studio.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Access Key</Label>
                <Input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="bg-[#15171e] border-none h-12 rounded-xl"
                  placeholder="••••••••"
                  required
                />
              </div>
              <Button type="submit" className="w-full h-14 font-black italic text-lg cyan-box-glow rounded-xl bg-primary text-black hover:bg-primary/90">
                UNLOCK TERMINAL
              </Button>
            </form>
          </div>
        )}

        {currentView === 'QUICK_PUBLISH' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                <PlusCircle className="text-primary h-6 w-6" />
              </div>
              <h2 className="text-2xl font-black italic text-primary cyan-glow uppercase tracking-tighter">PUBLISH CINEMA</h2>
              <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">INJECT 4K CONTENT</p>
            </div>

            <form onSubmit={handleAddMovie} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Production Title</Label>
                <Input 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="e.g. Deadpool & Wolverine" 
                  className="bg-[#15171e] border-none h-12 rounded-xl"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Resolution</Label>
                  <Select value={quality} onValueChange={setQuality}>
                    <SelectTrigger className="bg-[#15171e] border-none h-12 rounded-xl">
                      <SelectValue placeholder="4K Ultra HD" />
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
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Poster URL</Label>
                  <Input 
                    value={posterUrl} 
                    onChange={(e) => setPosterUrl(e.target.value)} 
                    placeholder="https://..." 
                    className="bg-[#15171e] border-none h-12 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Direct Stream link</Label>
                <Input 
                  value={videoUrl} 
                  onChange={(e) => setVideoUrl(e.target.value)} 
                  placeholder="MP4 / HLS link" 
                  className="bg-[#15171e] border-none h-12 rounded-xl"
                />
              </div>

              <Button type="submit" className="w-full h-14 font-black italic text-xl cyan-box-glow rounded-xl bg-primary text-black hover:bg-primary/90" disabled={isPublishing}>
                {isPublishing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                PUBLISH WORLDWIDE
              </Button>
              
              <div className="flex flex-col gap-2 mt-4">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => setCurrentView('MANAGEMENT')}
                  className="w-full text-primary font-bold text-[10px] uppercase tracking-widest hover:bg-primary/10"
                >
                  Switch to Management Form
                </Button>
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => { setIsLoggedIn(false); setCurrentView('LOGIN'); }}
                  className="w-full text-muted-foreground font-bold text-[10px] uppercase tracking-widest"
                >
                  Log Out
                </Button>
              </div>
            </form>
          </div>
        )}

        {currentView === 'MANAGEMENT' && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentView('QUICK_PUBLISH')}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-primary" />
              </button>
              <div>
                <h2 className="text-2xl font-black italic text-primary cyan-glow uppercase tracking-tighter">Management</h2>
                <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Advanced Cinematic Control</p>
              </div>
            </div>

            <form onSubmit={handleAddMovie} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1 flex items-center justify-between">
                      Movie Title
                      <Button size="icon" variant="ghost" className="h-6 w-6 text-primary hover:text-primary hover:bg-primary/10">
                        <Sparkles className="h-3.5 w-3.5" />
                      </Button>
                    </Label>
                    <Input 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)} 
                      placeholder="Enter cinematic title" 
                      className="bg-[#15171e] border-none h-12 rounded-xl"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Poster Image URL</Label>
                    <Input 
                      value={posterUrl} 
                      onChange={(e) => setPosterUrl(e.target.value)} 
                      placeholder="High-res URL" 
                      className="bg-[#15171e] border-none h-12 rounded-xl"
                      required
                    />
                    <p className="text-[9px] text-muted-foreground/50 italic ml-1">* Preferred aspect ratio 2:3</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Quality</Label>
                      <Select value={quality} onValueChange={setQuality}>
                        <SelectTrigger className="bg-[#15171e] border-none h-12 rounded-xl">
                          <SelectValue placeholder="4K Ultra HD" />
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
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Industry Tag</Label>
                      <Select value={industryTag} onValueChange={setIndustryTag}>
                        <SelectTrigger className="bg-[#15171e] border-none h-12 rounded-xl">
                          <SelectValue placeholder="Hollywood" />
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
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Watch Online URL</Label>
                    <Input 
                      value={watchOnlineUrl} 
                      onChange={(e) => setWatchOnlineUrl(e.target.value)} 
                      placeholder="Stream endpoint" 
                      className="bg-[#15171e] border-none h-12 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Direct Download Link</Label>
                    <Input 
                      value={downloadUrl} 
                      onChange={(e) => setDownloadUrl(e.target.value)} 
                      placeholder="Download repository" 
                      className="bg-[#15171e] border-none h-12 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Release Year</Label>
                      <Input 
                        type="number"
                        value={releaseYear} 
                        onChange={(e) => setReleaseYear(e.target.value)} 
                        className="bg-[#15171e] border-none h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Language</Label>
                      <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger className="bg-[#15171e] border-none h-12 rounded-xl">
                          <SelectValue placeholder="Hindi" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#15171e] border-primary/20">
                          <SelectItem value="Hindi">Hindi</SelectItem>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Dual Audio (Hin-Eng)">Dual Audio (Hin-Eng)</SelectItem>
                          <SelectItem value="Tamil">Tamil</SelectItem>
                          <SelectItem value="Telugu">Telugu</SelectItem>
                          <SelectItem value="Japanese">Japanese</SelectItem>
                          <SelectItem value="Korean">Korean</SelectItem>
                        </SelectContent>
                      </Select>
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

              <Button type="submit" className="w-full h-16 font-black italic text-xl cyan-box-glow rounded-2xl bg-primary text-black hover:bg-primary/90 mt-4" disabled={isPublishing}>
                {isPublishing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Film className="mr-2 h-5 w-5" />}
                INITIALIZE WORLDWIDE RELEASE
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
