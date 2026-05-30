"use client"

import React from 'react'
import { Home, Compass, Bookmark, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BottomNavProps {
  onSettingsClick?: () => void;
}

export function BottomNav({ onSettingsClick }: BottomNavProps) {
  const [activeTab, setActiveTab] = React.useState('home')

  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'discover', icon: Compass, label: 'Discover' },
    { id: 'watchlist', icon: Bookmark, label: 'Watchlist' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ]

  const handleTabClick = (tabId: string) => {
    if (tabId === 'settings' && onSettingsClick) {
      onSettingsClick();
    } else {
      setActiveTab(tabId);
    }
  }

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50">
      <div className="glass rounded-full px-4 py-3 flex items-center justify-around cyan-box-glow border-primary/20">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={cn(
              "p-3 rounded-full transition-all duration-300 relative",
              activeTab === tab.id ? "text-primary scale-110" : "text-muted-foreground hover:text-white"
            )}
          >
            <tab.icon className="h-6 w-6" />
            {activeTab === tab.id && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
