import React, { useState, useRef } from 'react'
import { X, Play, Pause, Volume2, MessageCircle, Plus, Share, Download } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from './ui/Button'
import AnnotationLayer from './AnnotationLayer'
import { formatDistanceToNow } from 'date-fns'

const MediaViewer = ({ asset, onClose }) => {
  const { getAssetAnnotations, addAnnotation, user } = useApp()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showAnnotations, setShowAnnotations] = useState(true)
  const [newAnnotation, setNewAnnotation] = useState('')
  const videoRef = useRef(null)

  const annotations = getAssetAnnotations(asset.assetId)

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
    }
  }

  const handleSeek = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const handleAddAnnotation = (timestamp) => {
    if (newAnnotation.trim()) {
      addAnnotation(asset.assetId, timestamp, newAnnotation)
      setNewAnnotation('')
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const isVideo = asset.fileType.startsWith('video/')
  const isImage = asset.fileType.startsWith('image/')

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <div className="w-full h-full flex">
        {/* Media Content */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between p-4 bg-black/50">
            <div>
              <h2 className="text-xl font-semibold text-white">{asset.fileName}</h2>
              <p className="text-white/70 text-sm">
                Version {asset.version} • {formatDistanceToNow(new Date(asset.uploadDate), { addSuffix: true })}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Share className="w-4 h-4 text-white" />
              </Button>
              <Button variant="ghost" size="sm">
                <Download className="w-4 h-4 text-white" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4 text-white" />
              </Button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center relative">
            {isVideo ? (
              <div className="relative max-w-full max-h-full">
                <video
                  ref={videoRef}
                  src={asset.storageUrl}
                  className="max-w-full max-h-full"
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onClick={handlePlayPause}
                />
                
                {showAnnotations && (
                  <AnnotationLayer
                    annotations={annotations}
                    currentTime={currentTime}
                    duration={duration}
                    onSeek={handleSeek}
                  />
                )}

                {/* Video Controls */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="sm" onClick={handlePlayPause}>
                      {isPlaying ? (
                        <Pause className="w-5 h-5 text-white" />
                      ) : (
                        <Play className="w-5 h-5 text-white" />
                      )}
                    </Button>

                    <div className="flex-1 flex items-center space-x-2">
                      <span className="text-white text-sm">{formatTime(currentTime)}</span>
                      <div className="flex-1 h-2 bg-white/20 rounded-full relative">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(currentTime / duration) * 100}%` }}
                        />
                        {annotations.map((annotation) => (
                          <div
                            key={annotation.annotationId}
                            className="absolute top-0 w-2 h-2 bg-accent rounded-full transform -translate-x-1 -translate-y-1 cursor-pointer"
                            style={{ left: `${(annotation.timestamp / duration) * 100}%` }}
                            onClick={() => handleSeek(annotation.timestamp)}
                          />
                        ))}
                      </div>
                      <span className="text-white text-sm">{formatTime(duration)}</span>
                    </div>

                    <Button variant="ghost" size="sm">
                      <Volume2 className="w-5 h-5 text-white" />
                    </Button>

                    <Button
                      variant={showAnnotations ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setShowAnnotations(!showAnnotations)}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : isImage ? (
              <img
                src={asset.storageUrl}
                alt={asset.fileName}
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <div className="text-center text-white">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>File preview not available</p>
              </div>
            )}
          </div>
        </div>

        {/* Annotations Sidebar */}
        <div className="w-80 bg-surface flex flex-col">
          <div className="p-4 border-b border-text-secondary/20">
            <h3 className="font-semibold text-text-primary">Annotations</h3>
            <p className="text-text-secondary text-sm">{annotations.length} comments</p>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
            {annotations.map((annotation) => (
              <div key={annotation.annotationId} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-primary text-sm font-medium">
                    {formatTime(annotation.timestamp)}
                  </span>
                  <span className="text-text-secondary text-xs">
                    {formatDistanceToNow(new Date(annotation.createdAt), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-text-primary text-sm">{annotation.comment}</p>
                <p className="text-text-secondary text-xs">by {user.name}</p>
              </div>
            ))}

            {annotations.length === 0 && (
              <div className="text-center text-text-secondary py-8">
                <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No annotations yet</p>
              </div>
            )}
          </div>

          {/* Add Annotation */}
          {isVideo && (
            <div className="p-4 border-t border-text-secondary/20">
              <div className="space-y-3">
                <textarea
                  value={newAnnotation}
                  onChange={(e) => setNewAnnotation(e.target.value)}
                  placeholder="Add a comment at current time..."
                  className="w-full p-3 bg-bg border border-text-secondary/20 rounded-lg text-text-primary placeholder-text-secondary resize-none focus:outline-none focus:border-primary"
                  rows={3}
                />
                <Button
                  className="w-full"
                  onClick={() => handleAddAnnotation(currentTime)}
                  disabled={!newAnnotation.trim()}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add at {formatTime(currentTime)}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MediaViewer