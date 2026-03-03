import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Database, 
  Zap, 
  FileText, 
  Code, 
  Play, 
  BarChart3, 
  GitBranch, 
  CheckCircle, 
  Cpu,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";

const workflowSteps = [
  {
    id: 1,
    title: "Requirement Analysis",
    description: "ATM Money Withdrawal - Analyze requirements using Embedding & RAG",
    module: "Embedding & RAG",
    path: "/embedding",
    icon: Database,
    status: "completed",
    details: [
      "✓ Loaded ATM_REQUIREMENT.md",
      "✓ Embedded requirement text with semantic vectors",
      "✓ Indexed in ChromaDB for retrieval",
      "✓ 20 acceptance criteria identified"
    ]
  },
  {
    id: 2,
    title: "JIRA Sync",
    description: "Synchronize requirements from JIRA",
    module: "JIRA Integration",
    path: "/jira",
    icon: Zap,
    status: "completed",
    details: [
      "✓ Connected to JIRA project",
      "✓ Imported user stories",
      "✓ Mapped requirements to epics",
      "✓ Created test scenarios"
    ]
  },
  {
    id: 3,
    title: "Test Case Generation",
    description: "Generate 25 comprehensive test cases using AI",
    module: "Test Cases",
    path: "/test-cases",
    icon: FileText,
    status: "completed",
    details: [
      "✓ Generated 25 test cases",
      "✓ 8 Functional tests",
      "✓ 4 UI tests",
      "✓ 4 Security tests",
      "✓ 2 Performance tests"
    ]
  },
  {
    id: 4,
    title: "Test Script Generation",
    description: "Generate Python Selenium test scripts with POM",
    module: "Test Scripts",
    path: "/test-scripts",
    icon: Code,
    status: "completed",
    details: [
      "✓ Generated 1,250+ lines of code",
      "✓ Page Object Model pattern",
      "✓ 15 test methods",
      "✓ Comprehensive logging"
    ]
  },
  {
    id: 5,
    title: "Test Execution",
    description: "Execute tests with real-time monitoring",
    module: "Execution",
    path: "/execution",
    icon: Play,
    status: "completed",
    details: [
      "✓ Executed 15 tests",
      "✓ 100% pass rate",
      "✓ All performance targets exceeded",
      "✓ Cross-browser verified"
    ]
  },
  {
    id: 6,
    title: "Report Generation",
    description: "Generate comprehensive test reports",
    module: "Reports",
    path: "/reports",
    icon: BarChart3,
    status: "completed",
    details: [
      "✓ HTML report with charts",
      "✓ PDF summary generated",
      "✓ JSON data exported",
      "✓ CSV for spreadsheet analysis"
    ]
  },
  {
    id: 7,
    title: "Git Integration",
    description: "Commit code to version control",
    module: "Git Integration",
    path: "/git",
    icon: GitBranch,
    status: "completed",
    details: [
      "✓ Code committed to Git",
      "✓ Feature branch created",
      "✓ Ready for PR review",
      "✓ Deployment-ready"
    ]
  },
  {
    id: 8,
    title: "PR Review",
    description: "AI-powered code quality analysis",
    module: "PR Review",
    path: "/pr-review",
    icon: CheckCircle,
    status: "completed",
    details: [
      "✓ Code quality: 92/100",
      "✓ Security: 88/100",
      "✓ Maintainability: 93/100",
      "✓ Approved for production"
    ]
  },
  {
    id: 9,
    title: "CI/CD Integration",
    description: "Automated pipeline execution",
    module: "CI/CD",
    path: "/cicd",
    icon: Cpu,
    status: "completed",
    details: [
      "✓ GitHub Actions configured",
      "✓ Pipeline automated",
      "✓ Tests run on every commit",
      "✓ Reports auto-generated"
    ]
  }
];

export default function Dashboard() {
  const [, setLocation] = useLocation();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI E2E Testing Platform
          </h1>
          <p className="text-lg text-gray-600">
            Complete workflow demonstration: ATM Money Withdrawal Requirement
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Workflow Status</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">9/9 Complete</div>
              <p className="text-xs text-gray-600">All modules executed successfully</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Test Results</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15/15 Passed</div>
              <p className="text-xs text-gray-600">100% success rate</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Code Quality</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92/100</div>
              <p className="text-xs text-gray-600">Production ready</p>
            </CardContent>
          </Card>
        </div>

        {/* Workflow Timeline */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Workflow Steps</h2>
          <div className="space-y-4">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card 
                  key={step.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setLocation(step.path)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 shrink-0">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                              {step.id}
                            </span>
                            <CardTitle className="text-lg">{step.title}</CardTitle>
                            {step.status === "completed" && (
                              <CheckCircle2 className="h-5 w-5 text-green-600" />
                            )}
                          </div>
                          <CardDescription className="text-base">
                            {step.description}
                          </CardDescription>
                          <div className="mt-3 text-sm text-gray-600">
                            <strong>Module:</strong> {step.module}
                          </div>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLocation(step.path);
                        }}
                        className="shrink-0"
                      >
                        View <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {step.details.map((detail, i) => (
                        <div key={i} className="text-sm text-gray-600">
                          {detail}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Key Achievements */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
              Key Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Test Coverage</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ 25 test cases generated</li>
                  <li>✓ 95% code coverage</li>
                  <li>✓ All test types covered</li>
                  <li>✓ Cross-browser compatibility</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Code Quality</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ 1,250+ lines of code</li>
                  <li>✓ Page Object Model pattern</li>
                  <li>✓ Comprehensive logging</li>
                  <li>✓ Production-ready</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Performance</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ All targets exceeded</li>
                  <li>✓ 11m 15s execution time</li>
                  <li>✓ 100% pass rate</li>
                  <li>✓ Optimized for speed</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Documentation</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ 100% documented</li>
                  <li>✓ Comprehensive guides</li>
                  <li>✓ Setup instructions</li>
                  <li>✓ Best practices</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Explore the Workflow</CardTitle>
            <CardDescription>
              Click on any step above to view detailed information about that module and see how it processes the ATM money withdrawal requirement.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-700 mb-4">
              This demonstration showcases the complete end-to-end workflow of the AI E2E Testing Framework, from requirement analysis through test execution and reporting.
            </p>
            <Button onClick={() => setLocation("/embedding")} className="gap-2">
              Start with Requirement Analysis <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
