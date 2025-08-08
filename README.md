# 书签导航网站

一个现代化的书签导航网站，提供公共导航和个人书签管理功能。

## 功能特性

### 已实现功能 (M1 里程碑)
- ✅ 公共导航系统
  - 二级分类结构（分类 → 子分类 → 站点）
  - 站点卡片展示（图标 + 名称）
  - 悬浮显示站点描述
  - 点击新标签页打开
- ✅ 搜索引擎集成
  - 支持多个搜索引擎（Google、Bing、DuckDuckGo、百度）
  - 搜索引擎切换
  - 新标签页打开搜索结果
- ✅ 响应式设计
  - 移动端适配
  - 现代化 UI 设计

### 计划功能
- 🔄 用户认证系统 (Supabase Auth)
- 🔄 个人书签管理
  - 文件夹组织（支持二级）
  - 书签增删改查
  - 拖拽排序
- 🔄 搜索历史记录
- 🔄 站点描述自动生成 (LLM)
- 🔄 书签导入/导出

## 技术栈

- **前端**: Next.js 14 + TypeScript + Tailwind CSS
- **状态管理**: Zustand
- **数据获取**: TanStack Query
- **UI 组件**: Lucide React (图标)
- **后端**: Supabase (数据库 + 认证)
- **部署**: Vercel

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── components/            # React 组件
│   ├── Navigation.tsx     # 导航组件
│   ├── SearchBar.tsx      # 搜索栏
│   └── SiteCard.tsx       # 站点卡片
├── lib/                   # 工具库
│   ├── supabase.ts        # Supabase 客户端
│   ├── utils.ts           # 通用工具函数
│   └── search-engines.ts  # 搜索引擎配置
└── types/                 # TypeScript 类型定义
    └── index.ts
```

## 开发指南

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 环境配置
复制 `.env.local` 文件并填入相应的配置：

```bash
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here

# OpenAI API Key (用于生成网站描述)
OPENAI_API_KEY=your_openai_api_key_here
```

### 数据库设置
1. 在 Supabase 中创建新项目
2. 运行 `database/schema.sql` 创建表结构
3. 运行 `database/seed.sql` 插入初始数据

### 启动开发服务器
```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 数据库结构

### 公共导航表
- `nav_categories` - 导航分类
- `nav_subcategories` - 导航子分类  
- `nav_sites` - 导航站点

### 用户数据表
- `bookmark_folders` - 书签文件夹
- `bookmark_items` - 书签条目
- `search_history` - 搜索历史

## 开发里程碑

- [x] **M1**: 基础骨架与公共导航
- [ ] **M2**: 用户认证系统
- [ ] **M3**: 个人书签管理
- [ ] **M4**: 搜索历史功能
- [ ] **M5**: 站点描述生成
- [ ] **M6**: 部署与优化

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

MIT License
