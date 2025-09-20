import React, { useState } from 'react'
import { ArrowLeft, Upload, Grid, List, Filter, Search, Play, Image, FileText } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from './ui/Button'
import Card from './ui/Card'
import FileUploader from './FileUploader'
import MediaViewer from './MediaViewer'
import { formatDistanceToNow } from 'date-fns'

const ProjectView = ({ project, onBack }) => {
  const { getProjectAssets } = useApp()
  const [viewMode, setViewMode] = useState('grid')
  const [showUploader, setShowUploader] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const assets = getProjectAssets(project.projectId)
  const filteredAssets = assets.filter(asset =>
    asset.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const getFileIcon = (fileType) => {
    if (fileType.startsWith('video/')) return Play
    if (fileType.startsWith('image/')) return Image
    return FileText
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-semibold text-text-primary">{project.name}</h1>
            <p className="text-text-secondary mt-1">{project.description}</p>
          </div>
        </div>
        <Button onClick={() => setShowUploader(true)}>
          <Upload className="w-4 h-4 mr-2" />
          Upload Assets
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-surface rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-bg border border-text-secondary/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary w-64"
            />
          </div>
          <Button variant="ghost" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Assets Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAssets.map((asset) => {
            const IconComponent = getFileIcon(asset.fileType)
            return (
              <Card 
                key={asset.assetId} 
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedAsset(asset)}
              >
                <div className="aspect-video bg-bg relative">
                  {asset.thumbnail ? (
                    <img
                      src={asset.thumbnail}
                      alt={asset.fileName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <IconComponent className="w-12 h-12 text-text-secondary" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-bg/80 backdrop-blur-sm rounded px-2 py-1 text-xs text-text-primary">
                    v{asset.version}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-text-primary truncate">{asset.fileName}</h3>
                  <p className="text-text-secondary text-sm mt-1">
                    {formatDistanceToNow(new Date(asset.uploadDate), { addSuffix: true })}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {asset.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary/20 text-primary text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                    {asset.tags.length > 2 && (
                      <span className="px-2 py-1 bg-text-secondary/20 text-text-secondary text-xs rounded">
                        +{asset.tags.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredAssets.map((asset) => {
            const IconComponent = getFileIcon(asset.fileType)
            return (
              <Card 
                key={asset.assetId} 
                className="p-4 cursor-pointer hover:bg-surface/50 transition-colors"
                onClick={() => setSelectedAsset(asset)}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-bg rounded flex items-center justify-center">
                    {asset.thumbnail ? (
                      <img
                        src={asset.thumbnail}
                        alt={asset.fileName}
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      <IconComponent className="w-6 h-6 text-text-secondary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-text-primary">{asset.fileName}</h3>
                    <p className="text-text-secondary text-sm">
                      {asset.fileType} • v{asset.version} • {formatDistanceToNow(new Date(asset.uploadDate), { addSuffix: true })}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {asset.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary/20 text-primary text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {filteredAssets.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No assets found</h3>
          <p className="text-text-secondary">
            {searchTerm ? 'Try adjusting your search terms' : 'Upload your first asset to get started'}
          </p>
        </div>
      )}

      {showUploader && (
        <FileUploader
          projectId={project.projectId}
          onClose={() => setShowUploader(false)}
        />
      )}

      {selectedAsset && (
        <MediaViewer
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)}
        />
      )}
    </div>
  )
}

export default ProjectView