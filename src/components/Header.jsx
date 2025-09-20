import React from 'react'
import { Search, Bell, Settings, Wifi, WifiOff } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from './ui/Button'
import UserProfileBadge from './UserProfileBadge'

const Header = ({ currentView, onViewChange }) => {
  const { isConnected } = useApp()

  return (
    <header className="bg-surface border-b border-text-secondary/20 px-6 py-4">
      <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <h1 className="text-xl font-semibold text-text-primary">SyncMaster</h1>
          </div>
          
          <div className="flex items-center space-x-2 text-sm">
            {isConnected ? (
              <>
                <Wifi className="w-4 h-4 text-green-400" />
                <span className="text-green-400">Connected</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-red-400" />
                <span className="text-red-400">Connecting...</span>
              </>
            )}
          </div>
        </div>

        <div className="flex-1 max-w-md mx-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search projects, assets..."
              className="w-full pl-10 pr-4 py-2 bg-bg border border-text-secondary/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            <Bell className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
          <UserProfileBadge />
        </div>
      </div>
    </header>
  )
}

export default Header