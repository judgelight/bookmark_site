'use client'

import { useState } from 'react'
import { Bookmark, Compass, User, LogIn, LogOut } from 'lucide-react'
import SearchBar from '@/components/SearchBar'
import Navigation from '@/components/Navigation'
import { cn } from '@/lib/utils'

type TabType = 'navigation' | 'bookmarks'

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('navigation')
  const [isLoggedIn, setIsLoggedIn] = useState(false) // 临时状态，后续会用 Supabase Auth

  const handleSearch = async (query: string, engine: string) => {
    // 如果用户已登录，记录搜索历史
    if (isLoggedIn) {
      console.log('记录搜索历史:', { query, engine })
      // TODO: 调用 API 记录搜索历史
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航栏 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">书签导航</h1>
            </div>

            {/* 标签页切换 */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('navigation')}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors',
                  activeTab === 'navigation'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                <Compass className="w-4 h-4" />
                导航
              </button>
              {isLoggedIn && (
                <button
                  onClick={() => setActiveTab('bookmarks')}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors',
                    activeTab === 'bookmarks'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  )}
                >
                  <Bookmark className="w-4 h-4" />
                  书签
                </button>
              )}
            </div>

            {/* 用户操作 */}
            <div className="flex items-center gap-3">
              {isLoggedIn ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>用户名</span>
                  </div>
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    退出
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  <LogIn className="w-4 h-4" />
                  登录
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 搜索栏 */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* 内容区域 */}
        <div className="space-y-6">
          {activeTab === 'navigation' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">公共导航</h2>
                <p className="text-gray-600">发现优质网站和工具</p>
              </div>
              <Navigation />
            </div>
          )}

          {activeTab === 'bookmarks' && isLoggedIn && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">我的书签</h2>
                <p className="text-gray-600">管理您的个人书签收藏</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <div className="text-4xl mb-4">📚</div>
                <div className="text-lg font-medium text-gray-900 mb-2">书签功能开发中</div>
                <div className="text-gray-600">个人书签管理功能即将上线</div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 text-sm">
            <p>&copy; 2025 书签导航. 让网络导航更简单.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
