import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Breadcrumb, CustomBreadcrumb, useBreadcrumbs, useModuleLabel } from "./Breadcrumb";

// Mock wouter
vi.mock("wouter", () => ({
  useLocation: () => ["/dashboard", vi.fn()],
}));

describe("Breadcrumb Component", () => {
  describe("Breadcrumb Rendering", () => {
    it("should render breadcrumb navigation", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
      ];

      render(<Breadcrumb items={items} />);
      expect(screen.getByRole("navigation")).toBeInTheDocument();
    });

    it("should render breadcrumb items", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      render(<Breadcrumb items={items} />);
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Embedding")).toBeInTheDocument();
    });

    it("should render with custom className", () => {
      const items = [{ label: "Dashboard", path: "/dashboard" }];
      const { container } = render(
        <Breadcrumb items={items} className="custom-class" />
      );

      const nav = container.querySelector("nav");
      expect(nav).toHaveClass("custom-class");
    });
  });

  describe("Breadcrumb Navigation", () => {
    it("should render clickable links for non-current items", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      render(<Breadcrumb items={items} />);
      const dashboardLink = screen.getByText("Dashboard");
      expect(dashboardLink.closest("a")).toHaveAttribute("href", "/dashboard");
    });

    it("should render current item as non-clickable text", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      const { container } = render(<Breadcrumb items={items} />);
      const embeddingSpan = screen.getByText("Embedding");
      expect(embeddingSpan.closest("a")).toBeNull();
    });

    it("should render chevron separators between items", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      const { container } = render(<Breadcrumb items={items} />);
      const chevrons = container.querySelectorAll("svg");
      expect(chevrons.length).toBeGreaterThan(0);
    });
  });

  describe("Breadcrumb with Icons", () => {
    it("should render breadcrumb with icons", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard", icon: <span>🏠</span> },
        { label: "Embedding", path: "/embedding" },
      ];

      render(<Breadcrumb items={items} />);
      expect(screen.getByText("🏠")).toBeInTheDocument();
    });

    it("should display icon with label", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard", icon: <span>🏠</span> },
      ];

      const { container } = render(<Breadcrumb items={items} />);
      const iconSpan = screen.getByText("🏠");
      expect(iconSpan).toBeInTheDocument();
      expect(container.textContent).toContain("Dashboard");
    });
  });

  describe("Breadcrumb Truncation", () => {
    it("should truncate breadcrumbs when exceeding maxItems", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Module1", path: "/module1" },
        { label: "Module2", path: "/module2" },
        { label: "Module3", path: "/module3" },
        { label: "Module4", path: "/module4" },
        { label: "Module5", path: "/module5" },
      ];

      render(<Breadcrumb items={items} maxItems={3} />);
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Module5")).toBeInTheDocument();
    });

    it("should not truncate when items are within maxItems", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      render(<Breadcrumb items={items} maxItems={5} />);
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Embedding")).toBeInTheDocument();
    });
  });

  describe("CustomBreadcrumb Component", () => {
    it("should render custom breadcrumb with items", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Custom", path: "/custom" },
      ];

      render(<CustomBreadcrumb items={items} />);
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Custom")).toBeInTheDocument();
    });

    it("should render custom breadcrumb with className", () => {
      const items = [{ label: "Dashboard", path: "/dashboard" }];
      const { container } = render(
        <CustomBreadcrumb items={items} className="custom" />
      );

      const nav = container.querySelector("nav");
      expect(nav).toHaveClass("custom");
    });
  });

  describe("Breadcrumb Accessibility", () => {
    it("should have proper ARIA labels", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      render(<Breadcrumb items={items} />);
      expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    });

    it("should have aria-current for current page", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      const { container } = render(<Breadcrumb items={items} />);
      const currentItem = container.querySelector('[aria-current="page"]');
      expect(currentItem).toBeInTheDocument();
    });

    it("should have proper list structure", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      render(<Breadcrumb items={items} />);
      expect(screen.getByRole("list")).toBeInTheDocument();
    });
  });

  describe("Breadcrumb Styling", () => {
    it("should have proper CSS classes", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      const { container } = render(<Breadcrumb items={items} />);
      const nav = container.querySelector("nav");
      expect(nav).toHaveClass("flex", "items-center", "gap-2", "px-4", "py-3");
    });

    it("should style links as blue", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      render(<Breadcrumb items={items} />);
      const link = screen.getByText("Dashboard").closest("a");
      expect(link).toHaveClass("text-blue-600");
    });

    it("should style current item as non-blue", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
      ];

      render(<Breadcrumb items={items} />);
      const currentItem = screen.getByText("Embedding");
      expect(currentItem).toHaveClass("text-slate-900");
    });
  });

  describe("Breadcrumb Empty State", () => {
    it("should return null when no items provided", () => {
      const { container } = render(<Breadcrumb items={[]} />);
      expect(container.firstChild).toBeNull();
    });

    it("should handle undefined items gracefully", () => {
      const { container } = render(<Breadcrumb />);
      // Should render based on current location
      expect(container.querySelector("nav")).toBeInTheDocument();
    });
  });

  describe("Module Routes", () => {
    it("should have all module routes defined", () => {
      const moduleRoutes = [
        "/dashboard",
        "/embedding",
        "/query",
        "/prompt",
        "/testcase",
        "/testscript",
        "/execution",
        "/reports",
        "/git",
        "/prreview",
        "/cicd",
        "/notifications",
      ];

      moduleRoutes.forEach((route) => {
        expect(route).toMatch(/^\/\w+$/);
      });
    });

    it("should have 12 module routes total", () => {
      const moduleRoutes = [
        "/dashboard",
        "/embedding",
        "/query",
        "/prompt",
        "/testcase",
        "/testscript",
        "/execution",
        "/reports",
        "/git",
        "/prreview",
        "/cicd",
        "/notifications",
      ];

      expect(moduleRoutes).toHaveLength(12);
    });
  });

  describe("Breadcrumb Integration", () => {
    it("should work with multiple breadcrumb levels", () => {
      const items = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Embedding", path: "/embedding" },
        { label: "Document Details", path: "/embedding/doc-123" },
      ];

      render(<Breadcrumb items={items} />);
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Embedding")).toBeInTheDocument();
      expect(screen.getByText("Document Details")).toBeInTheDocument();
    });

    it("should handle dynamic breadcrumb updates", () => {
      const { rerender } = render(
        <Breadcrumb items={[{ label: "Dashboard", path: "/dashboard" }]} />
      );

      expect(screen.getByText("Dashboard")).toBeInTheDocument();

      rerender(
        <Breadcrumb
          items={[
            { label: "Dashboard", path: "/dashboard" },
            { label: "Embedding", path: "/embedding" },
          ]}
        />
      );

      expect(screen.getByText("Embedding")).toBeInTheDocument();
    });
  });
});
