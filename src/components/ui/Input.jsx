import React from 'react'

const Input = ({
  label,
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseClasses = 'w-full px-3 py-2 bg-bg border border-text-secondary/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors'
  
  const Component = variant === 'textarea' ? 'textarea' : 'input'
  
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <Component
        className={`${baseClasses} ${className}`}
        {...props}
      />
    </div>
  )
}

export default Input