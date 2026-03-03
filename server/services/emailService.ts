import nodemailer from "nodemailer";
import { getDb } from "../db";
import { notificationLogs } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

/**
 * Email Service - Handles sending emails via SMTP or SendGrid
 * Supports multiple email providers and retry logic
 */

export interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  attachments?: Array<{ filename: string; content: string | Buffer }>;
  replyTo?: string;
  cc?: string[];
  bcc?: string[];
}

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
  timestamp: Date;
}

class EmailService {
  private transporter: nodemailer.Transporter | null = null;
  private provider: "smtp" | "sendgrid" = "smtp";
  private maxRetries = 3;
  private retryDelay = 5000; // 5 seconds

  constructor() {
    this.initializeTransporter();
  }

  /**
   * Initialize email transporter based on environment configuration
   */
  private initializeTransporter() {
    const provider = process.env.EMAIL_PROVIDER || "smtp";
    this.provider = provider as "smtp" | "sendgrid";

    if (provider === "sendgrid") {
      // SendGrid configuration
      const sgMail = require("@sendgrid/mail");
      sgMail.setApiKey(process.env.SENDGRID_API_KEY);
      this.transporter = sgMail;
    } else {
      // SMTP configuration
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      });
    }
  }

  /**
   * Send email with retry logic
   */
  async sendEmail(options: EmailOptions, executionId?: number): Promise<SendEmailResult> {
    let lastError: string | undefined;

    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        const result = await this.sendEmailInternal(options);

        if (result.success) {
          // Log successful email
          await this.logNotification({
            executionId,
            recipientEmail: Array.isArray(options.to) ? options.to[0] : options.to,
            subject: options.subject,
            status: "sent",
            messageId: result.messageId,
          });

          return result;
        }

        lastError = result.error;
      } catch (error) {
        lastError = error instanceof Error ? error.message : String(error);
        console.error(`[EmailService] Attempt ${attempt} failed:`, lastError);

        if (attempt < this.maxRetries) {
          // Wait before retrying
          await new Promise((resolve) => setTimeout(resolve, this.retryDelay * attempt));
        }
      }
    }

    // Log failed email
    await this.logNotification({
      executionId,
      recipientEmail: Array.isArray(options.to) ? options.to[0] : options.to,
      subject: options.subject,
      status: "failed",
      errorMessage: lastError,
      retryCount: this.maxRetries,
    });

    return {
      success: false,
      error: lastError || "Failed to send email after multiple retries",
      timestamp: new Date(),
    };
  }

  /**
   * Internal email sending logic
   */
  private async sendEmailInternal(options: EmailOptions): Promise<SendEmailResult> {
    try {
      if (this.provider === "sendgrid") {
        return await this.sendViaSendGrid(options);
      } else {
        return await this.sendViaSMTP(options);
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
        timestamp: new Date(),
      };
    }
  }

  /**
   * Send email via SMTP
   */
  private async sendViaSMTP(options: EmailOptions): Promise<SendEmailResult> {
    if (!this.transporter) {
      throw new Error("SMTP transporter not initialized");
    }

    const info = await this.transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: Array.isArray(options.to) ? options.to.join(",") : options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
      attachments: options.attachments,
      replyTo: options.replyTo,
      cc: options.cc,
      bcc: options.bcc,
    });

    return {
      success: true,
      messageId: info.messageId,
      timestamp: new Date(),
    };
  }

  /**
   * Send email via SendGrid
   */
  private async sendViaSendGrid(options: EmailOptions): Promise<SendEmailResult> {
    const sgMail = require("@sendgrid/mail");

    const msg = {
      to: Array.isArray(options.to) ? options.to : [options.to],
      from: process.env.SENDGRID_FROM || process.env.SMTP_USER,
      subject: options.subject,
      html: options.html,
      text: options.text,
      replyTo: options.replyTo,
      cc: options.cc,
      bcc: options.bcc,
      attachments: options.attachments?.map((att) => ({
        filename: att.filename,
        content: att.content,
        type: "application/octet-stream",
      })),
    };

    const response = await sgMail.send(msg);

    return {
      success: response[0].statusCode === 202,
      messageId: response[0].headers["x-message-id"],
      timestamp: new Date(),
    };
  }

  /**
   * Log notification to database
   */
  private async logNotification(data: {
    executionId?: number;
    recipientEmail: string;
    subject: string;
    status: "sent" | "failed" | "pending" | "bounced";
    messageId?: string;
    errorMessage?: string;
    retryCount?: number;
  }) {
    try {
      const db = await getDb();
      if (!db) return;

      await db.insert(notificationLogs).values({
        executionId: data.executionId,
        recipientEmail: data.recipientEmail,
        subject: data.subject,
        status: data.status,
        reportFormat: "html",
        errorMessage: data.errorMessage,
        retryCount: data.retryCount || 0,
        sentAt: data.status === "sent" ? new Date() : undefined,
      });
    } catch (error) {
      console.error("[EmailService] Failed to log notification:", error);
    }
  }

  /**
   * Send test email
   */
  async sendTestEmail(recipientEmail: string): Promise<SendEmailResult> {
    return this.sendEmail({
      to: recipientEmail,
      subject: "Test Email from AI QA Framework",
      html: `
        <h2>Test Email</h2>
        <p>This is a test email from the AI QA Automation Framework.</p>
        <p>If you received this email, your email configuration is working correctly.</p>
        <p>Sent at: ${new Date().toISOString()}</p>
      `,
      text: "This is a test email from the AI QA Automation Framework.",
    });
  }

  /**
   * Send test completion report email
   */
  async sendTestCompletionReport(
    recipientEmail: string,
    reportData: {
      testSuiteName: string;
      totalTests: number;
      passedTests: number;
      failedTests: number;
      duration: string;
      reportUrl?: string;
    }
  ): Promise<SendEmailResult> {
    const passRate = ((reportData.passedTests / reportData.totalTests) * 100).toFixed(2);

    return this.sendEmail({
      to: recipientEmail,
      subject: `Test Report: ${reportData.testSuiteName}`,
      html: `
        <h2>Test Execution Report</h2>
        <p><strong>Test Suite:</strong> ${reportData.testSuiteName}</p>
        <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">
          <tr style="background-color: #f0f0f0;">
            <th style="border: 1px solid #ddd; padding: 8px;">Metric</th>
            <th style="border: 1px solid #ddd; padding: 8px;">Value</th>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">Total Tests</td>
            <td style="border: 1px solid #ddd; padding: 8px;">${reportData.totalTests}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">Passed</td>
            <td style="border: 1px solid #ddd; padding: 8px; color: green;"><strong>${reportData.passedTests}</strong></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">Failed</td>
            <td style="border: 1px solid #ddd; padding: 8px; color: red;"><strong>${reportData.failedTests}</strong></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">Pass Rate</td>
            <td style="border: 1px solid #ddd; padding: 8px;"><strong>${passRate}%</strong></td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">Duration</td>
            <td style="border: 1px solid #ddd; padding: 8px;">${reportData.duration}</td>
          </tr>
        </table>
        ${reportData.reportUrl ? `<p><a href="${reportData.reportUrl}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">View Full Report</a></p>` : ""}
        <p style="color: #666; font-size: 12px; margin-top: 20px;">This email was sent by the AI QA Automation Framework.</p>
      `,
      text: `Test Report: ${reportData.testSuiteName}\n\nTotal Tests: ${reportData.totalTests}\nPassed: ${reportData.passedTests}\nFailed: ${reportData.failedTests}\nPass Rate: ${passRate}%\nDuration: ${reportData.duration}`,
    });
  }

  /**
   * Send bulk email to multiple recipients
   */
  async sendBulkEmail(
    recipients: string[],
    subject: string,
    html: string,
    executionId?: number
  ): Promise<SendEmailResult[]> {
    return Promise.all(
      recipients.map((recipient) =>
        this.sendEmail(
          {
            to: recipient,
            subject,
            html,
          },
          executionId
        )
      )
    );
  }

  /**
   * Get notification logs
   */
  async getNotificationLogs(
    executionId?: number,
    limit: number = 50
  ): Promise<Array<any>> {
    try {
      const db = await getDb();
      if (!db) return [];

      if (executionId) {
        return await db
          .select()
          .from(notificationLogs)
          .where(eq(notificationLogs.executionId, executionId))
          .limit(limit);
      }

      return await db.select().from(notificationLogs).limit(limit);
    } catch (error) {
      console.error("[EmailService] Failed to get notification logs:", error);
      return [];
    }
  }
}

// Export singleton instance
export const emailService = new EmailService();
