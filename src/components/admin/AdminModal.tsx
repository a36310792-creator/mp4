"use client"

import React from 'react'
import { X, ShieldCheck, PlusCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useFirestore } from '@/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { useToast } from '@/hooks/use-toast'
import { errorEmitter } from '@/firebase/error-emitter'
import { FirestorePermissionError } from '@/firebase/errors'

interface AdminModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AdminModal({ isOpen, onClose }: AdminModalProps) {
  const db = useFirestore()
  const { toast } = useToast()
  
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)
  
  const [title, setTitle] = React.useState('')
  const [posterUrl, setPosterUrl] = React.useState('')
  const [videoUrl, setVideoUrl] = React.useState('')
  const [quality, setQuality] = React.useState('4K')
  const [isPublishing, setIsPublishing] = React.useState(false)

  if (!isOpen) return null

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Hardcoded credentials: dhirajdhakad405@gmail.com / 923688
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
    if (!db) return
    setIsPublishing(true)
    
    const movieData = {
      title,
      posterUrl,
      videoUrl,
      quality,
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg glass rounded-[2.5rem] border-primary/20 cyan-box-glow p-8 overflow-hidden">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-white"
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
                  className="bg-background/50 border-white/5 h-12 rounded-2xl"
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
                  className="bg-background/50 border-white/5 h-12 rounded-2xl"
                  placeholder="••••••••"
                  required
                />
              </div>
              <Button type="submit" className="w-full h-14 font-black italic text-lg cyan-box-glow rounded-2xl">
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
              <h2 className="text-2xl font-black italic text-primary cyan-glow uppercase tracking-tighter">Publish Cinema</h2>
              <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Inject 4K Content</p>
            </div>

            <form onSubmit={handleAddMovie} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Production Title</Label>
                <Input 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="e.g. Deadpool & Wolverine" 
                  className="bg-background/50 border-white/5 h-12 rounded-2xl"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Resolution</Label>
                  <Select value={quality} onValueChange={setQuality}>
                    <SelectTrigger className="bg-background/50 border-white/5 h-12 rounded-2xl">
                      <SelectValue placeholder="4K" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4K">4K Ultra HD</SelectItem>
                      <SelectItem value="HD">1080p HD</SelectItem>
                      <SelectItem value="SD">Standard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Poster URL</Label>
                  <Input 
                    value={posterUrl} 
                    onChange={(e) => setPosterUrl(e.target.value)} 
                    placeholder="https://..." 
                    className="bg-background/50 border-white/5 h-12 rounded-2xl"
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
                  className="bg-background/50 border-white/5 h-12 rounded-2xl"
                />
              </div>

              <Button type="submit" className="w-full h-14 font-black italic text-xl cyan-box-glow rounded-2xl" disabled={isPublishing}>
                {isPublishing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                PUBLISH WORLDWIDE
              </Button>
              
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => setIsLoggedIn(false)}
                className="w-full text-muted-foreground font-bold text-[10px] uppercase tracking-widest"
              >
                Log Out
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}