import { Router } from 'express';
import apiRoutes from './api';
import branchesRoutes from './branches';

const router = Router();

router.use('/api', apiRoutes);
router.use('/branches', branchesRoutes);

export default router;
