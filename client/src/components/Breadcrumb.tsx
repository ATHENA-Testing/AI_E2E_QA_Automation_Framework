import { ChevronRight, Home } from "lucide-react";
import { useLocation } from "wouter";
import { useMemo } from "react";

/**
 * Breadcrumb Item Type
 */
export interface BreadcrumbItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

/**
 * Breadcrumb Component Props
 */
interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  className?: string;
  showHome?: boolean;
  maxItems?: number;
}

/**
 * Module Route Mapping
 * Maps routes to human-readable labels and breadcrumb paths
 */
const MODULE_ROUTES: Record<string, { label: string; parent?: string }> = {
  "/dashboard": { label: "Dashboard" },
  "/embedding": { label: "Embedding", parent: "/dashboard" },
  "/query": { label: "Ask Query", parent: "/dashboard" },
  "/prompt": { label: "Prompt Generation", parent: "/dashboard" },
  "/testcase": { label: "Test Cases", parent: "/dashboard" },
  "/testscript": { label: "Test Scripts", parent: "/dashboard" },
  "/execution": { label: "Execution", parent: "/dashboard" },
  "/reports": { label: "Reports", parent: "/dashboard" },
  "/git": { label: "Git Integration", parent: "/dashboard" },
  "/prreview": { label: "PR Review", parent: "/dashboard" },
  "/cicd": { label: "CI/CD Pipeline", parent: "/dashboard" },
  "/notifications": { label: "Notifications", parent: "/dashboard" },
};

/**
 * Generate breadcrumb items from current route
 */
function generateBreadcrumbs(currentPath: string): BreadcrumbItem[] {
  const breadcrumbs: BreadcrumbItem[] = [];

  // Always start with Dashboard
  breadcrumbs.push({
    label: "Dashboard",
    path: "/dashboard",
    icon: <Home className="w-4 h-4" />,
  });

  // Add current module if not dashboard
  if (currentPath !== "/dashboard" && currentPath !== "/") {
    const moduleInfo = MODULE_ROUTES[currentPath];
    if (moduleInfo) {
      breadcrumbs.push({
        label: moduleInfo.label,
        path: currentPath,
      });
    }
  }

  return breadcrumbs;
}

/**
 * Breadcrumb Component
 * Displays navigation breadcrumbs showing the current location in the application
 */
export function Breadcrumb({
  items,
  className = "",
  showHome = true,
  maxItems = 5,
}: BreadcrumbProps) {
  const [location] = useLocation();

  // Generate breadcrumbs from current route if not provided
  const breadcrumbs = useMemo(() => {
    if (items) {
      return items;
    }
    return generateBreadcrumbs(location);
  }, [items, location]);

  // Truncate breadcrumbs if they exceed maxItems
  const displayBreadcrumbs = useMemo(() => {
    if (breadcrumbs.length <= maxItems) {
      return breadcrumbs;
    }

    // Keep first and last items, add ellipsis
    const start = breadcrumbs.slice(0, 1);
    const end = breadcrumbs.slice(-2);
    return [...start, end[0], end[1]];
  }, [breadcrumbs, maxItems]);

  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-2 px-4 py-3 bg-white border-b border-slate-200 ${className}`}
    >
      <ol className="flex items-center gap-2">
        {displayBreadcrumbs.map((item, index) => {
          const isLast = index === displayBreadcrumbs.length - 1;
          const isHome = item.icon !== undefined;

          return (
            <li key={`${item.path}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
              )}

              {isLast ? (
                // Current page (not clickable)
                <span
                  className={`text-sm font-medium ${
                    isHome
                      ? "text-slate-600"
                      : "text-slate-900"
                  } flex items-center gap-1`}
                >
                  {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                  {item.label}
                </span>
              ) : (
                // Clickable breadcrumb
                <a
                  href={item.path}
                  className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors flex items-center gap-1"
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Breadcrumb with custom items
 * Useful for pages with dynamic content or multiple levels
 */
export function CustomBreadcrumb({
  items,
  className = "",
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return <Breadcrumb items={items} className={className} />;
}

/**
 * Hook to get current breadcrumb items
 */
export function useBreadcrumbs() {
  const [location] = useLocation();
  return useMemo(() => generateBreadcrumbs(location), [location]);
}

/**
 * Hook to get module label from path
 */
export function useModuleLabel(path: string): string {
  const moduleInfo = MODULE_ROUTES[path];
  return moduleInfo?.label || "Unknown";
}

export default Breadcrumb;
