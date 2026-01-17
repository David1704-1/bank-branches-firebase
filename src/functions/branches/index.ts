import { Router, Request, Response } from 'express';
import { BankBranchModel } from '../../models';
import { config } from '../../config';
import {
  validateBranchId,
  validateBranchList,
} from '../../middleware/inputValidation';

const router = Router();

router.get('/', validateBranchList, async (req: Request, res: Response) => {
  const { cursor = '', limit = config.maxAllowedLimit, searchTerm } = req.query;

  let query = BankBranchModel.collection().limit(Number(limit)).select('name');

  if (searchTerm && typeof searchTerm === 'string') {
    query = query
      .orderBy('name')
      .startAt(searchTerm)
      .endAt(searchTerm + '\uf8ff');

    const branches = await query.get();
    return res.status(200).json({
      status: 'success',
      data: branches.docs.map((branch) => branch.data()),
    });
  }

  if (cursor && typeof cursor === 'string') {
    const cursorDoc = await BankBranchModel.ref(cursor).get();
    if (cursorDoc.exists) {
      query = query.orderBy('createdAt').startAfter(cursorDoc);
    }
  }

  const branches = await query.get();

  const nextCursor =
    branches.docs.length > 0
      ? branches.docs[branches.docs.length - 1].id
      : null;

  return res.status(200).json({
    status: 'success',
    nextCursor,
    data: branches.docs.map((branch) => branch.data()),
  });
});

router.get('/:id', validateBranchId, async (req: Request, res: Response) => {
  const { id } = req.params;
  const branchData = await BankBranchModel.ref(id).get();
  if (!branchData.exists)
    return res
      .status(404)
      .json({ status: 'error', data: null, message: 'Branch not found!' });

  return res.status(200).json({
    status: 'success',
    data: branchData.data(),
  });
});

export default router;
