-- 启用 UUID 扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 公共导航分类表
CREATE TABLE nav_categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 公共导航子分类表
CREATE TABLE nav_subcategories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  category_id UUID NOT NULL REFERENCES nav_categories(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 公共导航站点表
CREATE TABLE nav_sites (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  subcategory_id UUID NOT NULL REFERENCES nav_subcategories(id) ON DELETE CASCADE,
  name VARCHAR(200) NOT NULL,
  url TEXT NOT NULL,
  icon_url TEXT,
  description TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 用户书签文件夹表
CREATE TABLE bookmark_folders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES bookmark_folders(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_collapsed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 用户书签条目表
CREATE TABLE bookmark_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  folder_id UUID NOT NULL REFERENCES bookmark_folders(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(200) NOT NULL,
  url TEXT NOT NULL,
  icon_url TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 搜索历史表
CREATE TABLE search_history (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  query TEXT NOT NULL,
  engine VARCHAR(50) NOT NULL DEFAULT 'google',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_nav_categories_order ON nav_categories(order_index);
CREATE INDEX idx_nav_subcategories_category ON nav_subcategories(category_id, order_index);
CREATE INDEX idx_nav_sites_subcategory ON nav_sites(subcategory_id, order_index);
CREATE INDEX idx_bookmark_folders_user ON bookmark_folders(user_id, parent_id, order_index);
CREATE INDEX idx_bookmark_items_folder ON bookmark_items(folder_id, order_index);
CREATE INDEX idx_bookmark_items_user ON bookmark_items(user_id);
CREATE INDEX idx_search_history_user ON search_history(user_id, created_at DESC);

-- 行级安全策略 (RLS)
ALTER TABLE bookmark_folders ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmark_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_history ENABLE ROW LEVEL SECURITY;

-- 书签文件夹策略
CREATE POLICY "用户只能访问自己的书签文件夹" ON bookmark_folders
  FOR ALL USING (auth.uid() = user_id);

-- 书签条目策略
CREATE POLICY "用户只能访问自己的书签条目" ON bookmark_items
  FOR ALL USING (auth.uid() = user_id);

-- 搜索历史策略
CREATE POLICY "用户只能访问自己的搜索历史" ON search_history
  FOR ALL USING (auth.uid() = user_id);

-- 公共导航表的只读策略
ALTER TABLE nav_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE nav_subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE nav_sites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "公共导航分类对所有人可读" ON nav_categories
  FOR SELECT USING (true);

CREATE POLICY "公共导航子分类对所有人可读" ON nav_subcategories
  FOR SELECT USING (true);

CREATE POLICY "公共导航站点对所有人可读" ON nav_sites
  FOR SELECT USING (true);

-- 更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- 为需要的表添加更新时间触发器
CREATE TRIGGER update_nav_categories_updated_at BEFORE UPDATE ON nav_categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_nav_subcategories_updated_at BEFORE UPDATE ON nav_subcategories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_nav_sites_updated_at BEFORE UPDATE ON nav_sites
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookmark_folders_updated_at BEFORE UPDATE ON bookmark_folders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookmark_items_updated_at BEFORE UPDATE ON bookmark_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
