import { Router, Request, Response } from 'express';
import { BankBranchModel } from '../../models';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  const branches = await BankBranchModel.collection().get();

  res.status(200).json({
    status: 'success',
    data: branches.docs.map((branch) => branch.data()),
  });
});

router.get('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const branchData = await BankBranchModel.ref(id).get();
  if (!branchData.exists) throw new Error('Branch not found!');

  res.status(200).json({
    status: 'success',
    data: branchData.data(),
  });
});

export default router;
