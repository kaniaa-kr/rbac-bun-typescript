import { Router } from 'express';
import { listRoles, storeRole, removeRole } from '../controllers/roleController';
import { requireAuth, checkPermission } from '../middleware/rbacMiddleware';
const router = Router();
router.get('/', requireAuth, checkPermission('role:view'), listRoles);
router.post('/', requireAuth, checkPermission('role:view'), storeRole);
router.delete('/:id', requireAuth, checkPermission('role:view'), removeRole);
export default router;