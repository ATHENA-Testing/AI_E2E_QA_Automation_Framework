import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { FileText, Zap, GitBranch, Cpu, CheckCircle, AlertCircle } from "lucide-react";

interface DashboardMetrics {
  totalEmbeddings: number;
  totalTestCases: number;
  totalTestScripts: number;
  totalExecutions: number;
  gitIntegrationStatus: "Active" | "Inactive";
  cicdIntegrationStatus: "Active" | "Inactive";
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalEmbeddings: 0,
    totalTestCases: 0,
    totalTestScripts: 0,
    totalExecutions: 0,
    gitIntegrationStatus: "Inactive",
    cicdIntegrationStatus: "Inactive",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in production, fetch from API
    setTimeout(() => {
      setMetrics({
        totalEmbeddings: 12,
        totalTestCases: 45,
        totalTestScripts: 28,
        totalExecutions: 156,
        gitIntegrationStatus: "Active",
        cicdIntegrationStatus: "Inactive",
      });
      setLoading(false);
    }, 500);
  }, []);

  const chartData = [
    { name: "Embeddings", value: metrics.totalEmbeddings },
    { name: "Test Cases", value: metrics.totalTestCases },
    { name: "Test Scripts", value: metrics.totalTestScripts },
    { name: "Executions", value: metrics.totalExecutions },
  ];

  const executionData = [
    { name: "Passed", value: 120, fill: "#10b981" },
    { name: "Failed", value: 25, fill: "#ef4444" },
    { name: "Skipped", value: 11, fill: "#f59e0b" },
  ];

  const modules = [
    { name: "Embedding", icon: FileText, status: "active", description: "Document embedding & RAG" },
    { name: "Query", icon: Zap, status: "active", description: "Semantic search" },
    { name: "Prompt Gen", icon: Zap, status: "active", description: "LLM prompt generation" },
    { name: "Test Cases", icon: CheckCircle, status: "active", description: "AI test case authoring" },
    { name: "Test Scripts", icon: Cpu, status: "coming", description: "Script generation" },
    { name: "Execution", icon: Cpu, status: "coming", description: "Test execution" },
    { name: "Reports", icon: FileText, status: "coming", description: "Report generation" },
    { name: "Git", icon: GitBranch, status: "coming", description: "Git integration" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Project Overview</h1>
          <p className="text-slate-600">AI-Powered E2E QA Automation Framework</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Embedded Files</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{metrics.totalEmbeddings}</div>
              <p className="text-xs text-slate-500 mt-1">Documents in knowledge base</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Test Cases Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{metrics.totalTestCases}</div>
              <p className="text-xs text-slate-500 mt-1">Active test cases</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Test Scripts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{metrics.totalTestScripts}</div>
              <p className="text-xs text-slate-500 mt-1">Generated scripts</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Scripts Executed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{metrics.totalExecutions}</div>
              <p className="text-xs text-slate-500 mt-1">Total executions</p>
            </CardContent>
          </Card>
        </div>

        {/* Integration Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <GitBranch className="w-4 h-4" />
                Git Integration Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Repository Connection</span>
                <Badge
                  variant={metrics.gitIntegrationStatus === "Active" ? "default" : "secondary"}
                  className={
                    metrics.gitIntegrationStatus === "Active"
                      ? "bg-green-600"
                      : "bg-slate-400"
                  }
                >
                  {metrics.gitIntegrationStatus}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                CI/CD Integration Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Pipeline Connection</span>
                <Badge
                  variant={metrics.cicdIntegrationStatus === "Active" ? "default" : "secondary"}
                  className={
                    metrics.cicdIntegrationStatus === "Active"
                      ? "bg-green-600"
                      : "bg-slate-400"
                  }
                >
                  {metrics.cicdIntegrationStatus}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Framework Activity</CardTitle>
              <CardDescription>Artifacts generated</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Execution Results</CardTitle>
              <CardDescription>Test execution summary</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={executionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {executionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Modules Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Available Modules</CardTitle>
            <CardDescription>Core and extended features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <div
                    key={module.name}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      module.status === "active"
                        ? "border-blue-200 bg-blue-50"
                        : "border-slate-200 bg-slate-50 opacity-60"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Icon className={`w-5 h-5 ${module.status === "active" ? "text-blue-600" : "text-slate-400"}`} />
                      <Badge
                        variant="outline"
                        className={
                          module.status === "active"
                            ? "bg-green-100 text-green-700 border-green-300"
                            : "bg-slate-100 text-slate-600 border-slate-300"
                        }
                      >
                        {module.status === "active" ? "Active" : "Coming Soon"}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-1">{module.name}</h3>
                    <p className="text-xs text-slate-600">{module.description}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
