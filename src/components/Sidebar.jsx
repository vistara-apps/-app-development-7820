import React from 'react'
import { Home, FolderOpen, Upload, Users, Share, Archive } from 'lucide-react'
import Button from './ui/Button'

const Sidebar = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', active: currentView === 'dashboard' },
    { id: 'projects', icon: FolderOpen, label: 'Projects', active: currentView === 'projects' },
    { id: 'upload', icon: Upload, label: 'Upload', active: currentView === 'upload' },
    { id: 'team', icon: Users, label: 'Team', active: currentView === 'team' },
    { id: 'shared', icon: Share, label: 'Shared', active: currentView === 'shared' },
    { id: 'archive', icon: Archive, label: 'Archive', active: currentView === 'archive' },
  ]

  return (
    <aside className="w-64 bg-surface border-r border-text-secondary/20 flex flex-col">
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.id}
            variant={item.active ? 'primary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => onViewChange(item.id)}
          >
            <item.icon className="w-4 h-4 mr-3" />
            {item.label}
          </Button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-text-secondary/20">
        <div className="bg-bg rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-primary mb-2">Storage Usage</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-text-secondary">
              <span>Used</span>
              <span>2.4 GB / 10 GB</span>
            </div>
            <div className="w-full bg-text-secondary/20 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '24%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar