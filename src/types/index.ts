// 公共导航相关类型
export interface NavCategory {
  id: string
  name: string
  order: number
  created_at: string
  updated_at: string
}

export interface NavSubcategory {
  id: string
  category_id: string
  name: string
  order: number
  created_at: string
  updated_at: string
}

export interface NavSite {
  id: string
  subcategory_id: string
  name: string
  url: string
  icon_url?: string
  description?: string
  order: number
  created_at: string
  updated_at: string
}

// 用户书签相关类型
export interface BookmarkFolder {
  id: string
  user_id: string
  parent_id?: string
  name: string
  order: number
  is_collapsed?: boolean
  created_at: string
  updated_at: string
}

export interface BookmarkItem {
  id: string
  folder_id: string
  user_id: string
  name: string
  url: string
  icon_url?: string
  order: number
  created_at: string
  updated_at: string
}

// 搜索历史类型
export interface SearchHistory {
  id: string
  user_id: string
  query: string
  engine: string
  created_at: string
}

// 搜索引擎类型
export interface SearchEngine {
  name: string
  url: string
  icon: string
}

// 用户类型
export interface User {
  id: string
  email: string
  created_at: string
}

// API 响应类型
export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

// 组件 Props 类型
export interface SiteCardProps {
  site: NavSite
  showDescription?: boolean
}

export interface BookmarkItemProps {
  item: BookmarkItem
  onEdit: (item: BookmarkItem) => void
  onDelete: (id: string) => void
}

export interface FolderTreeProps {
  folders: BookmarkFolder[]
  onFolderSelect: (folderId: string) => void
  selectedFolderId?: string
}
