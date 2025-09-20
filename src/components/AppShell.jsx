import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

const AppShell = ({ children, currentView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Header currentView={currentView} onViewChange={onViewChange} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentView={currentView} onViewChange={onViewChange} />
        <main className="flex-1 overflow-auto custom-scrollbar">
          <div className="p-6 max-w-screen-2xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppShell