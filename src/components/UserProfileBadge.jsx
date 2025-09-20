import React from 'react'
import { useApp } from '../context/AppContext'

const UserProfileBadge = () => {
  const { user } = useApp()

  const initials = user.name
    .split(' ')
    .map(name => name.charAt(0))
    .join('')
    .toUpperCase()

  return (
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
        <span className="text-white font-medium text-sm">{initials}</span>
      </div>
      <div className="hidden md:block">
        <p className="text-text-primary font-medium text-sm">{user.name}</p>
        <p className="text-text-secondary text-xs">{user.role}</p>
      </div>
    </div>
  )
}

export default UserProfileBadge