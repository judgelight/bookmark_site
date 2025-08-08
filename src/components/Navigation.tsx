'use client'

import { useState, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'
import { NavCategory, NavSubcategory, NavSite } from '@/types'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import SiteCard from './SiteCard'

interface NavigationProps {
  className?: string
}

export default function Navigation({ className }: NavigationProps) {
  const [categories, setCategories] = useState<NavCategory[]>([])
  const [subcategories, setSubcategories] = useState<NavSubcategory[]>([])
  const [sites, setSites] = useState<NavSite[]>([])
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('')
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')

  // 获取分类数据
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setError('数据库未配置')
      setLoading(false)
      return
    }

    async function fetchCategories() {
      try {
        const { data, error } = await supabase!
          .from('nav_categories')
          .select('*')
          .order('order_index')

        if (error) throw error
        setCategories(data || [])
        
        // 默认选择第一个分类
        if (data && data.length > 0) {
          setSelectedCategoryId(data[0].id)
        }
      } catch (err) {
        console.error('获取分类失败:', err)
        setError('获取分类数据失败')
      }
    }

    fetchCategories()
  }, [])

  // 获取子分类数据
  useEffect(() => {
    if (!selectedCategoryId || !supabase) return

    async function fetchSubcategories() {
      try {
        const { data, error } = await supabase!
          .from('nav_subcategories')
          .select('*')
          .eq('category_id', selectedCategoryId)
          .order('order_index')

        if (error) throw error
        setSubcategories(data || [])
        
        // 默认选择第一个子分类
        if (data && data.length > 0) {
          setSelectedSubcategoryId(data[0].id)
        } else {
          setSelectedSubcategoryId('')
        }
      } catch (err) {
        console.error('获取子分类失败:', err)
        setError('获取子分类数据失败')
      }
    }

    fetchSubcategories()
  }, [selectedCategoryId])

  // 获取站点数据
  useEffect(() => {
    if (!selectedSubcategoryId || !supabase) {
      setSites([])
      setLoading(false)
      return
    }

    async function fetchSites() {
      try {
        setLoading(true)
        const { data, error } = await supabase!
          .from('nav_sites')
          .select('*')
          .eq('subcategory_id', selectedSubcategoryId)
          .order('order_index')

        if (error) throw error
        setSites(data || [])
      } catch (err) {
        console.error('获取站点失败:', err)
        setError('获取站点数据失败')
      } finally {
        setLoading(false)
      }
    }

    fetchSites()
  }, [selectedSubcategoryId])

  const selectedCategory = categories.find(c => c.id === selectedCategoryId)
  const selectedSubcategory = subcategories.find(s => s.id === selectedSubcategoryId)

  if (error) {
    return (
      <div className={cn('p-8 text-center', className)}>
        <div className="text-red-600 mb-4">⚠️ {error}</div>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          重新加载
        </button>
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col lg:flex-row gap-6', className)}>
      {/* 左侧分类导航 */}
      <div className="lg:w-64 flex-shrink-0">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {/* 分类列表 */}
          <div className="border-b border-gray-200">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategoryId(category.id)}
                className={cn(
                  'w-full px-4 py-3 text-left text-sm font-medium transition-colors',
                  selectedCategoryId === category.id
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* 子分类列表 */}
          {subcategories.length > 0 && (
            <div>
              {subcategories.map((subcategory) => (
                <button
                  key={subcategory.id}
                  onClick={() => setSelectedSubcategoryId(subcategory.id)}
                  className={cn(
                    'w-full px-6 py-2 text-left text-sm transition-colors flex items-center gap-2',
                    selectedSubcategoryId === subcategory.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  )}
                >
                  <ChevronRight className="w-3 h-3" />
                  {subcategory.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 右侧内容区域 */}
      <div className="flex-1">
        {/* 面包屑导航 */}
        {selectedCategory && (
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium text-gray-900">{selectedCategory.name}</span>
              {selectedSubcategory && (
                <>
                  <ChevronRight className="w-4 h-4" />
                  <span className="font-medium text-gray-900">{selectedSubcategory.name}</span>
                </>
              )}
            </div>
          </div>
        )}

        {/* 站点网格 */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : sites.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {sites.map((site) => (
              <SiteCard key={site.id} site={site} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-4">📂</div>
            <div className="text-lg font-medium mb-2">暂无站点</div>
            <div className="text-sm">该分类下还没有添加任何站点</div>
          </div>
        )}
      </div>
    </div>
  )
}
