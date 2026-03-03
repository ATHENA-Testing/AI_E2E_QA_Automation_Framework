import { ReactNode } from "react";
import { Breadcrumb, BreadcrumbItem } from "./Breadcrumb";

/**
 * PageWrapper Component
 * Wraps module pages with breadcrumb navigation and consistent layout
 */
interface PageWrapperProps {
  children: ReactNode;
  breadcrumbItems: BreadcrumbItem[];
  className?: string;
}

export function PageWrapper({
  children,
  breadcrumbItems,
  className = "",
}: PageWrapperProps) {
  return (
    <div className="space-y-0">
      <Breadcrumb items={breadcrumbItems} />
      <div className={`space-y-6 p-6 ${className}`}>{children}</div>
    </div>
  );
}

/**
 * Module Page Wrapper
 * Simplified wrapper for module pages with predefined breadcrumb structure
 */
interface ModulePageWrapperProps {
  children: ReactNode;
  moduleName: string;
  modulePath: string;
  className?: string;
}

export function ModulePageWrapper({
  children,
  moduleName,
  modulePath,
  className = "",
}: ModulePageWrapperProps) {
  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Dashboard", path: "/dashboard" },
    { label: moduleName, path: modulePath },
  ];

  return (
    <PageWrapper
      breadcrumbItems={breadcrumbItems}
      className={className}
    >
      {children}
    </PageWrapper>
  );
}

export default PageWrapper;
