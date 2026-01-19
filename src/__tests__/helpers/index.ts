import { BankBranch } from '../../types';
import { Request, Response, NextFunction } from 'express';

export const createMockRequest = (
  overrides: Partial<Request> = {}
): Partial<Request> => {
  return {
    query: {},
    params: {},
    body: {},
    ...overrides,
  };
};

export const createMockResponse = () => {
  const jsonMock = jest.fn();
  const statusMock = jest.fn().mockReturnValue({ json: jsonMock });

  const response: Partial<Response> = {
    status: statusMock,
  };

  return {
    response,
    jsonMock,
    statusMock,
  };
};

export const createMockNext = (): NextFunction => jest.fn();

export const createMockFirestoreDoc = (branch: BankBranch, exists = true) => ({
  id: branch.id,
  exists,
  data: () => branch,
});

export const createMockFirestoreDocs = (branches: BankBranch[]) =>
  branches.map((branch) => ({
    id: branch.id,
    data: () => branch,
  }));

export const createMockFirestoreQuery = (docs: any[] = []) => ({
  get: jest.fn().mockResolvedValue({ docs }),
  limit: jest.fn().mockReturnThis(),
  select: jest.fn().mockReturnThis(),
  orderBy: jest.fn().mockReturnThis(),
  startAt: jest.fn().mockReturnThis(),
  endAt: jest.fn().mockReturnThis(),
  startAfter: jest.fn().mockReturnThis(),
});

export const mockBankBranchModel = () => ({
  collection: jest.fn(),
  ref: jest.fn(),
});
