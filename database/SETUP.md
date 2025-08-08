# 数据库手动设置指南

由于自动化脚本可能遇到权限问题，请按照以下步骤手动设置数据库：

## 步骤 1: 登录 Supabase 控制台

1. 访问 [https://supabase.com](https://supabase.com)
2. 登录您的账户
3. 选择您的项目

## 步骤 2: 创建表结构

1. 在左侧菜单中点击 "SQL Editor"
2. 点击 "New query"
3. 复制以下 SQL 代码并粘贴到编辑器中：

```sql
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

-- 创建索引
CREATE INDEX idx_nav_categories_order ON nav_categories(order_index);
CREATE INDEX idx_nav_subcategories_category ON nav_subcategories(category_id, order_index);
CREATE INDEX idx_nav_sites_subcategory ON nav_sites(subcategory_id, order_index);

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
```

4. 点击 "Run" 按钮执行

## 步骤 3: 插入种子数据

创建一个新查询，复制以下数据：

```sql
-- 插入公共导航分类数据
INSERT INTO nav_categories (id, name, order_index) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', '开发工具', 1),
  ('550e8400-e29b-41d4-a716-446655440002', '设计资源', 2),
  ('550e8400-e29b-41d4-a716-446655440003', '学习平台', 3),
  ('550e8400-e29b-41d4-a716-446655440004', '效率工具', 4),
  ('550e8400-e29b-41d4-a716-446655440005', '娱乐休闲', 5);

-- 插入公共导航子分类数据
INSERT INTO nav_subcategories (id, category_id, name, order_index) VALUES
  -- 开发工具子分类
  ('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '代码托管', 1),
  ('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', '在线编辑器', 2),
  ('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', 'API 工具', 3),
  
  -- 设计资源子分类
  ('660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', '图标素材', 1),
  ('660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440002', '配色工具', 2),
  ('660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440002', '字体资源', 3),
  
  -- 学习平台子分类
  ('660e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440003', '编程学习', 1),
  ('660e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440003', '技术文档', 2),
  ('660e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440003', '在线课程', 3);

-- 插入公共导航站点数据
INSERT INTO nav_sites (subcategory_id, name, url, description, order_index) VALUES
  -- 代码托管
  ('660e8400-e29b-41d4-a716-446655440001', 'GitHub', 'https://github.com', '全球最大的代码托管平台，支持Git版本控制和协作开发', 1),
  ('660e8400-e29b-41d4-a716-446655440001', 'GitLab', 'https://gitlab.com', '功能完整的DevOps平台，提供代码托管、CI/CD等服务', 2),
  ('660e8400-e29b-41d4-a716-446655440001', 'Bitbucket', 'https://bitbucket.org', 'Atlassian旗下的Git代码托管服务，与Jira深度集成', 3),
  
  -- 在线编辑器
  ('660e8400-e29b-41d4-a716-446655440002', 'CodePen', 'https://codepen.io', '前端代码在线编辑器，支持HTML、CSS、JavaScript实时预览', 1),
  ('660e8400-e29b-41d4-a716-446655440002', 'JSFiddle', 'https://jsfiddle.net', '轻量级在线代码编辑器，快速测试JavaScript代码片段', 2),
  ('660e8400-e29b-41d4-a716-446655440002', 'Replit', 'https://replit.com', '支持多种编程语言的在线IDE，可直接运行和部署项目', 3),
  
  -- API 工具
  ('660e8400-e29b-41d4-a716-446655440003', 'Postman', 'https://www.postman.com', '强大的API开发和测试工具，支持团队协作和自动化测试', 1),
  ('660e8400-e29b-41d4-a716-446655440003', 'Insomnia', 'https://insomnia.rest', '简洁易用的REST API客户端，支持GraphQL和gRPC', 2),
  ('660e8400-e29b-41d4-a716-446655440003', 'Swagger', 'https://swagger.io', 'API文档生成和测试工具，支持OpenAPI规范', 3),
  
  -- 图标素材
  ('660e8400-e29b-41d4-a716-446655440004', 'Lucide', 'https://lucide.dev', '简洁美观的开源图标库，支持多种格式和框架', 1),
  ('660e8400-e29b-41d4-a716-446655440004', 'Heroicons', 'https://heroicons.com', 'Tailwind CSS团队设计的SVG图标集，风格统一', 2),
  ('660e8400-e29b-41d4-a716-446655440004', 'Feather', 'https://feathericons.com', '轻量级的线性图标库，设计简洁现代', 3),
  
  -- 配色工具
  ('660e8400-e29b-41d4-a716-446655440005', 'Coolors', 'https://coolors.co', '强大的配色方案生成器，支持多种配色模式', 1),
  ('660e8400-e29b-41d4-a716-446655440005', 'Adobe Color', 'https://color.adobe.com', 'Adobe官方配色工具，基于色彩理论生成和谐配色', 2),
  ('660e8400-e29b-41d4-a716-446655440005', 'Paletton', 'https://paletton.com', '专业的色彩搭配工具，支持多种色彩模型', 3),
  
  -- 编程学习
  ('660e8400-e29b-41d4-a716-446655440007', 'LeetCode', 'https://leetcode.com', '算法和数据结构练习平台，提供大量编程题目', 1),
  ('660e8400-e29b-41d4-a716-446655440007', 'freeCodeCamp', 'https://www.freecodecamp.org', '免费的编程学习平台，提供完整的课程体系', 2),
  ('660e8400-e29b-41d4-a716-446655440007', 'Codecademy', 'https://www.codecademy.com', '交互式编程学习平台，支持多种编程语言', 3),
  
  -- 技术文档
  ('660e8400-e29b-41d4-a716-446655440008', 'MDN', 'https://developer.mozilla.org', 'Mozilla开发者网络，Web技术权威文档', 1),
  ('660e8400-e29b-41d4-a716-446655440008', 'Stack Overflow', 'https://stackoverflow.com', '程序员问答社区，解决编程问题的首选平台', 2),
  ('660e8400-e29b-41d4-a716-446655440008', 'DevDocs', 'https://devdocs.io', '多种编程语言和框架的文档聚合平台', 3);
```

## 步骤 4: 验证设置

运行以下查询来验证数据是否正确插入：

```sql
-- 检查分类数据
SELECT * FROM nav_categories ORDER BY order_index;

-- 检查子分类数据
SELECT * FROM nav_subcategories ORDER BY category_id, order_index;

-- 检查站点数据
SELECT * FROM nav_sites ORDER BY subcategory_id, order_index;
```

## 完成！

设置完成后，刷新您的网站页面，应该能看到导航数据正常显示。
