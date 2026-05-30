"use client"

import React from 'react'
import { X, ShieldCheck, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'

interface AdminModalProps {
  isOpen: boolean
  onClose: () => void
  movies: any[]
  onMovieAdded?: (movie: any) => void
  onSwitchToDashboard: () => void
}

export function AdminModal({ isOpen, onClose, onSwitchToDashboard }: AdminModalProps) {
  const { toast } = useToast()
  
  // Auth State
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)

  if (!isOpen) return null

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Using the same credentials provided in previous turns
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

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-sm transition-all duration-500 glass border-primary/20 cyan-box-glow p-8 overflow-hidden rounded-[2.5rem]">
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
          <div className="space-y-8 py-4">
            <div className="text-center space-y-2">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 border border-primary/20 cyan-box-glow">
                <ShieldCheck className="text-primary h-8 w-8" />
              </div>
              <h2 className="text-2xl font-black italic text-primary cyan-glow uppercase tracking-tighter">ADMIN ACCESS</h2>
              <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Gateway to Cinematic Control</p>
            </div>

            <Button 
              onClick={onSwitchToDashboard}
              className="w-full h-20 bg-primary text-black font-black italic uppercase text-lg tracking-tighter rounded-2xl shadow-[0_0_30px_rgba(0,229,255,0.3)] hover:shadow-[0_0_50px_rgba(0,229,255,0.5)] transition-all flex flex-col gap-1 items-center justify-center"
            >
              <div className="flex items-center gap-2">
                <LayoutDashboard className="h-6 w-6" />
                OPEN MANAGEMENT HUB
              </div>
              <span className="text-[9px] opacity-60 tracking-widest">Advanced Edit & Publish Tools</span>
            </Button>
            
            <p className="text-center text-[9px] font-medium text-muted-foreground/40 italic uppercase tracking-widest">
              Authorized Personnel Only
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
