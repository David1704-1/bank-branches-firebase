import request from 'supertest';
import createApp from '../../../app';
import { BankBranchModel } from '../../../models';
import { mockBranch, mockBranches } from '../../../__tests__/fixtures/branches';
import { createMockFirestoreDoc, createMockFirestoreDocs, createMockFirestoreQuery } from '../../../__tests__/helpers';

jest.mock('../../../models', () => ({
  BankBranchModel: {
    collection: jest.fn(),
    ref: jest.fn(),
  },
}));

jest.mock('../../../config/firebase', () => ({
  getFirestore: jest.fn(),
}));

describe('Branches API Endpoints', () => {
  const app = createApp();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /branches', () => {
    describe('without pagination or search', () => {
      it('should return list of branches with default limit', async () => {
        const mockDocs = createMockFirestoreDocs(mockBranches);
        const mockQuery = createMockFirestoreQuery(mockDocs);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);

        const response = await request(app).get('/branches');

        expect(response.status).toBe(200);
        expect(response.body.status).toBe('success');
        expect(response.body.nextCursor).toBe('12345678901234567891');
        expect(response.body.data).toHaveLength(2);
        expect(response.body.data[0].name).toBe('Main Street Branch');
        expect(response.body.data[1].name).toBe('Downtown Branch');
        expect(mockQuery.limit).toHaveBeenCalledWith(100);
        expect(mockQuery.select).toHaveBeenCalledWith('name');
      });

      it('should return empty array when no branches exist', async () => {
        const mockQuery = createMockFirestoreQuery([]);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);

        const response = await request(app).get('/branches');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
          status: 'success',
          nextCursor: null,
          data: [],
        });
      });
    });

    describe('with limit parameter', () => {
      it('should respect custom limit parameter', async () => {
        const mockDocs = createMockFirestoreDocs([mockBranches[0]]);
        const mockQuery = createMockFirestoreQuery(mockDocs);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);

        const response = await request(app).get('/branches?limit=10');

        expect(response.status).toBe(200);
        expect(mockQuery.limit).toHaveBeenCalledWith(10);
      });

      it('should reject limit exceeding max allowed (101)', async () => {
        const response = await request(app).get('/branches?limit=101');

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
          error: 'VALIDATION_ERROR',
          message: 'Too big: expected number to be <=100',
        });
      });

      it('should reject negative limit', async () => {
        const response = await request(app).get('/branches?limit=-5');

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('VALIDATION_ERROR');
      });
    });

    describe('with cursor-based pagination', () => {
      it('should paginate using cursor', async () => {
        const cursor = '12345678901234567890';
        const mockCursorDoc = createMockFirestoreDoc(mockBranches[0], true);
        const mockDocs = createMockFirestoreDocs([mockBranches[1]]);
        const mockQuery = createMockFirestoreQuery(mockDocs);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);
        (BankBranchModel.ref as jest.Mock).mockReturnValue({
          get: jest.fn().mockResolvedValue(mockCursorDoc),
        });

        const response = await request(app).get(`/branches?cursor=${cursor}`);

        expect(response.status).toBe(200);
        expect(BankBranchModel.ref).toHaveBeenCalledWith(cursor);
        expect(mockQuery.orderBy).toHaveBeenCalledWith('createdAt');
        expect(mockQuery.startAfter).toHaveBeenCalledWith(mockCursorDoc);
        expect(response.body.data).toHaveLength(1);
      });

      it('should handle non-existent cursor gracefully', async () => {
        const cursor = '12345678901234567890';
        const mockCursorDoc = createMockFirestoreDoc(mockBranches[0], false);
        const mockDocs = createMockFirestoreDocs(mockBranches);
        const mockQuery = createMockFirestoreQuery(mockDocs);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);
        (BankBranchModel.ref as jest.Mock).mockReturnValue({
          get: jest.fn().mockResolvedValue(mockCursorDoc),
        });

        const response = await request(app).get(`/branches?cursor=${cursor}`);

        expect(response.status).toBe(200);
        expect(mockQuery.startAfter).not.toHaveBeenCalled();
      });

      it('should reject invalid cursor length', async () => {
        const response = await request(app).get('/branches?cursor=invalid');

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
          error: 'VALIDATION_ERROR',
          message: 'Too small: expected string to have >=20 characters',
        });
      });
    });

    describe('with search functionality', () => {
      it('should search branches by name', async () => {
        const searchTerm = 'Main';
        const mockDocs = createMockFirestoreDocs([mockBranches[0]]);
        const mockQuery = createMockFirestoreQuery(mockDocs);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);

        const response = await request(app).get(`/branches?searchTerm=${searchTerm}`);

        expect(response.status).toBe(200);
        expect(mockQuery.orderBy).toHaveBeenCalledWith('name');
        expect(mockQuery.startAt).toHaveBeenCalledWith(searchTerm);
        expect(mockQuery.endAt).toHaveBeenCalledWith(searchTerm + '\uf8ff');
        expect(response.body.status).toBe('success');
        expect(response.body.data).toHaveLength(1);
        expect(response.body.data[0].name).toBe('Main Street Branch');
      });

      it('should not include nextCursor in search results', async () => {
        const searchTerm = 'Main';
        const mockDocs = createMockFirestoreDocs(mockBranches);
        const mockQuery = createMockFirestoreQuery(mockDocs);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);

        const response = await request(app).get(`/branches?searchTerm=${searchTerm}`);

        expect(response.status).toBe(200);
        expect(response.body).not.toHaveProperty('nextCursor');
      });

      it('should reject searchTerm less than 3 characters', async () => {
        const response = await request(app).get('/branches?searchTerm=ab');

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
          error: 'VALIDATION_ERROR',
          message: 'Too small: expected string to have >=3 characters',
        });
      });

      it('should return empty array when search finds no matches', async () => {
        const searchTerm = 'NonExistent';
        const mockQuery = createMockFirestoreQuery([]);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);

        const response = await request(app).get(`/branches?searchTerm=${searchTerm}`);

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
          status: 'success',
          data: [],
        });
      });
    });

    describe('combined parameters', () => {
      it('should handle limit with cursor', async () => {
        const cursor = '12345678901234567890';
        const mockCursorDoc = createMockFirestoreDoc(mockBranches[0], true);
        const mockDocs = createMockFirestoreDocs([mockBranches[1]]);
        const mockQuery = createMockFirestoreQuery(mockDocs);

        (BankBranchModel.collection as jest.Mock).mockReturnValue(mockQuery);
        (BankBranchModel.ref as jest.Mock).mockReturnValue({
          get: jest.fn().mockResolvedValue(mockCursorDoc),
        });

        const response = await request(app).get(`/branches?cursor=${cursor}&limit=50`);

        expect(response.status).toBe(200);
        expect(mockQuery.limit).toHaveBeenCalledWith(50);
      });
    });
  });

  describe('GET /branches/:id', () => {
    it('should return branch by valid ID', async () => {
      const branchId = '12345678901234567890';

      (BankBranchModel.ref as jest.Mock).mockReturnValue({
        get: jest.fn().mockResolvedValue(createMockFirestoreDoc(mockBranch, true)),
      });

      const response = await request(app).get(`/branches/${branchId}`);

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toMatchObject({
        id: mockBranch.id,
        name: mockBranch.name,
        address: mockBranch.address,
        city: mockBranch.city,
        workingHours: mockBranch.workingHours,
        coordinates: mockBranch.coordinates,
      });
      expect(BankBranchModel.ref).toHaveBeenCalledWith(branchId);
    });

    it('should return 404 when branch does not exist', async () => {
      const branchId = '12345678901234567890';

      (BankBranchModel.ref as jest.Mock).mockReturnValue({
        get: jest.fn().mockResolvedValue(createMockFirestoreDoc(mockBranch, false)),
      });

      const response = await request(app).get(`/branches/${branchId}`);

      expect(response.status).toBe(404);
      expect(response.body).toEqual({
        status: 'error',
        data: null,
        message: 'Branch not found!',
      });
    });

    it.each([
      ['invalid', 'Too small: expected string to have >=20 characters'],
      ['123456789012345678901', 'Too big: expected string to have <=20 characters'],
    ])('should reject invalid ID "%s"', async (id, expectedMessage) => {
      const response = await request(app).get(`/branches/${id}`);

      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'VALIDATION_ERROR',
        message: expectedMessage,
      });
      expect(BankBranchModel.ref).not.toHaveBeenCalled();
    });

    it('should accept alphanumeric IDs of correct length', async () => {
      const branchId = 'ABC123def456GHI789jk';

      (BankBranchModel.ref as jest.Mock).mockReturnValue({
        get: jest.fn().mockResolvedValue(createMockFirestoreDoc(mockBranch, true)),
      });

      const response = await request(app).get(`/branches/${branchId}`);

      expect(response.status).toBe(200);
      expect(BankBranchModel.ref).toHaveBeenCalledWith(branchId);
    });

    it('should return complete branch data structure', async () => {
      const branchId = '12345678901234567890';

      (BankBranchModel.ref as jest.Mock).mockReturnValue({
        get: jest.fn().mockResolvedValue(createMockFirestoreDoc(mockBranch, true)),
      });

      const response = await request(app).get(`/branches/${branchId}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data).toHaveProperty('name');
      expect(response.body.data).toHaveProperty('address');
      expect(response.body.data).toHaveProperty('city');
      expect(response.body.data).toHaveProperty('workingHours');
      expect(response.body.data).toHaveProperty('coordinates');
      expect(response.body.data.coordinates).toHaveProperty('lat');
      expect(response.body.data.coordinates).toHaveProperty('lon');
    });
  });
});
