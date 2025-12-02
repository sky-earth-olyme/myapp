const express = require('express');
const cors = require('cors');
const { Pool } = require('pg'); // 复用数据库连接池

// 初始化Express
const app = express();
app.use(cors()); // 允许跨域请求
app.use(express.json()); // 解析JSON请求体

// 数据库连接池配置（复用db.js的配置）
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'myapp',
  password: 'sql2458',
  port: 5432,
});

// 定义用户列表接口（供前端调用）
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM app_users.app_users');
    res.json(result.rows); // 返回查询结果给前端
  } catch (err) {
    console.error('接口错误:', err);
    res.status(500).json({ error: '获取用户列表失败' });
  }
});

// 启动服务
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`服务已启动，监听端口 ${PORT}`);
});