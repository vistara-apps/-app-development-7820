import React from 'react'
import { MessageCircle } from 'lucide-react'

const AnnotationLayer = ({ annotations, currentTime, duration, onSeek }) => {
  const activeAnnotations = annotations.filter(
    annotation => Math.abs(annotation.timestamp - currentTime) < 2
  )

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Timeline annotations */}
      {annotations.map((annotation) => (
        <div
          key={annotation.annotationId}
          className="absolute bottom-16 pointer-events-auto cursor-pointer"
          style={{ left: `${(annotation.timestamp / duration) * 100}%` }}
          onClick={() => onSeek(annotation.timestamp)}
        >
          <div className="bg-accent p-2 rounded-full shadow-lg transform -translate-x-1/2">
            <MessageCircle className="w-4 h-4 text-white" />
          </div>
        </div>
      ))}

      {/* Active annotation overlay */}
      {activeAnnotations.map((annotation) => (
        <div
          key={annotation.annotationId}
          className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 max-w-xs animate-fade-in"
        >
          <p className="text-white text-sm">{annotation.comment}</p>
          <p className="text-white/70 text-xs mt-1">
            at {Math.floor(annotation.timestamp / 60)}:{(annotation.timestamp % 60).toFixed(0).padStart(2, '0')}
          </p>
        </div>
      ))}
    </div>
  )
}

export default AnnotationLayer