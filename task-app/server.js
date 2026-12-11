const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: Number(process.env.POSTGRES_PORT || 5432),
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});

// Tự tạo bảng khi app khởi động
async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

// Trang chủ hiển thị danh sách task
app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
    const items = result.rows
      .map(
        (t) => `
        <li>
          <span>${t.title}</span>
          <form method="POST" action="/delete/${t.id}" style="display:inline;">
            <button type="submit">Xóa</button>
          </form>
        </li>`
      )
      .join('');

    res.send(`
      <!DOCTYPE html>
      <html lang="vi">
      <head>
        <meta charset="UTF-8" />
        <title>Task Manager</title>
        <style>
          body { font-family: sans-serif; max-width: 500px; margin: 40px auto; }
          input { padding: 8px; width: 75%; }
          button { padding: 8px 12px; cursor: pointer; }
          ul { list-style: none; padding: 0; }
          li { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #ddd; }
        </style>
      </head>
      <body>
        <h2>Task Manager (Node.js + PostgreSQL)</h2>
        <form method="POST" action="/add">
          <input type="text" name="title" placeholder="Nhập công việc..." required />
          <button type="submit">Thêm</button>
        </form>
        <ul>${items}</ul>
      </body>
      </html>
    `);
  } catch (err) {
    res.status(500).send(`Lỗi kết nối DB: ${err.message}`);
  }
});

// Thêm task
app.post('/add', async (req, res) => {
  const { title } = req.body;
  if (title && title.trim()) {
    await pool.query('INSERT INTO tasks (title) VALUES ($1)', [title.trim()]);
  }
  res.redirect('/');
});

// Xóa task
app.post('/delete/:id', async (req, res) => {
  await pool.query('DELETE FROM tasks WHERE id = $1', [req.params.id]);
  res.redirect('/');
});

// Healthcheck endpoint
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', db: err.message });
  }
});

initDB()
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to init DB:', err);
    process.exit(1);
  });

