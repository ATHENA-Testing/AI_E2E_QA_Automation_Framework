import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { emailService } from "../services/emailService";
import { getDb } from "../db";
import { stakeholders, emailTemplates, notificationSettings } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

/**
 * Email Notifications Module
 * Handles stakeholder management, email templates, and notification settings
 */

export const emailNotificationsRouter = router({
  // Stakeholder Management
  addStakeholder: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
        role: z.string().default("stakeholder"),
        notificationFrequency: z.enum(["immediate", "daily", "weekly", "never"]).default("immediate"),
        preferredFormats: z.string().default("html,pdf"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db.insert(stakeholders).values({
        userId: ctx.user.id,
        name: input.name,
        email: input.email,
        role: input.role,
        notificationFrequency: input.notificationFrequency,
        preferredFormats: input.preferredFormats,
      });

      return { success: true };
    }),

  getStakeholders: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return [];

    return await db
      .select()
      .from(stakeholders)
      .where(eq(stakeholders.userId, ctx.user.id));
  }),

  updateStakeholder: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().optional(),
        email: z.string().email().optional(),
        notificationFrequency: z.enum(["immediate", "daily", "weekly", "never"]).optional(),
        preferredFormats: z.string().optional(),
        isActive: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const updates: any = {};
      if (input.name) updates.name = input.name;
      if (input.email) updates.email = input.email;
      if (input.notificationFrequency) updates.notificationFrequency = input.notificationFrequency;
      if (input.preferredFormats) updates.preferredFormats = input.preferredFormats;
      if (input.isActive !== undefined) updates.isActive = input.isActive;

      await db
        .update(stakeholders)
        .set(updates)
        .where(eq(stakeholders.id, input.id));

      return { success: true };
    }),

  deleteStakeholder: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .delete(stakeholders)
        .where(eq(stakeholders.id, input.id));

      return { success: true };
    }),

  // Email Template Management
  createEmailTemplate: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        subject: z.string().min(1),
        body: z.string().min(1),
        templateType: z.enum(["test_completion", "test_failure", "report_distribution", "custom"]),
        variables: z.string().optional(),
        isDefault: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db.insert(emailTemplates).values({
        userId: ctx.user.id,
        name: input.name,
        subject: input.subject,
        body: input.body,
        templateType: input.templateType,
        variables: input.variables,
        isDefault: input.isDefault || 0,
      });

      return { success: true };
    }),

  getEmailTemplates: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return [];

    return await db
      .select()
      .from(emailTemplates)
      .where(eq(emailTemplates.userId, ctx.user.id));
  }),

  updateEmailTemplate: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().optional(),
        subject: z.string().optional(),
        body: z.string().optional(),
        templateType: z.enum(["test_completion", "test_failure", "report_distribution", "custom"]).optional(),
        variables: z.string().optional(),
        isDefault: z.number().optional(),
        isActive: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const updates: any = {};
      if (input.name) updates.name = input.name;
      if (input.subject) updates.subject = input.subject;
      if (input.body) updates.body = input.body;
      if (input.templateType) updates.templateType = input.templateType;
      if (input.variables) updates.variables = input.variables;
      if (input.isDefault !== undefined) updates.isDefault = input.isDefault;
      if (input.isActive !== undefined) updates.isActive = input.isActive;

      await db
        .update(emailTemplates)
        .set(updates)
        .where(eq(emailTemplates.id, input.id));

      return { success: true };
    }),

  deleteEmailTemplate: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .delete(emailTemplates)
        .where(eq(emailTemplates.id, input.id));

      return { success: true };
    }),

  // Notification Settings
  updateNotificationSettings: protectedProcedure
    .input(
      z.object({
        eventType: z.enum(["test_completion", "test_failure", "test_success", "report_ready", "execution_error"]),
        isEnabled: z.number(),
        templateId: z.number().optional(),
        recipientStakeholderIds: z.string().optional(),
        sendImmediately: z.number().optional(),
        scheduleTime: z.string().optional(),
        includeReportFormats: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Check if setting exists
      const existing = await db
        .select()
        .from(notificationSettings)
        .where(eq(notificationSettings.eventType, input.eventType));

      if (existing.length > 0) {
        await db
          .update(notificationSettings)
          .set(input)
          .where(eq(notificationSettings.eventType, input.eventType));
      } else {
        await db.insert(notificationSettings).values({
          userId: ctx.user.id,
          eventType: input.eventType,
          isEnabled: input.isEnabled,
          templateId: input.templateId,
          recipientStakeholderIds: input.recipientStakeholderIds,
          sendImmediately: input.sendImmediately || 1,
          scheduleTime: input.scheduleTime,
          includeReportFormats: input.includeReportFormats || "html,pdf",
        });
      }

      return { success: true };
    }),

  getNotificationSettings: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return [];

    return await db
      .select()
      .from(notificationSettings)
      .where(eq(notificationSettings.userId, ctx.user.id));
  }),

  // Email Sending
  sendTestEmail: protectedProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      const result = await emailService.sendTestEmail(input.email);
      return result;
    }),

  sendTestCompletionReport: protectedProcedure
    .input(
      z.object({
        recipientEmail: z.string().email(),
        testSuiteName: z.string(),
        totalTests: z.number(),
        passedTests: z.number(),
        failedTests: z.number(),
        duration: z.string(),
        reportUrl: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const result = await emailService.sendTestCompletionReport(input.recipientEmail, {
        testSuiteName: input.testSuiteName,
        totalTests: input.totalTests,
        passedTests: input.passedTests,
        failedTests: input.failedTests,
        duration: input.duration,
        reportUrl: input.reportUrl,
      });
      return result;
    }),

  sendBulkNotification: protectedProcedure
    .input(
      z.object({
        recipients: z.array(z.string().email()),
        subject: z.string(),
        html: z.string(),
        executionId: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const results = await emailService.sendBulkEmail(
        input.recipients,
        input.subject,
        input.html,
        input.executionId
      );
      return { success: true, results };
    }),

  // Notification Logs
  getNotificationLogs: protectedProcedure
    .input(z.object({ executionId: z.number().optional(), limit: z.number().default(50) }))
    .query(async ({ input }) => {
      return await emailService.getNotificationLogs(input.executionId, input.limit);
    }),
});
