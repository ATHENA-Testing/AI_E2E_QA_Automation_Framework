import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Play, Pause, Square } from "lucide-react";

export default function ExecutionModule() {
  const [framework, setFramework] = useState<"selenium" | "playwright" | "cypress">("selenium");
  const [browser, setBrowser] = useState<"chrome" | "firefox" | "safari">("chrome");
  const [headless, setHeadless] = useState(true);
  const [captureScreenshots, setCaptureScreenshots] = useState(true);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionLogs, setExecutionLogs] = useState<string[]>([]);
  const [executionStatus, setExecutionStatus] = useState<"idle" | "running" | "completed" | "failed">("idle");
  const [progress, setProgress] = useState(0);

  const handleStartExecution = async () => {
    setIsExecuting(true);
    setExecutionStatus("running");
    setProgress(0);
    setExecutionLogs([]);

    // Simulate execution
    const logs = [
      "[INFO] Initializing WebDriver...",
      "[INFO] Launching browser: Chrome",
      "[INFO] Navigating to test URL...",
      "[INFO] Executing test steps...",
      "[INFO] Step 1: Login",
      "[PASS] Login successful",
      "[INFO] Step 2: Navigate to dashboard",
      "[PASS] Dashboard loaded",
      "[INFO] Step 3: Verify elements",
      "[PASS] All elements found",
      "[INFO] Capturing screenshot...",
      "[PASS] Screenshot captured",
      "[INFO] Test execution completed",
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setExecutionLogs((prev) => [...prev, logs[i]]);
      setProgress(Math.round(((i + 1) / logs.length) * 100));
    }

    setExecutionStatus("completed");
    setIsExecuting(false);
    toast.success("Execution completed successfully!");
  };

  const handlePauseExecution = () => {
    setIsExecuting(false);
    setExecutionStatus("idle");
    toast.info("Execution paused");
  };

  const handleStopExecution = () => {
    setIsExecuting(false);
    setExecutionStatus("idle");
    setProgress(0);
    setExecutionLogs([]);
    toast.info("Execution stopped");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Script Executor</h1>
          <p className="text-slate-600">Execute automated test scripts and monitor real-time progress</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Configuration Panel */}
          <Card className="lg:col-span-1 p-6">
            <h2 className="text-lg font-semibold mb-4">Execution Config</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Framework</label>
                <Select value={framework} onValueChange={(v: any) => setFramework(v)} disabled={isExecuting}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="selenium">Selenium</SelectItem>
                    <SelectItem value="playwright">Playwright</SelectItem>
                    <SelectItem value="cypress">Cypress</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Browser</label>
                <Select value={browser} onValueChange={(v: any) => setBrowser(v)} disabled={isExecuting}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="chrome">Chrome</SelectItem>
                    <SelectItem value="firefox">Firefox</SelectItem>
                    <SelectItem value="safari">Safari</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="headless"
                    checked={headless}
                    onCheckedChange={(v) => setHeadless(v as boolean)}
                    disabled={isExecuting}
                  />
                  <label htmlFor="headless" className="text-sm text-slate-700">
                    Headless Mode
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="screenshots"
                    checked={captureScreenshots}
                    onCheckedChange={(v) => setCaptureScreenshots(v as boolean)}
                    disabled={isExecuting}
                  />
                  <label htmlFor="screenshots" className="text-sm text-slate-700">
                    Capture Screenshots
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={handleStartExecution}
                  disabled={isExecuting}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Execution
                </Button>

                {isExecuting && (
                  <>
                    <Button
                      onClick={handlePauseExecution}
                      variant="outline"
                      className="w-full"
                    >
                      <Pause className="w-4 h-4 mr-2" />
                      Pause
                    </Button>

                    <Button
                      onClick={handleStopExecution}
                      variant="destructive"
                      className="w-full"
                    >
                      <Square className="w-4 h-4 mr-2" />
                      Stop
                    </Button>
                  </>
                )}
              </div>
            </div>
          </Card>

          {/* Execution Monitor Panel */}
          <Card className="lg:col-span-3 p-6">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold">Execution Monitor</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  executionStatus === "running"
                    ? "bg-blue-100 text-blue-700"
                    : executionStatus === "completed"
                    ? "bg-green-100 text-green-700"
                    : executionStatus === "failed"
                    ? "bg-red-100 text-red-700"
                    : "bg-slate-100 text-slate-700"
                }`}>
                  {executionStatus.charAt(0).toUpperCase() + executionStatus.slice(1)}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-slate-600 mt-1">{progress}% Complete</p>
            </div>

            {/* Execution Logs */}
            <div className="bg-slate-900 text-slate-100 rounded-lg p-4 max-h-96 overflow-y-auto font-mono text-sm">
              {executionLogs.length > 0 ? (
                executionLogs.map((log, idx) => (
                  <div key={idx} className="py-1">
                    {log.includes("[PASS]") ? (
                      <span className="text-green-400">{log}</span>
                    ) : log.includes("[FAIL]") ? (
                      <span className="text-red-400">{log}</span>
                    ) : log.includes("[INFO]") ? (
                      <span className="text-blue-400">{log}</span>
                    ) : (
                      <span>{log}</span>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-slate-500">Logs will appear here during execution...</div>
              )}
            </div>

            {/* Execution Stats */}
            {executionStatus === "completed" && (
              <div className="grid grid-cols-3 gap-4 mt-4">
                <Card className="p-4 bg-green-50">
                  <p className="text-sm text-slate-600">Passed</p>
                  <p className="text-2xl font-bold text-green-600">8</p>
                </Card>
                <Card className="p-4 bg-red-50">
                  <p className="text-sm text-slate-600">Failed</p>
                  <p className="text-2xl font-bold text-red-600">0</p>
                </Card>
                <Card className="p-4 bg-blue-50">
                  <p className="text-sm text-slate-600">Duration</p>
                  <p className="text-2xl font-bold text-blue-600">4.2s</p>
                </Card>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
