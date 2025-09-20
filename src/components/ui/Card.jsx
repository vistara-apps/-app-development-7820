import React from 'react'

const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-surface rounded-lg shadow-card border border-text-secondary/10 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card