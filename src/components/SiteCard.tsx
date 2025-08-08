'use client'

import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { NavSite } from '@/types'
import { getFaviconUrl, cn } from '@/lib/utils'

interface SiteCardProps {
  site: NavSite
  showDescription?: boolean
  className?: string
}

export default function SiteCard({ site, showDescription = true, className }: SiteCardProps) {
  const [showTooltip, setShowTooltip] = useState(false)
  const [imageError, setImageError] = useState(false)

  const handleClick = () => {
    window.open(site.url, '_blank', 'noopener,noreferrer')
  }

  const iconUrl = site.icon_url || getFaviconUrl(site.url)

  return (
    <div
      className={cn(
        'relative group cursor-pointer',
        className
      )}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={handleClick}
    >
      <div className="flex flex-col items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200">
        {/* 网站图标 */}
        <div className="w-12 h-12 mb-3 flex items-center justify-center">
          {!imageError ? (
            <img
              src={iconUrl}
              alt={`${site.name} 图标`}
              className="w-8 h-8 object-contain"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-gray-500 text-sm font-medium">
              {site.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* 网站名称 */}
        <h3 className="text-sm font-medium text-gray-900 text-center line-clamp-2 leading-tight">
          {site.name}
        </h3>

        {/* 外部链接图标 */}
        <ExternalLink className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2" />
      </div>

      {/* 悬浮提示框 */}
      {showTooltip && showDescription && site.description && (
        <div className="absolute z-10 w-64 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-lg -top-2 left-1/2 transform -translate-x-1/2 -translate-y-full">
          <div className="font-medium mb-1">{site.name}</div>
          <div className="text-gray-300 text-xs leading-relaxed">
            {site.description}
          </div>
          <div className="text-gray-400 text-xs mt-2 truncate">
            {site.url}
          </div>
          
          {/* 箭头 */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
        </div>
      )}
    </div>
  )
}
