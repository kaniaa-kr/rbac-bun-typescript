import { Request, Response } from 'express';
import { getAllUsers, createUser, deleteUser } from '../models/userModel';
import { getAllRoles } from '../models/roleModel';
import { AuthRequest } from '../middleware/rbacMiddleware';

export const listUsers = async (req: AuthRequest, res: Response) => {
  const users = await getAllUsers();
  const roles = await getAllRoles();
  res.render('users/list', {
    title: 'User Management',
    users,
    roles,
    user: req.user,
  });
};

export const storeUser = async (req: AuthRequest, res: Response) => {
  try {
    await createUser(req.body);
    req.flash('success', 'User created successfully!');
  } catch (err) {
    req.flash('error', 'Failed to create user. Username may already exist.');
  }
  res.redirect('/users');
};

export const removeUser = async (req: AuthRequest, res: Response) => {
  const targetId = parseInt(req.params.id);
  const currentUserId = req.user?.id;

  // Prevent self-deletion
  if (targetId === currentUserId) {
    req.flash('error', 'You cannot delete your own account.');
    return res.redirect('/users');
  }

  try {
    await deleteUser(targetId);
    req.flash('success', 'User deleted successfully!');
  } catch (err) {
    req.flash('error', 'Failed to delete user.');
  }
  res.redirect('/users');
};