
"use client"

import React from 'react'
import { Sparkles, RefreshCw, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { personalizedMovieRecommendations, PersonalizedMovieRecommendationsOutput } from '@/ai/flows/personalized-movie-recommendations'
import { Card, CardContent } from '@/components/ui/card'

export function MovieCuration() {
  const [recommendations, setRecommendations] = React.useState<PersonalizedMovieRecommendationsOutput | null>(null)
  const [isLoading, setIsLoading] = React.useState(false)

  const history = ["Interstellar", "Inception", "Arrival"]

  const getRecommendations = async () => {
    setIsLoading(true)
    try {
      const res = await personalizedMovieRecommendations({
        watchHistory: history,
        moodOrTheme: "mind-bending and visually epic"
      })
      setRecommendations(res)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  React.useEffect(() => {
    getRecommendations()
  }, [])

  return (
    <section className="px-4 mb-10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-black font-headline tracking-tight uppercase italic">Smart Curation</h2>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={getRecommendations} 
          disabled={isLoading}
          className="text-muted-foreground hover:text-primary"
        >
          {isLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
        </Button>
      </div>

      <div className="grid gap-4">
        {recommendations?.recommendations.map((rec, idx) => (
          <Card key={idx} className="bg-secondary/50 border-white/5 hover:border-primary/30 transition-all cyan-box-glow">
            <CardContent className="p-4 flex gap-4 items-center">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Star className="h-5 w-5 text-primary fill-primary" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-bold text-sm text-foreground">{rec.title}</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{rec.reason}</p>
              </div>
            </CardContent>
          </Card>
        ))}
        {isLoading && !recommendations && (
          <div className="flex flex-col items-center justify-center py-10 gap-2">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
            <p className="text-xs text-muted-foreground">AI is curating your perfect lineup...</p>
          </div>
        )}
      </div>
    </section>
  )
}

const Loader2 = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
)
