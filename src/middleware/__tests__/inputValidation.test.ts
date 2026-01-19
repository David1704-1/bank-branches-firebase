import { Request, Response } from 'express';
import { validateBranchList, validateBranchId } from '../inputValidation';
import {
  createMockRequest,
  createMockResponse,
  createMockNext,
} from '../../__tests__/helpers';

describe('Input Validation Middleware', () => {
  describe('validateBranchList', () => {
    describe('cursor validation', () => {
      it('should pass validation when cursor is 20 characters', () => {
        const { response, statusMock } = createMockResponse();
        const mockNext = createMockNext();
        const req = createMockRequest({
          query: { cursor: '12345678901234567890' },
        });

        validateBranchList(req as Request, response as Response, mockNext);

        expect(mockNext).toHaveBeenCalled();
        expect(statusMock).not.toHaveBeenCalled();
      });

      it.each([
        ['123456789', 'Too small: expected string to have >=20 characters'],
        [
          '123456789012345678901',
          'Too big: expected string to have <=20 characters',
        ],
      ])(
        'should fail validation when cursor is "%s"',
        (cursor, expectedMessage) => {
          const { response, jsonMock, statusMock } = createMockResponse();
          const mockNext = createMockNext();
          const req = createMockRequest({ query: { cursor } });

          validateBranchList(req as Request, response as Response, mockNext);

          expect(mockNext).not.toHaveBeenCalled();
          expect(statusMock).toHaveBeenCalledWith(400);
          expect(jsonMock).toHaveBeenCalledWith({
            error: 'VALIDATION_ERROR',
            message: expectedMessage,
          });
        }
      );

      it('should pass validation when cursor is not provided', () => {
        const { response, statusMock } = createMockResponse();
        const mockNext = createMockNext();
        const req = createMockRequest({ query: {} });

        validateBranchList(req as Request, response as Response, mockNext);

        expect(mockNext).toHaveBeenCalled();
        expect(statusMock).not.toHaveBeenCalled();
      });
    });

    describe('limit validation', () => {
      it.each([['50'], ['1'], ['100']])(
        'should pass validation when limit is %s',
        (limit) => {
          const { response, statusMock } = createMockResponse();
          const mockNext = createMockNext();
          const req = createMockRequest({ query: { limit } });

          validateBranchList(req as Request, response as Response, mockNext);

          expect(mockNext).toHaveBeenCalled();
          expect(statusMock).not.toHaveBeenCalled();
        }
      );

      it.each([
        ['101', 'Too big: expected number to be <=100'],
        ['0', 'Expected positive number'],
        ['-5', 'Expected positive number'],
        ['abc', 'Expected number'],
      ])(
        'should fail validation when limit is "%s"',
        (limit, _expectedMessage) => {
          const { response, statusMock } = createMockResponse();
          const mockNext = createMockNext();
          const req = createMockRequest({ query: { limit } });

          validateBranchList(req as Request, response as Response, mockNext);

          expect(mockNext).not.toHaveBeenCalled();
          expect(statusMock).toHaveBeenCalledWith(400);
        }
      );

      it('should pass validation when limit is not provided', () => {
        const { response, statusMock } = createMockResponse();
        const mockNext = createMockNext();
        const req = createMockRequest({ query: {} });

        validateBranchList(req as Request, response as Response, mockNext);

        expect(mockNext).toHaveBeenCalled();
        expect(statusMock).not.toHaveBeenCalled();
      });
    });

    describe('searchTerm validation', () => {
      it.each([['abc'], ['Branch Name']])(
        'should pass validation when searchTerm is "%s"',
        (searchTerm) => {
          const { response, statusMock } = createMockResponse();
          const mockNext = createMockNext();
          const req = createMockRequest({ query: { searchTerm } });

          validateBranchList(req as Request, response as Response, mockNext);

          expect(mockNext).toHaveBeenCalled();
          expect(statusMock).not.toHaveBeenCalled();
        }
      );

      it.each([['ab'], ['']])(
        'should fail validation when searchTerm is "%s"',
        (searchTerm) => {
          const { response, jsonMock, statusMock } = createMockResponse();
          const mockNext = createMockNext();
          const req = createMockRequest({ query: { searchTerm } });

          validateBranchList(req as Request, response as Response, mockNext);

          expect(mockNext).not.toHaveBeenCalled();
          expect(statusMock).toHaveBeenCalledWith(400);
          expect(jsonMock).toHaveBeenCalledWith({
            error: 'VALIDATION_ERROR',
            message: 'Too small: expected string to have >=3 characters',
          });
        }
      );

      it('should pass validation when searchTerm is not provided', () => {
        const { response, statusMock } = createMockResponse();
        const mockNext = createMockNext();
        const req = createMockRequest({ query: {} });

        validateBranchList(req as Request, response as Response, mockNext);

        expect(mockNext).toHaveBeenCalled();
        expect(statusMock).not.toHaveBeenCalled();
      });
    });

    describe('combined validation', () => {
      it('should pass validation with all valid parameters', () => {
        const { response, statusMock } = createMockResponse();
        const mockNext = createMockNext();
        const req = createMockRequest({
          query: {
            cursor: '12345678901234567890',
            limit: '50',
            searchTerm: 'Branch Name',
          },
        });

        validateBranchList(req as Request, response as Response, mockNext);

        expect(mockNext).toHaveBeenCalled();
        expect(statusMock).not.toHaveBeenCalled();
      });

      it('should fail validation if any parameter is invalid', () => {
        const { response, statusMock } = createMockResponse();
        const mockNext = createMockNext();
        const req = createMockRequest({
          query: {
            cursor: '12345678901234567890',
            limit: '150',
            searchTerm: 'Branch Name',
          },
        });

        validateBranchList(req as Request, response as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(statusMock).toHaveBeenCalledWith(400);
      });
    });
  });

  describe('validateBranchId', () => {
    it('should pass validation when ID is exactly 20 characters', () => {
      const { response, statusMock } = createMockResponse();
      const mockNext = createMockNext();
      const req = createMockRequest({ params: { id: '12345678901234567890' } });

      validateBranchId(req as Request, response as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(statusMock).not.toHaveBeenCalled();
    });

    it.each([
      ['123456789', 'Too small: expected string to have >=20 characters'],
      [
        '123456789012345678901',
        'Too big: expected string to have <=20 characters',
      ],
      ['', 'Too small: expected string to have >=20 characters'],
    ])('should fail validation when ID is "%s"', (id, expectedMessage) => {
      const { response, jsonMock, statusMock } = createMockResponse();
      const mockNext = createMockNext();
      const req = createMockRequest({ params: { id } });

      validateBranchId(req as Request, response as Response, mockNext);

      expect(mockNext).not.toHaveBeenCalled();
      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'VALIDATION_ERROR',
        message: expectedMessage,
      });
    });

    it('should pass validation with alphanumeric ID', () => {
      const { response, statusMock } = createMockResponse();
      const mockNext = createMockNext();
      const req = createMockRequest({ params: { id: 'ABC123def456GHI789jk' } });

      validateBranchId(req as Request, response as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(statusMock).not.toHaveBeenCalled();
    });
  });
});
