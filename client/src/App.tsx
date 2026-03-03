import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./components/DashboardLayout";
import EmbeddingModule from "./pages/modules/EmbeddingModule";
import JiraModule from "./pages/modules/JiraModule";
import TestCaseModule from "./pages/modules/TestCaseModule";
import TestScriptModule from "./pages/modules/TestScriptModule";
import ExecutionModule from "./pages/modules/ExecutionModule";
import ReportModule from "./pages/modules/ReportModule";
import GitModule from "./pages/modules/GitModule";
import PRReviewModule from "./pages/modules/PRReviewModule";
import CICDModule from "./pages/modules/CICDModule";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/embedding"}>
        {() => (
          <DashboardLayout>
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Embedding & RAG Module</h1>
                <p className="text-gray-600">Knowledge Base Management with Semantic Search</p>
              </div>
              <EmbeddingModule />
            </div>
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/jira"}>
        {() => (
          <DashboardLayout>
            <JiraModule />
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/test-cases"}>
        {() => (
          <DashboardLayout>
            <TestCaseModule />
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/test-scripts"}>
        {() => (
          <DashboardLayout>
            <TestScriptModule />
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/execution"}>
        {() => (
          <DashboardLayout>
            <ExecutionModule />
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/reports"}>
        {() => (
          <DashboardLayout>
            <ReportModule />
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/git"}>
        {() => (
          <DashboardLayout>
            <GitModule />
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/pr-review"}>
        {() => (
          <DashboardLayout>
            <PRReviewModule />
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/cicd"}>
        {() => (
          <DashboardLayout>
            <CICDModule />
          </DashboardLayout>
        )}
      </Route>
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
