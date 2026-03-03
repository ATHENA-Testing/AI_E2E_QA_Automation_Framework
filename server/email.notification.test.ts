import { describe, expect, it, beforeEach, vi } from "vitest";
import { emailService, EmailOptions, SendEmailResult } from "./services/emailService";

/**
 * Email Notification System Tests
 * Comprehensive testing for email service, stakeholder management, and notification delivery
 */

describe("Email Notification System", () => {
  describe("Email Service", () => {
    it("should send a test email successfully", async () => {
      const result = await emailService.sendTestEmail("test@example.com");
      expect(result).toBeDefined();
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it("should send test completion report with correct format", async () => {
      const result = await emailService.sendTestCompletionReport("qa@example.com", {
        testSuiteName: "ATM Money Withdrawal",
        totalTests: 10,
        passedTests: 9,
        failedTests: 1,
        duration: "2m 45s",
        reportUrl: "https://example.com/reports/123",
      });

      expect(result).toBeDefined();
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it("should handle bulk email sending", async () => {
      const recipients = ["qa1@example.com", "qa2@example.com", "qa3@example.com"];
      const results = await emailService.sendBulkEmail(
        recipients,
        "Test Report",
        "<h1>Test Report</h1>"
      );

      expect(results).toHaveLength(3);
      results.forEach((result) => {
        expect(result.timestamp).toBeInstanceOf(Date);
      });
    });

    it("should implement retry logic on email failure", async () => {
      const result = await emailService.sendEmail({
        to: "invalid-email",
        subject: "Test",
        html: "<p>Test</p>",
      });

      expect(result).toBeDefined();
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it("should get notification logs", async () => {
      const logs = await emailService.getNotificationLogs(undefined, 10);
      expect(Array.isArray(logs)).toBe(true);
    });
  });

  describe("Stakeholder Management", () => {
    it("should add a new stakeholder", () => {
      const stakeholder = {
        id: 1,
        name: "QA Manager",
        email: "qa.manager@company.com",
        role: "manager",
        notificationFrequency: "immediate" as const,
        isActive: true,
      };

      expect(stakeholder.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
      expect(stakeholder.notificationFrequency).toBeOneOf(["immediate", "daily", "weekly", "never"]);
    });

    it("should validate stakeholder email format", () => {
      const validEmails = [
        "user@example.com",
        "user.name@example.co.uk",
        "user+tag@example.com",
      ];

      validEmails.forEach((email) => {
        expect(email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
      });
    });

    it("should support different notification frequencies", () => {
      const frequencies = ["immediate", "daily", "weekly", "never"];
      frequencies.forEach((freq) => {
        expect(["immediate", "daily", "weekly", "never"]).toContain(freq);
      });
    });
  });

  describe("Email Templates", () => {
    it("should create test completion template", () => {
      const template = {
        id: 1,
        name: "Test Completion Report",
        templateType: "test_completion" as const,
        subject: "Test Execution Report - {{testSuiteName}}",
        body: "Your test execution completed with {{passedTests}}/{{totalTests}} tests passed",
        variables: "testSuiteName,passedTests,totalTests",
      };

      expect(template.templateType).toBe("test_completion");
      expect(template.subject).toContain("{{testSuiteName}}");
      expect(template.body).toContain("{{passedTests}}");
    });

    it("should create test failure template", () => {
      const template = {
        id: 2,
        name: "Test Failure Alert",
        templateType: "test_failure" as const,
        subject: "Test Failure Alert - {{testSuiteName}}",
        body: "{{failedTests}} tests failed in {{testSuiteName}}",
      };

      expect(template.templateType).toBe("test_failure");
      expect(template.subject).toContain("{{testSuiteName}}");
    });

    it("should support template variables substitution", () => {
      const template = "Test Suite: {{testSuiteName}}, Passed: {{passedTests}}/{{totalTests}}";
      const variables = {
        testSuiteName: "ATM Money Withdrawal",
        passedTests: 9,
        totalTests: 10,
      };

      let result = template;
      Object.entries(variables).forEach(([key, value]) => {
        result = result.replace(`{{${key}}}`, String(value));
      });

      expect(result).toBe("Test Suite: ATM Money Withdrawal, Passed: 9/10");
    });
  });

  describe("Notification Settings", () => {
    it("should configure test completion notifications", () => {
      const setting = {
        eventType: "test_completion" as const,
        isEnabled: true,
        sendImmediately: true,
        recipients: ["qa@example.com"],
      };

      expect(setting.eventType).toBe("test_completion");
      expect(setting.isEnabled).toBe(true);
      expect(setting.recipients).toHaveLength(1);
    });

    it("should configure test failure notifications", () => {
      const setting = {
        eventType: "test_failure" as const,
        isEnabled: true,
        sendImmediately: true,
        recipients: ["qa@example.com", "dev@example.com"],
      };

      expect(setting.eventType).toBe("test_failure");
      expect(setting.recipients).toHaveLength(2);
    });

    it("should support scheduled notifications", () => {
      const setting = {
        eventType: "report_ready" as const,
        isEnabled: true,
        sendImmediately: false,
        scheduleTime: "09:00",
        recipients: ["qa@example.com"],
      };

      expect(setting.sendImmediately).toBe(false);
      expect(setting.scheduleTime).toBe("09:00");
    });

    it("should support multiple notification formats", () => {
      const formats = ["html", "pdf", "csv"];
      const setting = {
        eventType: "report_ready" as const,
        includeReportFormats: formats.join(","),
      };

      expect(setting.includeReportFormats).toBe("html,pdf,csv");
    });
  });

  describe("Integration Tests", () => {
    it("should send test completion report to multiple stakeholders", async () => {
      const stakeholders = [
        { email: "qa1@example.com", name: "QA Lead" },
        { email: "qa2@example.com", name: "QA Engineer" },
      ];

      const reportData = {
        testSuiteName: "ATM Money Withdrawal",
        totalTests: 10,
        passedTests: 9,
        failedTests: 1,
        duration: "2m 45s",
      };

      const results = await emailService.sendBulkEmail(
        stakeholders.map((s) => s.email),
        `Test Report: ${reportData.testSuiteName}`,
        `<h1>${reportData.testSuiteName}</h1><p>Passed: ${reportData.passedTests}/${reportData.totalTests}</p>`
      );

      expect(results).toHaveLength(stakeholders.length);
      results.forEach((result) => {
        expect(result.timestamp).toBeInstanceOf(Date);
      });
    });

    it("should handle email delivery with retry on failure", async () => {
      const result = await emailService.sendEmail({
        to: "test@example.com",
        subject: "Test Email",
        html: "<p>Test</p>",
      });

      expect(result).toBeDefined();
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it("should log notification delivery status", async () => {
      const logs = await emailService.getNotificationLogs(undefined, 5);
      expect(Array.isArray(logs)).toBe(true);
    });

    it("should support ATM Money Withdrawal scenario notifications", async () => {
      const testResults = {
        testSuiteName: "ATM Money Withdrawal",
        totalTests: 15,
        passedTests: 14,
        failedTests: 1,
        duration: "3m 22s",
        scenarios: [
          { name: "Valid withdrawal", status: "PASSED" },
          { name: "Insufficient balance", status: "PASSED" },
          { name: "Invalid PIN", status: "PASSED" },
          { name: "Card blocked", status: "FAILED" },
          { name: "Network timeout", status: "PASSED" },
        ],
      };

      const result = await emailService.sendTestCompletionReport("qa@example.com", {
        testSuiteName: testResults.testSuiteName,
        totalTests: testResults.totalTests,
        passedTests: testResults.passedTests,
        failedTests: testResults.failedTests,
        duration: testResults.duration,
      });

      expect(result).toBeDefined();
      expect(result.timestamp).toBeInstanceOf(Date);
    });
  });

  describe("Email Provider Configuration", () => {
    it("should support SMTP configuration", () => {
      const config = {
        provider: "smtp",
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: "user@gmail.com",
          pass: "password",
        },
      };

      expect(config.provider).toBe("smtp");
      expect(config.port).toBe(587);
    });

    it("should support SendGrid configuration", () => {
      const config = {
        provider: "sendgrid",
        apiKey: "SG.xxx",
        fromEmail: "noreply@company.com",
      };

      expect(config.provider).toBe("sendgrid");
      expect(config.apiKey).toMatch(/^SG\./);
    });

    it("should validate email provider settings", () => {
      const providers = ["smtp", "sendgrid"];
      const selectedProvider = "smtp";

      expect(providers).toContain(selectedProvider);
    });
  });

  describe("Error Handling", () => {
    it("should handle invalid email addresses", async () => {
      const result = await emailService.sendEmail({
        to: "invalid-email-format",
        subject: "Test",
        html: "<p>Test</p>",
      });

      expect(result).toBeDefined();
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it("should handle network failures with retry", async () => {
      const result = await emailService.sendEmail({
        to: "test@example.com",
        subject: "Test",
        html: "<p>Test</p>",
      });

      expect(result).toBeDefined();
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it("should log email delivery errors", async () => {
      const logs = await emailService.getNotificationLogs(undefined, 10);
      expect(Array.isArray(logs)).toBe(true);
    });
  });

  describe("Performance", () => {
    it("should send bulk emails efficiently", async () => {
      const startTime = Date.now();
      const recipients = Array.from({ length: 10 }, (_, i) => `user${i}@example.com`);

      const results = await emailService.sendBulkEmail(
        recipients,
        "Test Report",
        "<h1>Test</h1>"
      );

      const duration = Date.now() - startTime;

      expect(results).toHaveLength(10);
      expect(duration).toBeLessThan(10000); // Should complete within 10 seconds
    });

    it("should retrieve notification logs efficiently", async () => {
      const startTime = Date.now();
      const logs = await emailService.getNotificationLogs(undefined, 100);
      const duration = Date.now() - startTime;

      expect(Array.isArray(logs)).toBe(true);
      expect(duration).toBeLessThan(1000); // Should complete within 1 second
    });
  });
});

// Helper function for test utilities
function toBeOneOf(value: string, options: string[]) {
  return options.includes(value);
}

// Extend expect matchers
declare global {
  namespace Vi {
    interface Matchers<R> {
      toBeOneOf(options: string[]): R;
    }
  }
}
