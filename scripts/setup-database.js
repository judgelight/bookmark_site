const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

// 从环境变量读取配置
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ 请确保在 .env.local 中配置了 SUPABASE_URL 和 SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function setupDatabase() {
  console.log('🚀 开始设置数据库...')

  try {
    // 读取 schema.sql
    const schemaPath = path.join(__dirname, '../database/schema.sql')
    const schemaSQL = fs.readFileSync(schemaPath, 'utf8')
    
    console.log('📋 创建表结构...')
    const { error: schemaError } = await supabase.rpc('exec_sql', { sql: schemaSQL })
    
    if (schemaError) {
      // 如果 exec_sql 函数不存在，尝试直接执行
      console.log('⚠️  尝试使用替代方法创建表结构...')
      
      // 分割 SQL 语句并逐个执行
      const statements = schemaSQL
        .split(';')
        .map(stmt => stmt.trim())
        .filter(stmt => stmt.length > 0)
      
      for (const statement of statements) {
        if (statement.toLowerCase().includes('create') || 
            statement.toLowerCase().includes('alter') ||
            statement.toLowerCase().includes('insert')) {
          try {
            await supabase.rpc('exec', { sql: statement })
          } catch (err) {
            console.log(`⚠️  跳过语句: ${statement.substring(0, 50)}...`)
          }
        }
      }
    }

    // 读取 seed.sql
    const seedPath = path.join(__dirname, '../database/seed.sql')
    const seedSQL = fs.readFileSync(seedPath, 'utf8')
    
    console.log('🌱 插入种子数据...')
    
    // 分割并执行插入语句
    const insertStatements = seedSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && stmt.toLowerCase().includes('insert'))
    
    for (const statement of insertStatements) {
      try {
        await supabase.rpc('exec', { sql: statement })
      } catch (err) {
        console.log(`⚠️  插入数据时出错: ${err.message}`)
      }
    }

    // 验证数据
    console.log('✅ 验证数据...')
    
    const { data: categories, error: catError } = await supabase
      .from('nav_categories')
      .select('*')
      .order('order_index')
    
    if (catError) {
      console.error('❌ 验证分类数据失败:', catError)
    } else {
      console.log(`✅ 成功创建 ${categories.length} 个分类`)
    }

    const { data: sites, error: siteError } = await supabase
      .from('nav_sites')
      .select('*')
    
    if (siteError) {
      console.error('❌ 验证站点数据失败:', siteError)
    } else {
      console.log(`✅ 成功创建 ${sites.length} 个站点`)
    }

    console.log('🎉 数据库设置完成！')
    
  } catch (error) {
    console.error('❌ 数据库设置失败:', error)
    process.exit(1)
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  setupDatabase()
}

module.exports = { setupDatabase }
