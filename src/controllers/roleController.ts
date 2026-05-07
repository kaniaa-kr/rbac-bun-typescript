import { Request, Response } from 'express';
import { getAllRoles, createRole, deleteRole } from '../models/roleModel';
import { AuthRequest } from '../middleware/rbacMiddleware';

export const listRoles = async (req: AuthRequest, res: Response) => {
  const roles = await getAllRoles();
  res.render('roles/list', {
    title: 'Role Management',
    roles,
    user: req.user,
  });
};

export const storeRole = async (req: Request, res: Response) => {
  try {
    await createRole(req.body.name);
    req.flash('success', `Role "${req.body.name}" created successfully!`);
  } catch (err) {
    req.flash('error', 'Failed to create role. Name may already exist.');
  }
  res.redirect('/roles');
};

export const removeRole = async (req: Request, res: Response) => {
  try {
    await deleteRole(parseInt(req.params.id));
    req.flash('success', 'Role deleted successfully!');
  } catch (err) {
    req.flash('error', 'Failed to delete role.');
  }
  res.redirect('/roles');
};