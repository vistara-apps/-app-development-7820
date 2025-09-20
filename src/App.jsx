import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import ProjectView from './components/ProjectView'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)

  const handleViewChange = (view, project = null) => {
    setCurrentView(view)
    setSelectedProject(project)
  }

  const renderContent = () => {
    switch (currentView) {
      case 'project':
        return <ProjectView project={selectedProject} onBack={() => handleViewChange('dashboard')} />
      default:
        return <Dashboard onProjectSelect={(project) => handleViewChange('project', project)} />
    }
  }

  return (
    <AppProvider>
      <AppShell currentView={currentView} onViewChange={handleViewChange}>
        {renderContent()}
      </AppShell>
    </AppProvider>
  )
}

export default App