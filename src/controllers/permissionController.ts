import { Request, Response } from 'express';
import { getAllPermissions, assignPermissionToRole } from '../models/permissionModel';
import { getAllRoles } from '../models/roleModel';
import { AuthRequest } from '../middleware/rbacMiddleware';

export const listPermissions = async (req: AuthRequest, res: Response) => {
  const permissions = await getAllPermissions();
  const roles = await getAllRoles();
  res.render('permissions/list', {
    title: 'Permissions',
    permissions,
    roles,
    user: req.user,
  });
};

export const assignPermission = async (req: Request, res: Response) => {
  try {
    const { role_id, permission_id } = req.body;
    await assignPermissionToRole(parseInt(role_id), parseInt(permission_id));
    req.flash('success', 'Permission assigned to role successfully!');
  } catch (err) {
    req.flash('error', 'Failed to assign permission. It may already be assigned.');
  }
  res.redirect('/permissions');
};