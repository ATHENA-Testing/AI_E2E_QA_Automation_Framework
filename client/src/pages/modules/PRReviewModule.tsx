import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { AlertCircle, CheckCircle, AlertTriangle, Zap } from "lucide-react";

export default function PRReviewModule() {
  const [prNumber, setPrNumber] = useState("");
  const [analysisType, setAnalysisType] = useState<"full" | "security" | "performance" | "style">("full");
  const [reviewGenerated, setReviewGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const mockReviewData = {
    prNumber: 42,
    title: "Implement AI-driven test case generation",
    status: "APPROVED",
    score: 85,
    issues: [
      { type: "security", severity: "high", message: "SQL injection vulnerability in query builder", line: 145 },
      { type: "performance", severity: "medium", message: "Inefficient database query in loop", line: 267 },
      { type: "style", severity: "low", message: "Inconsistent naming convention", line: 89 },
    ],
    recommendations: [
      "Use parameterized queries to prevent SQL injection",
      "Optimize database queries with proper indexing",
      "Follow naming conventions consistently",
      "Add error handling for edge cases",
    ],
  };

  const handleGenerateReview = async () => {
    if (!prNumber.trim()) {
      toast.error("Please enter PR number");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setReviewGenerated(true);
      toast.success("PR review completed!");
    } catch (error) {
      toast.error("Failed to generate review");
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "low":
        return "text-blue-600 bg-blue-50";
      default:
        return "text-slate-600 bg-slate-50";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertCircle className="w-4 h-4" />;
      case "medium":
        return <AlertTriangle className="w-4 h-4" />;
      case "low":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">AI PR Review</h1>
          <p className="text-slate-600">Automated code review with security and performance analysis</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Review Configuration */}
          <Card className="lg:col-span-1 p-6">
            <h2 className="text-lg font-semibold mb-4">Review Config</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">PR Number</label>
                <Input
                  type="number"
                  placeholder="e.g., 42"
                  value={prNumber}
                  onChange={(e) => setPrNumber(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Analysis Type</label>
                <Select value={analysisType} onValueChange={(v: any) => setAnalysisType(v)} disabled={loading}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full">Full Analysis</SelectItem>
                    <SelectItem value="security">Security Only</SelectItem>
                    <SelectItem value="performance">Performance Only</SelectItem>
                    <SelectItem value="style">Style Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerateReview}
                disabled={loading || !prNumber.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? "Analyzing..." : "Start Review"}
              </Button>
            </div>
          </Card>

          {/* Review Results */}
          {reviewGenerated && (
            <div className="lg:col-span-3 space-y-6">
              {/* Summary */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                  <p className="text-sm text-slate-600">PR Number</p>
                  <p className="text-2xl font-bold text-purple-600">#{mockReviewData.prNumber}</p>
                </Card>
                <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
                  <p className="text-sm text-slate-600">Status</p>
                  <p className="text-2xl font-bold text-green-600">{mockReviewData.status}</p>
                </Card>
                <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                  <p className="text-sm text-slate-600">Score</p>
                  <p className="text-2xl font-bold text-blue-600">{mockReviewData.score}/100</p>
                </Card>
              </div>

              {/* Issues */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  <h3 className="text-lg font-semibold">Issues Found</h3>
                </div>

                <div className="space-y-3">
                  {mockReviewData.issues.map((issue, idx) => (
                    <div key={idx} className={`p-4 rounded-lg flex items-start gap-3 ${getSeverityColor(issue.severity)}`}>
                      <div className="mt-1">{getSeverityIcon(issue.severity)}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium capitalize">{issue.type}</span>
                          <span className="text-xs font-semibold uppercase">{issue.severity}</span>
                        </div>
                        <p className="text-sm">{issue.message}</p>
                        <p className="text-xs mt-1">Line {issue.line}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recommendations */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Recommendations</h3>

                <ul className="space-y-2">
                  {mockReviewData.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{rec}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex gap-3">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">Approve</Button>
                  <Button variant="outline" className="flex-1">Request Changes</Button>
                </div>
              </Card>
            </div>
          )}

          {!reviewGenerated && (
            <div className="lg:col-span-3">
              <Card className="p-12 text-center">
                <Zap className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 text-lg">Enter a PR number and start the review</p>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
