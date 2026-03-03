import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function ReportModule() {
  const [executionRecordId, setExecutionRecordId] = useState("");
  const [formats, setFormats] = useState<string[]>(["html"]);

  const generateReport = trpc.report.generateReport.useMutation();
  const getReports = trpc.report.getReports.useQuery();

  const handleToggleFormat = (format: string) => {
    setFormats((prev) => (prev.includes(format) ? prev.filter((f) => f !== format) : [...prev, format]));
  };

  const handleGenerate = async () => {
    if (!executionRecordId) {
      toast.error("Please enter an execution record ID");
      return;
    }
    try {
      await generateReport.mutateAsync({
        executionRecordId: parseInt(executionRecordId),
        formats: formats as any,
      });
      toast.success("Reports generated successfully");
      getReports.refetch();
    } catch (error) {
      toast.error("Failed to generate reports");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Report Generation</h1>
        <p className="text-gray-600 mt-2">Generate comprehensive execution reports</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Report</CardTitle>
          <CardDescription>Create reports in multiple formats</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Execution Record ID</Label>
            <Input type="number" placeholder="Enter execution ID" value={executionRecordId} onChange={(e) => setExecutionRecordId(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Report Formats</Label>
            <div className="space-y-2">
              {["html", "pdf", "json", "xml", "csv"].map((format) => (
                <label key={format} className="flex items-center">
                  <input type="checkbox" checked={formats.includes(format)} onChange={() => handleToggleFormat(format)} className="mr-2" />
                  {format.toUpperCase()}
                </label>
              ))}
            </div>
          </div>
          <Button onClick={handleGenerate} disabled={generateReport.isPending}>
            {generateReport.isPending ? "Generating..." : "Generate Reports"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
