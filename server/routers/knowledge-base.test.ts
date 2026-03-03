import { describe, it, expect, vi } from 'vitest';
import { knowledgeBaseRouter } from './knowledge-base';
import type { TrpcContext } from '../_core/context';

// Mock database and storage
vi.mock('../db', () => ({
  getDb: vi.fn(() => Promise.resolve(null)),
}));

vi.mock('../storage', () => ({
  storagePut: vi.fn(() => Promise.resolve({ url: 'https://example.com/file.pdf' })),
}));

type AuthenticatedUser = NonNullable<TrpcContext['user']>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: 'test-user',
    email: 'test@example.com',
    name: 'Test User',
    loginMethod: 'manus',
    role: 'user',
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: 'https',
      headers: {},
    } as TrpcContext['req'],
    res: {} as TrpcContext['res'],
  };

  return { ctx };
}

describe('knowledgeBaseRouter', () => {
  describe('uploadLocalFile', () => {
    it('should handle upload when database is unavailable', async () => {
      const { ctx } = createAuthContext();
      const caller = knowledgeBaseRouter.createCaller(ctx);

      await expect(
        caller.uploadLocalFile({
          fileName: 'test.pdf',
          fileContent: Buffer.from('test content').toString('base64'),
          mimeType: 'application/pdf',
          category: 'Requirements',
          description: 'Test document',
        })
      ).rejects.toThrow();
    });
  });

  describe('uploadGoogleDriveFile', () => {
    it('should handle Google Drive upload when database is unavailable', async () => {
      const { ctx } = createAuthContext();
      const caller = knowledgeBaseRouter.createCaller(ctx);

      await expect(
        caller.uploadGoogleDriveFile({
          fileId: 'google-file-123',
          fileName: 'test.docx',
          mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          googleDriveLink: 'https://drive.google.com/file/d/123/view',
          category: 'Requirements',
          description: 'Google Drive document',
        })
      ).rejects.toThrow();
    });
  });

  describe('listDocuments', () => {
    it('should handle list when database is unavailable', async () => {
      const { ctx } = createAuthContext();
      const caller = knowledgeBaseRouter.createCaller(ctx);

      await expect(
        caller.listDocuments({
          limit: 10,
          offset: 0,
        })
      ).rejects.toThrow();
    });
  });

  describe('getCategories', () => {
    it('should handle get categories when database is unavailable', async () => {
      const { ctx } = createAuthContext();
      const caller = knowledgeBaseRouter.createCaller(ctx);

      await expect(caller.getCategories()).rejects.toThrow();
    });
  });

  describe('searchDocuments', () => {
    it('should handle search when database is unavailable', async () => {
      const { ctx } = createAuthContext();
      const caller = knowledgeBaseRouter.createCaller(ctx);

      await expect(
        caller.searchDocuments({
          query: 'test',
        })
      ).rejects.toThrow();
    });
  });

  describe('getStorageStats', () => {
    it('should handle storage stats when database is unavailable', async () => {
      const { ctx } = createAuthContext();
      const caller = knowledgeBaseRouter.createCaller(ctx);

      await expect(caller.getStorageStats()).rejects.toThrow();
    });
  });

  describe('deleteDocument', () => {
    it('should handle delete when database is unavailable', async () => {
      const { ctx } = createAuthContext();
      const caller = knowledgeBaseRouter.createCaller(ctx);

      await expect(
        caller.deleteDocument({
          documentId: 1,
        })
      ).rejects.toThrow();
    });
  });

  describe('updateDocument', () => {
    it('should handle update when database is unavailable', async () => {
      const { ctx } = createAuthContext();
      const caller = knowledgeBaseRouter.createCaller(ctx);

      await expect(
        caller.updateDocument({
          documentId: 1,
          category: 'Updated Category',
          description: 'Updated description',
        })
      ).rejects.toThrow();
    });
  });
});
