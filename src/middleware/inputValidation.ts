import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { config } from '../config';

const idSchema = z
  .string({ message: 'Invalid length for ID provided!' })
  .length(20);

const limitSchema = z
  .string()
  .transform(Number)
  .pipe(
    z
      .number({
        message: `Value for limit exceeds the allowed maximum of ${config.maxAllowedLimit}`,
      })
      .positive()
      .max(Number(config.maxAllowedLimit))
  );

const searchTermSchema = z
  .string({ message: 'Search term must be at least 3 characters!' })
  .min(3);

export const validateBranchList = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const schema = z.object({
    cursor: idSchema.optional(),
    limit: limitSchema.optional(),
    searchTerm: searchTermSchema.optional(),
  });

  const result = schema.safeParse(req.query);
  if (!result.success) {
    return res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: result.error.issues[0].message,
    });
  }
  return next();
};

export const validateBranchId = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const result = idSchema.safeParse(req.params.id);
  if (!result.success) {
    return res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: result.error.issues[0].message,
    });
  }
  return next();
};
