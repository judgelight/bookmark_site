'use client'

import { useState } from 'react'
import { Search, ChevronDown } from 'lucide-react'
import { searchEngines, defaultSearchEngine, getSearchUrl } from '@/lib/search-engines'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  onSearch?: (query: string, engine: string) => void
  className?: string
}

export default function SearchBar({ onSearch, className }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [selectedEngine, setSelectedEngine] = useState(defaultSearchEngine.name)
  const [showEngines, setShowEngines] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    const searchUrl = getSearchUrl(selectedEngine, query)
    window.open(searchUrl, '_blank')
    
    // 调用回调函数记录搜索历史
    onSearch?.(query, selectedEngine)
    
    setQuery('')
  }

  const handleEngineSelect = (engineName: string) => {
    setSelectedEngine(engineName)
    setShowEngines(false)
  }

  const currentEngine = searchEngines.find(e => e.name === selectedEngine) || defaultSearchEngine

  return (
    <div className={cn('w-full max-w-2xl mx-auto', className)}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow">
          {/* 搜索引擎选择器 */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowEngines(!showEngines)}
              className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-l-lg border-r border-gray-200"
            >
              <span className="text-lg">{currentEngine.icon}</span>
              <span className="hidden sm:inline">{currentEngine.name}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {/* 下拉菜单 */}
            {showEngines && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-[120px]">
                {searchEngines.map((engine) => (
                  <button
                    key={engine.name}
                    type="button"
                    onClick={() => handleEngineSelect(engine.name)}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-md last:rounded-b-md"
                  >
                    <span className="text-base">{engine.icon}</span>
                    <span>{engine.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 搜索输入框 */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索任何内容..."
            className="flex-1 px-4 py-3 text-gray-900 placeholder-gray-500 bg-transparent border-none outline-none"
          />

          {/* 搜索按钮 */}
          <button
            type="submit"
            className="px-4 py-3 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* 点击外部关闭下拉菜单 */}
      {showEngines && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowEngines(false)}
        />
      )}
    </div>
  )
}
