import bcrypt from 'bcryptjs';
import pool from './config/database';

async function seed() {
  const password = await bcrypt.hash('admin123', 10);
  await pool.query(
    'INSERT IGNORE INTO users (username, password, role_id) VALUES (?, ?, ?)',
    ['admin', password, 1]
  );
  console.log('✅ Admin user seeded — username: admin, password: admin123');
  process.exit(0);
}

seed();