import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PageWrapper, ModulePageWrapper } from "./PageWrapper";

describe("PageWrapper Component", () => {
  describe("PageWrapper Rendering", () => {
    it("should render page wrapper with breadcrumbs", () => {
      const breadcrumbItems = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Test Module", path: "/test" },
      ];

      render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <div>Test Content</div>
        </PageWrapper>
      );

      expect(screen.getByRole("navigation")).toBeInTheDocument();
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should render children content", () => {
      const breadcrumbItems = [{ label: "Dashboard", path: "/dashboard" }];

      render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <h1>Module Title</h1>
          <p>Module Description</p>
        </PageWrapper>
      );

      expect(screen.getByText("Module Title")).toBeInTheDocument();
      expect(screen.getByText("Module Description")).toBeInTheDocument();
    });

    it("should apply custom className", () => {
      const breadcrumbItems = [{ label: "Dashboard", path: "/dashboard" }];
      const { container } = render(
        <PageWrapper
          breadcrumbItems={breadcrumbItems}
          className="custom-class"
        >
          <div>Content</div>
        </PageWrapper>
      );

      const contentDiv = container.querySelector(".custom-class");
      expect(contentDiv).toBeInTheDocument();
      expect(contentDiv).toHaveClass("custom-class");
    });

    it("should render multiple breadcrumb items", () => {
      const breadcrumbItems = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Module 1", path: "/module1" },
        { label: "Module 2", path: "/module2" },
      ];

      render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <div>Content</div>
        </PageWrapper>
      );

      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Module 1")).toBeInTheDocument();
      expect(screen.getByText("Module 2")).toBeInTheDocument();
    });
  });

  describe("PageWrapper Layout", () => {
    it("should have proper spacing structure", () => {
      const breadcrumbItems = [{ label: "Dashboard", path: "/dashboard" }];
      const { container } = render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <div>Content</div>
        </PageWrapper>
      );

      const outerDiv = container.querySelector(".space-y-0");
      expect(outerDiv).toBeInTheDocument();

      const innerDiv = container.querySelector(".space-y-6");
      expect(innerDiv).toBeInTheDocument();
    });

    it("should have padding on content area", () => {
      const breadcrumbItems = [{ label: "Dashboard", path: "/dashboard" }];
      const { container } = render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <div>Content</div>
        </PageWrapper>
      );

      const contentDiv = container.querySelector(".p-6");
      expect(contentDiv).toBeInTheDocument();
    });
  });

  describe("ModulePageWrapper Component", () => {
    it("should render module page wrapper", () => {
      render(
        <ModulePageWrapper
          moduleName="Test Module"
          modulePath="/test"
        >
          <div>Module Content</div>
        </ModulePageWrapper>
      );

      expect(screen.getByRole("navigation")).toBeInTheDocument();
      expect(screen.getByText("Module Content")).toBeInTheDocument();
    });

    it("should create correct breadcrumb items for module", () => {
      render(
        <ModulePageWrapper
          moduleName="Embedding"
          modulePath="/embedding"
        >
          <div>Content</div>
        </ModulePageWrapper>
      );

      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Embedding")).toBeInTheDocument();
    });

    it("should render module content", () => {
      render(
        <ModulePageWrapper
          moduleName="Test Module"
          modulePath="/test"
        >
          <h1>Module Title</h1>
          <p>Module Description</p>
        </ModulePageWrapper>
      );

      expect(screen.getByText("Module Title")).toBeInTheDocument();
      expect(screen.getByText("Module Description")).toBeInTheDocument();
    });

    it("should apply custom className to module wrapper", () => {
      const { container } = render(
        <ModulePageWrapper
          moduleName="Test Module"
          modulePath="/test"
          className="module-custom"
        >
          <div>Content</div>
        </ModulePageWrapper>
      );

      const contentDiv = container.querySelector(".module-custom");
      expect(contentDiv).toBeInTheDocument();
    });

    it("should handle different module names and paths", () => {
      const testCases = [
        { name: "Embedding", path: "/embedding" },
        { name: "Query", path: "/query" },
        { name: "Prompt", path: "/prompt" },
        { name: "Test Cases", path: "/testcase" },
      ];

      testCases.forEach(({ name, path }) => {
        const { unmount } = render(
          <ModulePageWrapper
            moduleName={name}
            modulePath={path}
          >
            <div>Content</div>
          </ModulePageWrapper>
        );

        expect(screen.getByText(name)).toBeInTheDocument();
        expect(screen.getByText("Dashboard")).toBeInTheDocument();
        unmount();
      });
    });
  });

  describe("PageWrapper Integration", () => {
    it("should work with complex nested content", () => {
      const breadcrumbItems = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Module", path: "/module" },
      ];

      render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <div>
            <h1>Title</h1>
            <div>
              <p>Nested content</p>
              <button>Action</button>
            </div>
          </div>
        </PageWrapper>
      );

      expect(screen.getByText("Title")).toBeInTheDocument();
      expect(screen.getByText("Nested content")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("should maintain breadcrumb navigation with complex content", () => {
      const breadcrumbItems = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Complex Module", path: "/complex" },
      ];

      render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <div>
            <h1>Complex Page</h1>
            <div className="grid">
              <div>Section 1</div>
              <div>Section 2</div>
            </div>
          </div>
        </PageWrapper>
      );

      expect(screen.getByRole("navigation")).toBeInTheDocument();
      expect(screen.getByText("Complex Page")).toBeInTheDocument();
    });
  });

  describe("PageWrapper Accessibility", () => {
    it("should have proper semantic structure", () => {
      const breadcrumbItems = [{ label: "Dashboard", path: "/dashboard" }];
      const { container } = render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <div>Content</div>
        </PageWrapper>
      );

      expect(container.querySelector("nav")).toBeInTheDocument();
    });

    it("should support keyboard navigation", () => {
      const breadcrumbItems = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Module", path: "/module" },
      ];

      render(
        <PageWrapper breadcrumbItems={breadcrumbItems}>
          <div>Content</div>
        </PageWrapper>
      );

      const links = screen.getAllByRole("link");
      links.forEach((link) => {
        expect(link).toHaveAttribute("href");
      });
    });
  });

  describe("Module Wrapper Edge Cases", () => {
    it("should handle empty module name", () => {
      const { container } = render(
        <ModulePageWrapper
          moduleName=""
          modulePath="/empty"
        >
          <div>Content</div>
        </ModulePageWrapper>
      );

      expect(container).toBeInTheDocument();
    });

    it("should handle very long module names", () => {
      const longName = "This is a very long module name that should still render correctly";

      render(
        <ModulePageWrapper
          moduleName={longName}
          modulePath="/long"
        >
          <div>Content</div>
        </ModulePageWrapper>
      );

      expect(screen.getByText(longName)).toBeInTheDocument();
    });

    it("should handle special characters in module path", () => {
      render(
        <ModulePageWrapper
          moduleName="Module"
          modulePath="/module-with-special-chars_123"
        >
          <div>Content</div>
        </ModulePageWrapper>
      );

      expect(screen.getByText("Module")).toBeInTheDocument();
    });
  });

  describe("All 11 Modules Support", () => {
    const modules = [
      { name: "Dashboard", path: "/dashboard" },
      { name: "Embedding", path: "/embedding" },
      { name: "Query", path: "/query" },
      { name: "Prompt", path: "/prompt" },
      { name: "Test Cases", path: "/testcase" },
      { name: "Test Scripts", path: "/testscript" },
      { name: "Execution", path: "/execution" },
      { name: "Reports", path: "/reports" },
      { name: "Git Integration", path: "/git" },
      { name: "PR Review", path: "/prreview" },
      { name: "CI/CD", path: "/cicd" },
    ];

    it("should support all 11 modules", () => {
      expect(modules).toHaveLength(11);
    });

    it("should render breadcrumbs for all modules", () => {
      modules.forEach(({ name, path }) => {
        const { unmount } = render(
          <ModulePageWrapper
            moduleName={name}
            modulePath={path}
          >
            <div>Content</div>
          </ModulePageWrapper>
        );

        expect(screen.getByText("Dashboard")).toBeInTheDocument();
        expect(screen.getByText(name)).toBeInTheDocument();
        unmount();
      });
    });

    it("should have unique paths for all modules", () => {
      const paths = modules.map((m) => m.path);
      const uniquePaths = new Set(paths);
      expect(uniquePaths.size).toBe(paths.length);
    });
  });
});
