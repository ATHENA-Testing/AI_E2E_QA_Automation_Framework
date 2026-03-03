import { useState, useEffect } from "react";
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import EmbeddingModule from "./pages/modules/EmbeddingModule";
import QueryModule from "./pages/modules/QueryModule";
import PromptModule from "./pages/modules/PromptModule";
import TestCaseModule from "./pages/modules/TestCaseModule";
import TestScriptModule from "./pages/modules/TestScriptModule";
import ExecutionModule from "./pages/modules/ExecutionModule";
import ReportModule from "./pages/modules/ReportModule";
import GitModule from "./pages/modules/GitModule";
import PRReviewModule from "./pages/modules/PRReviewModule";
import CICDModule from "./pages/modules/CICDModule";
import EmailNotificationModule from "./pages/modules/EmailNotificationModule";
import NotFound from "./pages/NotFound";

// Stub modules
function ComingSoonModule({ name }: { name: string }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">{name}</h1>
        <div className="bg-white rounded-lg border border-slate-200 p-8 text-center">
          <p className="text-slate-600 mb-4">This module is coming soon!</p>
          <p className="text-sm text-slate-500">Check back later for updates.</p>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const modules = [
    { path: "/dashboard", name: "Dashboard", icon: "📊" },
    { path: "/embedding", name: "Embedding", icon: "📄" },
    { path: "/query", name: "Ask Query", icon: "🔍" },
    { path: "/prompt", name: "Prompt Gen", icon: "✨" },
    { path: "/testcase", name: "Test Cases", icon: "✅" },
    { path: "/testscript", name: "Test Scripts", icon: "🔧" },
    { path: "/execution", name: "Execution", icon: "▶️" },
    { path: "/reports", name: "Reports", icon: "📈" },
    { path: "/git", name: "Git", icon: "🌳" },
    { path: "/prreview", name: "PR Review", icon: "👀" },
    { path: "/cicd", name: "CI/CD", icon: "⚙️" },
    { path: "/notifications", name: "Notifications", icon: "📧" },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white transform transition-transform z-50 lg:z-0 lg:relative lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold">AI QA Framework</h1>
          <p className="text-xs text-slate-400 mt-1">Enterprise Edition</p>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-100px)]">
          {modules.map((module) => (
            <a
              key={module.path}
              href={module.path}
              onClick={() => onClose()}
              className={`block px-4 py-2 rounded-lg transition-colors ${
                module.disabled
                  ? "text-slate-500 cursor-not-allowed opacity-50"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="mr-2">{module.icon}</span>
              {module.name}
              {module.disabled && <span className="text-xs ml-2">(Coming Soon)</span>}
            </a>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/";
            }}
            className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm text-white transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

function MainLayout({
  children,
  sidebarOpen,
  onSidebarToggle,
}: {
  children: React.ReactNode;
  sidebarOpen: boolean;
  onSidebarToggle: () => void;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => onSidebarToggle()} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <button
            onClick={onSidebarToggle}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">
              Welcome, {localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")!).username : "User"}!
            </span>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}

function Router({ isAuthenticated, onLogout }: { isAuthenticated: boolean; onLogout: () => void }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    return (
      <Switch>
        <Route path="/" component={() => <Login onLoginSuccess={() => window.location.href = "/dashboard"} />} />
        <Route path="*" component={() => <Login onLoginSuccess={() => window.location.href = "/dashboard"} />} />
      </Switch>
    );
  }

  return (
    <MainLayout sidebarOpen={sidebarOpen} onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/embedding" component={EmbeddingModule} />
        <Route path="/query" component={QueryModule} />
        <Route path="/prompt" component={PromptModule} />
        <Route path="/testcase" component={TestCaseModule} />
        <Route path="/testscript" component={TestScriptModule} />
        <Route path="/execution" component={ExecutionModule} />
        <Route path="/reports" component={ReportModule} />
        <Route path="/git" component={GitModule} />
        <Route path="/prreview" component={PRReviewModule} />
        <Route path="/cicd" component={CICDModule} />
        <Route path="/notifications" component={EmailNotificationModule} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </MainLayout>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsAuthenticated(!!user);
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router
            isAuthenticated={isAuthenticated}
            onLogout={() => {
              localStorage.removeItem("user");
              setIsAuthenticated(false);
            }}
          />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
