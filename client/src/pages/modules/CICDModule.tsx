import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Play, Zap, GitBranch, Rocket } from "lucide-react";

export default function CICDModule() {
  const [provider, setProvider] = useState<"jenkins" | "github-actions" | "gitlab-ci" | "circleci">("jenkins");
  const [pipelineUrl, setPipelineUrl] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [selectedPipeline, setSelectedPipeline] = useState("");
  const [environment, setEnvironment] = useState<"dev" | "staging" | "production">("dev");
  const [loading, setLoading] = useState(false);
  const [executionHistory, setExecutionHistory] = useState<any[]>([]);

  const mockPipelines = [
    { id: "1", name: "Test Suite", status: "success", lastRun: "2 hours ago" },
    { id: "2", name: "Build & Deploy", status: "success", lastRun: "1 hour ago" },
    { id: "3", name: "Security Scan", status: "running", lastRun: "5 minutes ago" },
  ];

  const handleConnectPipeline = async () => {
    if (!pipelineUrl.trim()) {
      toast.error("Please enter pipeline URL");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsConnected(true);
      toast.success("Pipeline connected successfully!");
    } catch (error) {
      toast.error("Failed to connect pipeline");
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerPipeline = async () => {
    if (!selectedPipeline) {
      toast.error("Please select a pipeline");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const newExecution = {
        id: Date.now(),
        pipeline: selectedPipeline,
        environment,
        status: "running",
        startTime: new Date().toLocaleTimeString(),
        duration: "0m",
      };
      setExecutionHistory((prev) => [newExecution, ...prev]);
      toast.success("Pipeline triggered successfully!");
    } catch (error) {
      toast.error("Failed to trigger pipeline");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-green-600 bg-green-50";
      case "running":
        return "text-blue-600 bg-blue-50";
      case "failed":
        return "text-red-600 bg-red-50";
      default:
        return "text-slate-600 bg-slate-50";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Pipeline Integration</h1>
          <p className="text-slate-600">Manage CI/CD pipelines and automate deployments</p>
        </div>

        {!isConnected ? (
          <Card className="p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold mb-6">Connect CI/CD Pipeline</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">CI/CD Provider</label>
                <Select value={provider} onValueChange={(v: any) => setProvider(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jenkins">Jenkins</SelectItem>
                    <SelectItem value="github-actions">GitHub Actions</SelectItem>
                    <SelectItem value="gitlab-ci">GitLab CI</SelectItem>
                    <SelectItem value="circleci">CircleCI</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Pipeline URL</label>
                <Input
                  placeholder="https://jenkins.example.com/job/my-pipeline"
                  value={pipelineUrl}
                  onChange={(e) => setPipelineUrl(e.target.value)}
                />
              </div>

              <Button
                onClick={handleConnectPipeline}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? "Connecting..." : "Connect Pipeline"}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pipeline Control */}
            <Card className="lg:col-span-1 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Pipeline Control</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Select Pipeline</label>
                  <Select value={selectedPipeline} onValueChange={setSelectedPipeline} disabled={loading}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose pipeline..." />
                    </SelectTrigger>
                    <SelectContent>
                      {mockPipelines.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Environment</label>
                  <Select value={environment} onValueChange={(v: any) => setEnvironment(v)} disabled={loading}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dev">Development</SelectItem>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleTriggerPipeline}
                  disabled={loading || !selectedPipeline}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {loading ? "Triggering..." : "Trigger Pipeline"}
                </Button>

                <Button
                  onClick={() => setIsConnected(false)}
                  variant="outline"
                  className="w-full"
                >
                  Disconnect
                </Button>
              </div>
            </Card>

            {/* Available Pipelines */}
            <Card className="lg:col-span-1 p-6">
              <div className="flex items-center gap-2 mb-4">
                <GitBranch className="w-5 h-5 text-purple-600" />
                <h2 className="text-lg font-semibold">Available Pipelines</h2>
              </div>

              <div className="space-y-3">
                {mockPipelines.map((pipeline) => (
                  <div key={pipeline.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{pipeline.name}</span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${getStatusColor(pipeline.status)}`}>
                        {pipeline.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">Last: {pipeline.lastRun}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Execution History */}
            <Card className="lg:col-span-1 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Rocket className="w-5 h-5 text-orange-600" />
                <h2 className="text-lg font-semibold">Recent Executions</h2>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {executionHistory.length > 0 ? (
                  executionHistory.map((exec) => (
                    <div key={exec.id} className="border rounded-lg p-3 bg-slate-50">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{exec.pipeline}</span>
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${getStatusColor(exec.status)}`}>
                          {exec.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">Env: {exec.environment}</p>
                      <p className="text-xs text-slate-600">Started: {exec.startTime}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-slate-500 text-sm">No executions yet</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
