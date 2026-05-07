import { Router } from 'express';
import { listUsers, storeUser, removeUser } from '../controllers/userController';
import { requireAuth, checkPermission } from '../middleware/rbacMiddleware';
const router = Router();
router.get('/', requireAuth, checkPermission('user:view'), listUsers);
router.post('/', requireAuth, checkPermission('user:create'), storeUser);
router.delete('/:id', requireAuth, checkPermission('user:delete'), removeUser);
export default router;