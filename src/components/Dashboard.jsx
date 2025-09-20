import React, { useState } from 'react'
import { Plus, Clock, Users, FileText } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from './ui/Card'
import Button from './ui/Button'
import CreateProjectModal from './CreateProjectModal'
import { formatDistanceToNow } from 'date-fns'

const Dashboard = ({ onProjectSelect }) => {
  const { projects, getProjectAssets } = useApp()
  const [showCreateModal, setShowCreateModal] = useState(false)

  const totalAssets = projects.reduce((acc, project) => {
    return acc + getProjectAssets(project.projectId).length
  }, 0)

  const recentProjects = projects
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 6)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">Manage your collaborative media projects</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-primary/20 rounded-lg">
              <FolderOpen className="w-6 h-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm">Total Projects</p>
              <p className="text-2xl font-semibold text-text-primary">{projects.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-accent/20 rounded-lg">
              <FileText className="w-6 h-6 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm">Media Assets</p>
              <p className="text-2xl font-semibold text-text-primary">{totalAssets}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <Users className="w-6 h-6 text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-text-secondary text-sm">Team Members</p>
              <p className="text-2xl font-semibold text-text-primary">5</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Projects */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentProjects.map((project) => {
            const assets = getProjectAssets(project.projectId)
            return (
              <Card 
                key={project.projectId} 
                className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onProjectSelect(project)}
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-text-primary">{project.name}</h3>
                    <p className="text-text-secondary text-sm mt-1">{project.description}</p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-text-secondary">
                    <div className="flex items-center">
                      <FileText className="w-4 h-4 mr-1" />
                      {assets.length} assets
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {formatDistanceToNow(new Date(project.updatedAt), { addSuffix: true })}
                    </div>
                  </div>
                  
                  {assets.length > 0 && (
                    <div className="flex -space-x-2">
                      {assets.slice(0, 3).map((asset, index) => (
                        <div 
                          key={asset.assetId}
                          className="w-8 h-8 bg-surface rounded border-2 border-bg flex items-center justify-center text-xs font-medium"
                          style={{ zIndex: 3 - index }}
                        >
                          {asset.fileName.charAt(0).toUpperCase()}
                        </div>
                      ))}
                      {assets.length > 3 && (
                        <div className="w-8 h-8 bg-text-secondary/20 rounded border-2 border-bg flex items-center justify-center text-xs font-medium">
                          +{assets.length - 3}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {showCreateModal && (
        <CreateProjectModal
          onClose={() => setShowCreateModal(false)}
          onCreate={() => setShowCreateModal(false)}
        />
      )}
    </div>
  )
}

export default Dashboard