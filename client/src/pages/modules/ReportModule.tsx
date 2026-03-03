import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Download, BarChart3, TrendingUp } from "lucide-react";

export default function ReportModule() {
  const [format, setFormat] = useState<"html" | "pdf" | "json" | "csv">("html");
  const [reportGenerated, setReportGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const mockReportData = {
    totalTests: 150,
    passed: 128,
    failed: 15,
    skipped: 7,
    passRate: 85.3,
    duration: "2h 34m",
    executionDate: new Date().toLocaleDateString(),
    testSuites: [
      { name: "Login Tests", total: 25, passed: 23, failed: 2 },
      { name: "Dashboard Tests", total: 40, passed: 38, failed: 2 },
      { name: "API Tests", total: 50, passed: 42, failed: 8 },
      { name: "UI Tests", total: 35, passed: 25, failed: 5 },
    ],
  };

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setReportGenerated(true);
      toast.success(`Report generated in ${format.toUpperCase()} format!`);
    } catch (error) {
      toast.error("Failed to generate report");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = () => {
    const filename = `test-report-${Date.now()}.${format}`;
    toast.success(`Downloading ${filename}...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Execution Reports</h1>
          <p className="text-slate-600">Generate comprehensive test execution reports</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {/* Report Configuration */}
          <Card className="lg:col-span-1 p-6">
            <h2 className="text-lg font-semibold mb-4">Report Config</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Format</label>
                <Select value={format} onValueChange={(v: any) => setFormat(v)} disabled={loading}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="html">HTML</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="json">JSON</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerateReport}
                disabled={loading || reportGenerated}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? "Generating..." : "Generate Report"}
              </Button>

              {reportGenerated && (
                <Button
                  onClick={handleDownloadReport}
                  variant="outline"
                  className="w-full"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              )}
            </div>
          </Card>

          {/* Report Summary */}
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
              <p className="text-sm text-slate-600">Total Tests</p>
              <p className="text-3xl font-bold text-blue-600">{mockReportData.totalTests}</p>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
              <p className="text-sm text-slate-600">Passed</p>
              <p className="text-3xl font-bold text-green-600">{mockReportData.passed}</p>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-red-50 to-red-100">
              <p className="text-sm text-slate-600">Failed</p>
              <p className="text-3xl font-bold text-red-600">{mockReportData.failed}</p>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-yellow-50 to-yellow-100">
              <p className="text-sm text-slate-600">Pass Rate</p>
              <p className="text-3xl font-bold text-yellow-600">{mockReportData.passRate}%</p>
            </Card>
          </div>
        </div>

        {reportGenerated && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Test Suite Breakdown */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Test Suite Breakdown</h2>
              </div>

              <div className="space-y-4">
                {mockReportData.testSuites.map((suite, idx) => (
                  <div key={idx} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-slate-900">{suite.name}</span>
                      <span className="text-sm text-slate-600">
                        {suite.passed}/{suite.total} passed
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${(suite.passed / suite.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Execution Details */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-slate-600" />
                <h2 className="text-lg font-semibold">Execution Details</h2>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Execution Date:</span>
                  <span className="font-medium">{mockReportData.executionDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Duration:</span>
                  <span className="font-medium">{mockReportData.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Environment:</span>
                  <span className="font-medium">Production</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Browser:</span>
                  <span className="font-medium">Chrome 120</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Platform:</span>
                  <span className="font-medium">Linux</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Report Format:</span>
                  <span className="font-medium uppercase">{format}</span>
                </div>
              </div>
            </Card>
          </div>
        )}

        {!reportGenerated && (
          <Card className="p-12 text-center">
            <BarChart3 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">Generate a report to view execution details</p>
          </Card>
        )}
      </div>
    </div>
  );
}
