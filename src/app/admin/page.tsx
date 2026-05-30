"use client"

import React from 'react'
import { useFirestore } from '@/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { Loader2, LogOut, PlusCircle, LayoutDashboard, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { errorEmitter } from '@/firebase/error-emitter'
import { FirestorePermissionError } from '@/firebase/errors'

export default function AdminPage() {
  const db = useFirestore()
  const { toast } = useToast()

  const [id, setId] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)

  const [title, setTitle] = React.useState('')
  const [posterUrl, setPosterUrl] = React.useState('')
  const [videoUrl, setVideoUrl] = React.useState('')
  const [quality, setQuality] = React.useState('4K')
  const [isPublishing, setIsPublishing] = React.useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (id === 'admin' && password === '123456') {
      setIsLoggedIn(true)
      toast({
        title: "Access Granted",
        description: "Welcome back, Administrator."
      })
    } else {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Invalid credentials. Please try again."
      })
    }
  }

  const handleAddMovie = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!db) return
    setIsPublishing(true)
    
    addDoc(collection(db, "movies"), {
      title,
      posterUrl,
      videoUrl,
      quality,
      createdAt: serverTimestamp()
    })
    .then(() => {
      toast({
        title: "Cinema Published",
        description: `${title} is now live in the library.`
      })
      setTitle('')
      setPosterUrl('')
      setVideoUrl('')
    })
    .catch(async (err) => {
      const permissionError = new FirestorePermissionError({
        path: 'movies',
        operation: 'create',
        requestResourceData: { title, posterUrl, videoUrl, quality }
      });
      errorEmitter.emit('permission-error', permissionError);
    })
    .finally(() => {
      setIsPublishing(false)
    })
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background">
        <Card className="w-full max-w-md bg-secondary/30 border-primary/20 cyan-box-glow backdrop-blur-xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <ShieldCheck className="text-primary h-6 w-6" />
            </div>
            <CardTitle className="text-2xl font-black italic text-primary cyan-glow uppercase tracking-tighter">Admin Access</CardTitle>
            <CardDescription className="text-muted-foreground/60 uppercase text-[10px] font-bold tracking-widest">Secured Studio Terminal</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Admin ID</Label>
                <Input 
                  value={id} 
                  onChange={(e) => setId(e.target.value)} 
                  className="bg-background/50 border-white/5 h-12"
                  placeholder="Enter ID"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Access Code</Label>
                <Input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="bg-background/50 border-white/5 h-12"
                  placeholder="Enter Password"
                  required
                />
              </div>
              <Button type="submit" className="w-full h-12 font-black italic text-lg cyan-box-glow">
                OPEN DASHBOARD
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto pb-24">
      <div className="flex items-center justify-between mb-10">
        <Link href="/">
          <Button variant="ghost" className="text-primary hover:text-primary/80 uppercase font-black italic">
            <LayoutDashboard className="mr-2 h-4 w-4" />
            View Site
          </Button>
        </Link>
        <Button variant="destructive" size="sm" onClick={() => setIsLoggedIn(false)} className="uppercase font-black italic">
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>

      <Card className="bg-secondary/30 border-primary/10 cyan-box-glow backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-black italic text-primary flex items-center gap-3 tracking-tighter uppercase">
            <PlusCircle className="h-6 w-6" />
            Publish Cinema
          </CardTitle>
          <CardDescription className="uppercase text-[10px] font-bold tracking-widest text-muted-foreground/60">Inject new content into the 4K library</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddMovie} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Production Title</Label>
              <Input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Deadpool & Wolverine (2024)" 
                className="bg-background/50 border-white/5 h-12"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Stream Quality</Label>
                <Select value={quality} onValueChange={setQuality}>
                  <SelectTrigger className="bg-background/50 border-white/5 h-12">
                    <SelectValue placeholder="Quality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4K">4K Ultra HD</SelectItem>
                    <SelectItem value="HD">1080p Full HD</SelectItem>
                    <SelectItem value="SD">Standard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Poster Source URL</Label>
                <Input 
                  value={posterUrl} 
                  onChange={(e) => setPosterUrl(e.target.value)} 
                  placeholder="https://..." 
                  className="bg-background/50 border-white/5 h-12"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Direct Stream URL</Label>
              <Input 
                value={videoUrl} 
                onChange={(e) => setVideoUrl(e.target.value)} 
                placeholder="MP4 or HLS Stream link" 
                className="bg-background/50 border-white/5 h-12"
              />
            </div>

            <Button type="submit" className="w-full h-14 font-black italic text-xl cyan-box-glow" disabled={isPublishing}>
              {isPublishing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
              PUBLISH WORLDWIDE
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}