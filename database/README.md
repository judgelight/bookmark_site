# 数据库设置指南

## 步骤 1: 创建表结构

1. 登录您的 Supabase 项目控制台
2. 进入 SQL Editor
3. 复制并执行 `schema.sql` 中的所有内容

或者，您可以使用 Supabase CLI：

```bash
# 如果您安装了 Supabase CLI
supabase db reset
```

## 步骤 2: 插入种子数据

在表结构创建完成后，执行 `seed.sql` 中的内容来插入初始数据。

## 步骤 3: 验证数据

执行以下查询来验证数据是否正确插入：

```sql
-- 检查分类数据
SELECT * FROM nav_categories ORDER BY order_index;

-- 检查子分类数据
SELECT * FROM nav_subcategories ORDER BY category_id, order_index;

-- 检查站点数据
SELECT * FROM nav_sites ORDER BY subcategory_id, order_index;
```

## 故障排除

如果遇到权限问题，请确保：
1. RLS (Row Level Security) 策略已正确设置
2. 您的 API 密钥具有足够的权限
3. 环境变量配置正确

## 快速设置脚本

如果您希望通过代码自动设置，可以运行：

```bash
npm run setup-db
