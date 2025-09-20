import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

// Mock WebSocket for real-time updates
class MockWebSocket {
  constructor() {
    this.listeners = []
    this.isConnected = false
    setTimeout(() => {
      this.isConnected = true
      this.notifyListeners({ type: 'connected' })
    }, 1000)
  }

  addEventListener(event, callback) {
    this.listeners.push({ event, callback })
  }

  removeEventListener(event, callback) {
    this.listeners = this.listeners.filter(l => l.event !== event || l.callback !== callback)
  }

  send(data) {
    // Simulate server response
    setTimeout(() => {
      this.notifyListeners({
        type: 'update',
        data: JSON.parse(data)
      })
    }, 100)
  }

  notifyListeners(message) {
    this.listeners.forEach(({ event, callback }) => {
      if (event === 'message') {
        callback({ data: JSON.stringify(message) })
      }
    })
  }
}

export const AppProvider = ({ children }) => {
  const [user] = useState({
    userId: uuidv4(),
    email: 'user@example.com',
    name: 'John Doe',
    organizationId: 'org-1',
    role: 'admin'
  })

  const [organization] = useState({
    organizationId: 'org-1',
    name: 'Creative Studio',
    subscriptionPlan: 'pro'
  })

  const [projects, setProjects] = useState([
    {
      projectId: 'proj-1',
      organizationId: 'org-1',
      name: 'Brand Campaign 2024',
      description: 'Marketing materials for Q1 campaign',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20')
    },
    {
      projectId: 'proj-2',
      organizationId: 'org-1',
      name: 'Product Demo Video',
      description: 'Showcase video for new product launch',
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-18')
    }
  ])

  const [mediaAssets, setMediaAssets] = useState([
    {
      assetId: 'asset-1',
      projectId: 'proj-1',
      fileName: 'hero-banner.jpg',
      fileType: 'image/jpeg',
      storageUrl: '/api/files/hero-banner.jpg',
      version: 2,
      tags: ['banner', 'hero', 'campaign'],
      uploadDate: new Date('2024-01-15'),
      thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop'
    },
    {
      assetId: 'asset-2',
      projectId: 'proj-1',
      fileName: 'brand-video.mp4',
      fileType: 'video/mp4',
      storageUrl: '/api/files/brand-video.mp4',
      version: 1,
      tags: ['video', 'brand', 'commercial'],
      uploadDate: new Date('2024-01-16'),
      thumbnail: 'https://images.unsplash.com/photo-1492619392770-e1d8fbc1c14d?w=400&h=300&fit=crop'
    },
    {
      assetId: 'asset-3',
      projectId: 'proj-2',
      fileName: 'product-showcase.mp4',
      fileType: 'video/mp4',
      storageUrl: '/api/files/product-showcase.mp4',
      version: 3,
      tags: ['product', 'demo', 'showcase'],
      uploadDate: new Date('2024-01-12'),
      thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'
    }
  ])

  const [annotations, setAnnotations] = useState([
    {
      annotationId: 'ann-1',
      assetId: 'asset-2',
      userId: user.userId,
      timestamp: 15.5,
      comment: 'Add more dynamic transition here',
      createdAt: new Date('2024-01-17')
    },
    {
      annotationId: 'ann-2',
      assetId: 'asset-2',
      userId: user.userId,
      timestamp: 32.1,
      comment: 'Logo needs to be more prominent',
      createdAt: new Date('2024-01-17')
    }
  ])

  const [socket] = useState(() => new MockWebSocket())
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const handleMessage = (event) => {
      const message = JSON.parse(event.data)
      if (message.type === 'connected') {
        setIsConnected(true)
      } else if (message.type === 'update') {
        // Handle real-time updates here
        console.log('Real-time update:', message.data)
      }
    }

    socket.addEventListener('message', handleMessage)
    return () => socket.removeEventListener('message', handleMessage)
  }, [socket])

  const createProject = (projectData) => {
    const newProject = {
      projectId: uuidv4(),
      organizationId: organization.organizationId,
      ...projectData,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setProjects(prev => [...prev, newProject])
    
    // Broadcast update
    socket.send(JSON.stringify({
      type: 'project_created',
      project: newProject
    }))
    
    return newProject
  }

  const uploadAsset = (projectId, file, tags = []) => {
    const newAsset = {
      assetId: uuidv4(),
      projectId,
      fileName: file.name,
      fileType: file.type,
      storageUrl: URL.createObjectURL(file),
      version: 1,
      tags,
      uploadDate: new Date(),
      thumbnail: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
    }
    
    setMediaAssets(prev => [...prev, newAsset])
    
    // Broadcast update
    socket.send(JSON.stringify({
      type: 'asset_uploaded',
      asset: newAsset
    }))
    
    return newAsset
  }

  const addAnnotation = (assetId, timestamp, comment) => {
    const newAnnotation = {
      annotationId: uuidv4(),
      assetId,
      userId: user.userId,
      timestamp,
      comment,
      createdAt: new Date()
    }
    
    setAnnotations(prev => [...prev, newAnnotation])
    
    // Broadcast update
    socket.send(JSON.stringify({
      type: 'annotation_added',
      annotation: newAnnotation
    }))
    
    return newAnnotation
  }

  const updateAsset = (assetId, updates) => {
    setMediaAssets(prev => prev.map(asset => 
      asset.assetId === assetId 
        ? { ...asset, ...updates, version: asset.version + 1 }
        : asset
    ))
    
    // Broadcast update
    socket.send(JSON.stringify({
      type: 'asset_updated',
      assetId,
      updates
    }))
  }

  const getProjectAssets = (projectId) => {
    return mediaAssets.filter(asset => asset.projectId === projectId)
  }

  const getAssetAnnotations = (assetId) => {
    return annotations.filter(annotation => annotation.assetId === assetId)
  }

  const value = {
    user,
    organization,
    projects,
    mediaAssets,
    annotations,
    isConnected,
    createProject,
    uploadAsset,
    addAnnotation,
    updateAsset,
    getProjectAssets,
    getAssetAnnotations
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}