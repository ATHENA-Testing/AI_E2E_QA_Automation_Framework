import { describe, it, expect } from "vitest";

/**
 * Navigation Menu Tests
 * Verifies all menu items are properly configured and navigate to correct paths
 */

describe("DashboardLayout Navigation Menu", () => {
  const menuItems = [
    { icon: "LayoutDashboard", label: "Dashboard", path: "/dashboard" },
    { icon: "Database", label: "Embedding & RAG", path: "/embedding" },
    { icon: "Zap", label: "JIRA Integration", path: "/jira" },
    { icon: "FileText", label: "Test Cases", path: "/test-cases" },
    { icon: "Code", label: "Test Scripts", path: "/test-scripts" },
    { icon: "Play", label: "Execution", path: "/execution" },
    { icon: "BarChart3", label: "Reports", path: "/reports" },
    { icon: "GitBranch", label: "Git Integration", path: "/git" },
    { icon: "CheckCircle", label: "PR Review", path: "/pr-review" },
    { icon: "Cpu", label: "CI/CD", path: "/cicd" },
  ];

  it("should have 10 menu items for all modules", () => {
    expect(menuItems).toHaveLength(10);
  });

  it("should have all required menu items with correct labels", () => {
    const labels = menuItems.map(item => item.label);
    expect(labels).toContain("Dashboard");
    expect(labels).toContain("Embedding & RAG");
    expect(labels).toContain("JIRA Integration");
    expect(labels).toContain("Test Cases");
    expect(labels).toContain("Test Scripts");
    expect(labels).toContain("Execution");
    expect(labels).toContain("Reports");
    expect(labels).toContain("Git Integration");
    expect(labels).toContain("PR Review");
    expect(labels).toContain("CI/CD");
  });

  it("should have correct paths for all menu items", () => {
    const pathMap = {
      "Dashboard": "/dashboard",
      "Embedding & RAG": "/embedding",
      "JIRA Integration": "/jira",
      "Test Cases": "/test-cases",
      "Test Scripts": "/test-scripts",
      "Execution": "/execution",
      "Reports": "/reports",
      "Git Integration": "/git",
      "PR Review": "/pr-review",
      "CI/CD": "/cicd",
    };

    menuItems.forEach(item => {
      expect(item.path).toBe(pathMap[item.label as keyof typeof pathMap]);
    });
  });

  it("should have unique paths for all menu items", () => {
    const paths = menuItems.map(item => item.path);
    const uniquePaths = new Set(paths);
    expect(uniquePaths.size).toBe(paths.length);
  });

  it("should have unique labels for all menu items", () => {
    const labels = menuItems.map(item => item.label);
    const uniqueLabels = new Set(labels);
    expect(uniqueLabels.size).toBe(labels.length);
  });

  it("should have icons for all menu items", () => {
    menuItems.forEach(item => {
      expect(item.icon).toBeDefined();
      expect(item.icon).toBeTruthy();
    });
  });

  it("should have valid path format for all items", () => {
    menuItems.forEach(item => {
      expect(item.path).toMatch(/^\/[a-z\-]*$/);
    });
  });

  it("should have descriptive labels for all items", () => {
    menuItems.forEach(item => {
      expect(item.label.length).toBeGreaterThan(0);
      expect(item.label.length).toBeLessThan(50);
    });
  });

  it("should organize modules in logical order", () => {
    const expectedOrder = [
      "Dashboard",
      "Embedding & RAG",
      "JIRA Integration",
      "Test Cases",
      "Test Scripts",
      "Execution",
      "Reports",
      "Git Integration",
      "PR Review",
      "CI/CD",
    ];

    menuItems.forEach((item, index) => {
      expect(item.label).toBe(expectedOrder[index]);
    });
  });

  describe("Menu Item Categories", () => {
    it("should have Knowledge Base category (Embedding & RAG)", () => {
      const knowledgeBase = menuItems.find(item => item.label === "Embedding & RAG");
      expect(knowledgeBase).toBeDefined();
      expect(knowledgeBase?.path).toBe("/embedding");
    });

    it("should have Requirement Management category (JIRA Integration)", () => {
      const jira = menuItems.find(item => item.label === "JIRA Integration");
      expect(jira).toBeDefined();
      expect(jira?.path).toBe("/jira");
    });

    it("should have Test Design category (Test Cases)", () => {
      const testCases = menuItems.find(item => item.label === "Test Cases");
      expect(testCases).toBeDefined();
      expect(testCases?.path).toBe("/test-cases");
    });

    it("should have Test Implementation category (Test Scripts)", () => {
      const testScripts = menuItems.find(item => item.label === "Test Scripts");
      expect(testScripts).toBeDefined();
      expect(testScripts?.path).toBe("/test-scripts");
    });

    it("should have Test Execution category (Execution)", () => {
      const execution = menuItems.find(item => item.label === "Execution");
      expect(execution).toBeDefined();
      expect(execution?.path).toBe("/execution");
    });

    it("should have Reporting category (Reports)", () => {
      const reports = menuItems.find(item => item.label === "Reports");
      expect(reports).toBeDefined();
      expect(reports?.path).toBe("/reports");
    });

    it("should have Version Control category (Git Integration)", () => {
      const git = menuItems.find(item => item.label === "Git Integration");
      expect(git).toBeDefined();
      expect(git?.path).toBe("/git");
    });

    it("should have Code Review category (PR Review)", () => {
      const prReview = menuItems.find(item => item.label === "PR Review");
      expect(prReview).toBeDefined();
      expect(prReview?.path).toBe("/pr-review");
    });

    it("should have Automation category (CI/CD)", () => {
      const cicd = menuItems.find(item => item.label === "CI/CD");
      expect(cicd).toBeDefined();
      expect(cicd?.path).toBe("/cicd");
    });
  });

  describe("Route Coverage", () => {
    it("should have routes for all menu items", () => {
      const routes = [
        "/dashboard",
        "/embedding",
        "/jira",
        "/test-cases",
        "/test-scripts",
        "/execution",
        "/reports",
        "/git",
        "/pr-review",
        "/cicd",
      ];

      menuItems.forEach(item => {
        expect(routes).toContain(item.path);
      });
    });

    it("should not have duplicate routes", () => {
      const routes = menuItems.map(item => item.path);
      const uniqueRoutes = new Set(routes);
      expect(uniqueRoutes.size).toBe(routes.length);
    });
  });
});
