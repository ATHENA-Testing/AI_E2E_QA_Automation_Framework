/**
 * Knowledge Base Router
 * Handles file uploads, document management, and embedding generation
 */

import { z } from 'zod';
import { protectedProcedure, publicProcedure, router } from '../_core/trpc';
import { storagePut } from '../storage';
import { getDb } from '../db';
import { knowledgeBaseDocuments } from '../../drizzle/schema';
import { eq } from 'drizzle-orm';

export const knowledgeBaseRouter = router({
  /**
   * Upload file from local device
   */
  uploadLocalFile: protectedProcedure
    .input(
      z.object({
        fileName: z.string().min(1),
        fileContent: z.string(), // Base64 encoded
        mimeType: z.string(),
        category: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error('Database not available');

        // Decode base64 content
        const buffer = Buffer.from(input.fileContent, 'base64');

        // Upload to S3
        const fileKey = `knowledge-base/${ctx.user.id}/${Date.now()}-${input.fileName}`;
        const { url } = await storagePut(fileKey, buffer, input.mimeType);

        // Store metadata in database
        await db.insert(knowledgeBaseDocuments).values({
          userId: ctx.user.id,
          fileName: input.fileName,
          fileUrl: url,
          fileKey,
          mimeType: input.mimeType,
          fileSize: buffer.length,
          source: 'local',
          category: input.category,
          description: input.description,
          status: 'processing',
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        return {
          success: true,
          fileUrl: url,
          message: `File ${input.fileName} uploaded successfully`,
        };
      } catch (error) {
        throw new Error(`Failed to upload file: ${error}`);
      }
    }),

  /**
   * Upload file from Google Drive
   */
  uploadGoogleDriveFile: protectedProcedure
    .input(
      z.object({
        fileId: z.string(),
        fileName: z.string(),
        mimeType: z.string(),
        googleDriveLink: z.string(),
        category: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error('Database not available');

        // Store Google Drive file reference in database
        await db.insert(knowledgeBaseDocuments).values({
          userId: ctx.user.id,
          fileName: input.fileName,
          fileUrl: input.googleDriveLink,
          fileKey: `google-drive:${input.fileId}`,
          mimeType: input.mimeType,
          source: 'google-drive',
          category: input.category,
          description: input.description,
          status: 'processing',
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        return {
          success: true,
          message: `Google Drive file ${input.fileName} linked successfully`,
        };
      } catch (error) {
        throw new Error(`Failed to link Google Drive file: ${error}`);
      }
    }),

  /**
   * List all uploaded documents for user
   */
  listDocuments: protectedProcedure
    .input(
      z.object({
        category: z.string().optional(),
        limit: z.number().default(20),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input, ctx }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error('Database not available');

        const documents = await db
          .select()
          .from(knowledgeBaseDocuments)
          .where(eq(knowledgeBaseDocuments.userId, ctx.user.id))
          .limit(input.limit)
          .offset(input.offset);

        return {
          documents,
          total: documents.length,
        };
      } catch (error) {
        throw new Error(`Failed to list documents: ${error}`);
      }
    }),

  /**
   * Get document details
   */
  getDocument: protectedProcedure
    .input(z.object({ documentId: z.number() }))
    .query(async ({ input, ctx }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error('Database not available');

        const document = await db
          .select()
          .from(knowledgeBaseDocuments)
          .where(eq(knowledgeBaseDocuments.id, input.documentId))
          .limit(1);

        if (!document.length) {
          throw new Error('Document not found');
        }

        if (document[0].userId !== ctx.user.id) {
          throw new Error('Unauthorized access to document');
        }

        return document[0];
      } catch (error) {
        throw new Error(`Failed to get document: ${error}`);
      }
    }),

  /**
   * Delete document
   */
  deleteDocument: protectedProcedure
    .input(z.object({ documentId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error('Database not available');

        const document = await db
          .select()
          .from(knowledgeBaseDocuments)
          .where(eq(knowledgeBaseDocuments.id, input.documentId))
          .limit(1);

        if (!document.length) {
          throw new Error('Document not found');
        }

        if (document[0].userId !== ctx.user.id) {
          throw new Error('Unauthorized access to document');
        }

        await db.delete(knowledgeBaseDocuments).where(eq(knowledgeBaseDocuments.id, input.documentId));

        return {
          success: true,
          message: 'Document deleted successfully',
        };
      } catch (error) {
        throw new Error(`Failed to delete document: ${error}`);
      }
    }),

  /**
   * Update document metadata
   */
  updateDocument: protectedProcedure
    .input(
      z.object({
        documentId: z.number(),
        category: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error('Database not available');

        const document = await db
          .select()
          .from(knowledgeBaseDocuments)
          .where(eq(knowledgeBaseDocuments.id, input.documentId))
          .limit(1);

        if (!document.length) {
          throw new Error('Document not found');
        }

        if (document[0].userId !== ctx.user.id) {
          throw new Error('Unauthorized access to document');
        }

        await db
          .update(knowledgeBaseDocuments)
          .set({
            category: input.category,
            description: input.description,
            updatedAt: new Date(),
          })
          .where(eq(knowledgeBaseDocuments.id, input.documentId));

        return {
          success: true,
          message: 'Document updated successfully',
        };
      } catch (error) {
        throw new Error(`Failed to update document: ${error}`);
      }
    }),

  /**
   * Get document categories
   */
  getCategories: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) throw new Error('Database not available');

      const documents = await db
        .select({ category: knowledgeBaseDocuments.category })
        .from(knowledgeBaseDocuments)
        .where(eq(knowledgeBaseDocuments.userId, ctx.user.id));

      const categorySet = new Set<string>();
      documents.forEach((d) => {
        if (d.category) categorySet.add(d.category);
      });
      const categories = Array.from(categorySet);

      return categories;
    } catch (error) {
      throw new Error(`Failed to get categories: ${error}`);
    }
  }),

  /**
   * Search documents by name or description
   */
  searchDocuments: protectedProcedure
    .input(z.object({ query: z.string().min(1) }))
    .query(async ({ input, ctx }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error('Database not available');

        const documents = await db
          .select()
          .from(knowledgeBaseDocuments)
          .where(eq(knowledgeBaseDocuments.userId, ctx.user.id));

        // Simple client-side search
        const filtered = documents.filter(
          (doc) =>
            doc.fileName.toLowerCase().includes(input.query.toLowerCase()) ||
            doc.description?.toLowerCase().includes(input.query.toLowerCase())
        );

        return filtered;
      } catch (error) {
        throw new Error(`Failed to search documents: ${error}`);
      }
    }),

  /**
   * Get storage statistics
   */
  getStorageStats: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) throw new Error('Database not available');

      const documents = await db
        .select()
        .from(knowledgeBaseDocuments)
        .where(eq(knowledgeBaseDocuments.userId, ctx.user.id));

      const totalSize = documents.reduce((sum, doc) => sum + (doc.fileSize || 0), 0);
      const totalFiles = documents.length;
      const bySource = {
        local: documents.filter((d) => d.source === 'local').length,
        googleDrive: documents.filter((d) => d.source === 'google-drive').length,
      };

      const storageUsedGB = (totalSize / (1024 * 1024 * 1024)).toFixed(2);

      return {
        totalSize,
        totalFiles,
        bySource,
        storageUsed: storageUsedGB,
      };
    } catch (error) {
      throw new Error(`Failed to get storage stats: ${error}`);
    }
  })
});

export default knowledgeBaseRouter;
