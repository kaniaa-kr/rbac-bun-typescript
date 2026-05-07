import pool from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import bcrypt from 'bcryptjs';

export interface User extends RowDataPacket {
  id: number; username: string; password: string; role_id: number; role_name?: string;
}

export const getAllUsers = async (): Promise<User[]> => {
  const [rows] = await pool.query<User[]>(
    'SELECT u.*, r.name as role_name FROM users u LEFT JOIN roles r ON u.role_id = r.id'
  );
  return rows;
};

export const findUserByUsername = async (username: string): Promise<User | null> => {
  const [rows] = await pool.query<User[]>('SELECT * FROM users WHERE username = ?', [username]);
  return rows[0] || null;
};

export const createUser = async (data: { username: string; password: string; role_id: number }) => {
  const hashed = await bcrypt.hash(data.password, 10);
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO users (username, password, role_id) VALUES (?, ?, ?)',
    [data.username, hashed, data.role_id]
  );
  return result;
};

export const deleteUser = async (id: number) => {
  const [result] = await pool.query<ResultSetHeader>('DELETE FROM users WHERE id = ?', [id]);
  return result;
};