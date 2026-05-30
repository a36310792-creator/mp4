"use client"

import React from 'react'
import { Home, Compass, Bookmark, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BottomNavProps {
  onSettingsClick?: () => void;
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function BottomNav({ onSettingsClick, activeTab, onTabChange }: BottomNavProps) {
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
      onTabChange(tabId);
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
            <tab.icon className={cn("h-6 w-6", activeTab === tab.id && "fill-primary/20")} />
            {activeTab === tab.id && tab.id !== 'settings' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_#00e5ff]" />
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
