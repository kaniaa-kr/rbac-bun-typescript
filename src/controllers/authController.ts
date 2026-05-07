import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { findUserByUsername } from '../models/userModel';

export const showLogin = (req: Request, res: Response) => {
  res.render('auth/login', { title: 'Login', error: null });
};

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = await findUserByUsername(username);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.render('auth/login', { title: 'Login', error: 'Invalid credentials' });
  }
  req.session.user = { id: user.id, username: user.username, role_id: user.role_id };
  req.flash('success', 'User created successfully!');
  res.redirect('/users');
};

export const logout = (req: Request, res: Response) => {
  req.flash('success', 'Logout successfully!');
  req.session.destroy(() => res.redirect('/login'));
};