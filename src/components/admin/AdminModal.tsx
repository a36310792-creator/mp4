"use client"

import React from 'react'
import { X, ShieldCheck, PlusCircle, Loader2, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
  movies: any[]
  onMovieAdded?: (movie: any) => void
  onSwitchToDashboard: () => void
}

export function AdminModal({ isOpen, onClose, movies, onMovieAdded, onSwitchToDashboard }: AdminModalProps) {
  const db = useFirestore()
  const { toast } = useToast()
  
  // Auth State
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)

  // Form State
  const [title, setTitle] = React.useState('')
  const [posterUrl, setPosterUrl] = React.useState('')
  const [videoUrl, setVideoUrl] = React.useState('')
  const [quality, setQuality] = React.useState('4K Ultra HD')
  const [isPublishing, setIsPublishing] = React.useState(false)

  if (!isOpen) return null

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === 'dhirajdhakad405@gmail.com' && password === '923688') {
      setIsLoggedIn(true)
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

  const handleAddMovie = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsPublishing(true)
    
    const movieData = {
      id: `local-${Date.now()}`,
      title,
      posterUrl,
      videoUrl,
      quality,
      industryTag: 'Hollywood',
      createdAt: new Date().toISOString()
    }

    if (onMovieAdded) onMovieAdded(movieData)
    toast({ title: "Cinema Published", description: `${title} is now available in the library.` })

    // Sync to Firestore in background
    if (db) {
      addDoc(collection(db, "movies"), {
        ...movieData,
        createdAt: serverTimestamp()
      }).catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: 'movies',
          operation: 'create',
          requestResourceData: movieData
        });
        errorEmitter.emit('permission-error', permissionError);
      })
    }
    
    setTitle('')
    setPosterUrl('')
    setVideoUrl('')
    setIsPublishing(false)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg transition-all duration-500 glass border-primary/20 cyan-box-glow p-8 overflow-hidden rounded-[2.5rem]">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-white z-10"
        >
          <X className="h-6 w-6" />
        </button>

        {!isLoggedIn ? (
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
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                <PlusCircle className="text-primary h-6 w-6" />
              </div>
              <h2 className="text-2xl font-black italic text-primary cyan-glow uppercase tracking-tighter">Quick Publish</h2>
              <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Rapid 4K Injection</p>
            </div>

            <form onSubmit={handleAddMovie} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Movie Title</Label>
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
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Quality</Label>
                  <Select value={quality} onValueChange={setQuality}>
                    <SelectTrigger className="bg-[#15171e] border-none h-12 rounded-xl text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#15171e] border-primary/20">
                      <SelectItem value="4K Ultra HD">4K Ultra HD</SelectItem>
                      <SelectItem value="1080p Full HD">1080p Full HD</SelectItem>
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
              <Button type="submit" className="w-full h-14 font-black italic text-lg cyan-box-glow rounded-xl bg-primary text-black hover:bg-primary/90" disabled={isPublishing}>
                {isPublishing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                PUBLISH NOW
              </Button>
            </form>

            <div className="pt-6 border-t border-white/5">
              <Button 
                onClick={onSwitchToDashboard}
                className="w-full h-14 bg-secondary text-primary border border-primary/20 font-black italic uppercase text-xs tracking-widest rounded-xl hover:bg-primary/5 transition-all gap-3"
              >
                <LayoutDashboard className="h-5 w-5" />
                Open Full Management Hub
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
