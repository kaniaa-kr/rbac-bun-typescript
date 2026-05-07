import { Router } from 'express';
import { listPermissions, assignPermission } from '../controllers/permissionController';
import { requireAuth, checkPermission } from '../middleware/rbacMiddleware';
const router = Router();
router.get('/', requireAuth, checkPermission('permission:view'), listPermissions);
router.post('/assign', requireAuth, checkPermission('permission:view'), assignPermission);
export default router;