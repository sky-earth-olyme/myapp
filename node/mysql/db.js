const { Pool } = require('pg');

// 配置数据库连接信息
const pool = new Pool({
  user: 'postgres',       // 数据库用户名（或你创建的专属用户）
  host: 'localhost',      // 数据库地址（本地为localhost）
  database: 'myapp',      // 你的App数据库名
  password: 'sql2458', // 数据库用户密码
  port: 5432,             // PostgreSQL默认端口
});

// 测试连接
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('连接失败:', err);
  } else {
    console.log('连接成功，当前时间:', res.rows[0].now);
  }
  pool.end(); // 关闭连接（实际项目中通常保持连接池）
});
async function getUserList() {
  try {
    const res = await pool.query('SELECT * FROM app_users.app_users'); // 假设已创建app_users表
    return res.rows;
  } catch (err) {
    console.error('查询失败:', err);
    throw err;
  }
}

// 调用示例
getUserList().then(users => console.log('用户列表:', users));