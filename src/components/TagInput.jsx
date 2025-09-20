import React, { useState } from 'react'
import { X, Plus } from 'lucide-react'
import Button from './ui/Button'

const TagInput = ({ tags, onChange, placeholder = "Add tags..." }) => {
  const [inputValue, setInputValue] = useState('')

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag()
    } else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
      removeTag(tags.length - 1)
    }
  }

  const addTag = () => {
    const newTag = inputValue.trim().toLowerCase()
    if (newTag && !tags.includes(newTag)) {
      onChange([...tags, newTag])
      setInputValue('')
    }
  }

  const removeTag = (index) => {
    onChange(tags.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text-primary">Tags</label>
      <div className="flex flex-wrap gap-2 p-3 bg-bg border border-text-secondary/20 rounded-lg focus-within:border-primary">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center px-2 py-1 bg-primary/20 text-primary text-sm rounded"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(index)}
              className="ml-1 text-primary hover:text-red-400"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        <div className="flex items-center space-x-2 flex-1 min-w-0">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={tags.length === 0 ? placeholder : ""}
            className="flex-1 bg-transparent text-text-primary placeholder-text-secondary outline-none min-w-0"
          />
          {inputValue && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={addTag}
            >
              <Plus className="w-3 h-3" />
            </Button>
          )}
        </div>
      </div>
      <p className="text-xs text-text-secondary">
        Press Enter or comma to add tags
      </p>
    </div>
  )
}

export default TagInput