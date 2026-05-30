"use client"

import React from 'react'
import { useAuth, useFirestore, useUser } from '@/firebase'
import { signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { Loader2, LogOut, PlusCircle, LayoutDashboard } from 'lucide-react'
import Link from 'next/link'
import { errorEmitter } from '@/firebase/error-emitter'
import { FirestorePermissionError } from '@/firebase/errors'

export default function AdminPage() {
  const { user, loading: userLoading } = useUser()
  const auth = useAuth()
  const db = useFirestore()
  const { toast } = useToast()

  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [isLoggingIn, setIsLoggingIn] = React.useState(false)

  const [title, setTitle] = React.useState('')
  const [posterUrl, setPosterUrl] = React.useState('')
  const [videoUrl, setVideoUrl] = React.useState('')
  const [quality, setQuality] = React.useState('4K')
  const [genre, setGenre] = React.useState('ACTION')
  const [isPublishing, setIsPublishing] = React.useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!auth) return
    setIsLoggingIn(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message
      })
    } finally {
      setIsLoggingIn(false)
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
      genre,
      createdAt: serverTimestamp()
    })
    .then(() => {
      toast({
        title: "Success",
        description: "Movie published successfully!"
      })
      setTitle('')
      setPosterUrl('')
      setVideoUrl('')
    })
    .catch(async (err) => {
      const permissionError = new FirestorePermissionError({
        path: 'movies',
        operation: 'create',
        requestResourceData: { title, posterUrl, videoUrl, quality, genre }
      });
      errorEmitter.emit('permission-error', permissionError);
    })
    .finally(() => {
      setIsPublishing(false)
    })
  }

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background">
        <Card className="w-full max-w-md bg-secondary/50 border-white/10 cyan-box-glow">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-black italic text-primary cyan-glow">ADMIN LOGIN</CardTitle>
            <CardDescription>Enter credentials to access movie studio</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="bg-background border-white/10"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="bg-background border-white/10"
                  required
                />
              </div>
              <Button type="submit" className="w-full font-black italic" disabled={isLoggingIn}>
                {isLoggingIn ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                ACCESS DASHBOARD
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <Link href="/">
          <Button variant="ghost" className="text-primary hover:text-primary/80">
            <LayoutDashboard className="mr-2 h-4 w-4" />
            VIEW SITE
          </Button>
        </Link>
        <Button variant="destructive" size="sm" onClick={() => auth && signOut(auth)}>
          <LogOut className="mr-2 h-4 w-4" />
          LOGOUT
        </Button>
      </div>

      <Card className="bg-secondary/50 border-white/10 cyan-box-glow">
        <CardHeader>
          <CardTitle className="text-2xl font-black italic text-primary flex items-center gap-2">
            <PlusCircle className="h-6 w-6" />
            PUBLISH NEW MOVIE
          </CardTitle>
          <CardDescription>Add cinematic content to the dynamic library</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddMovie} className="space-y-6">
            <div className="space-y-2">
              <Label>Movie Title</Label>
              <Input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Deadpool & Wolverine" 
                className="bg-background border-white/10"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Quality</Label>
                <Select value={quality} onValueChange={setQuality}>
                  <SelectTrigger className="bg-background border-white/10">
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
                <Label>Genre</Label>
                <Select value={genre} onValueChange={setGenre}>
                  <SelectTrigger className="bg-background border-white/10">
                    <SelectValue placeholder="Genre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTION">Action</SelectItem>
                    <SelectItem value="HORROR">Horror</SelectItem>
                    <SelectItem value="ANIME">Anime</SelectItem>
                    <SelectItem value="SCI-FI">Sci-Fi</SelectItem>
                    <SelectItem value="DRAMA">Drama</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Poster Image URL</Label>
              <Input 
                value={posterUrl} 
                onChange={(e) => setPosterUrl(e.target.value)} 
                placeholder="https://images.unsplash.com/..." 
                className="bg-background border-white/10"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Video Stream URL</Label>
              <Input 
                value={videoUrl} 
                onChange={(e) => setVideoUrl(e.target.value)} 
                placeholder="Direct MP4 or Stream link" 
                className="bg-background border-white/10"
              />
            </div>

            <Button type="submit" className="w-full h-12 font-black italic text-lg cyan-box-glow" disabled={isPublishing}>
              {isPublishing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              PUBLISH CINEMA
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
