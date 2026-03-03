import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function ExecutionModule() {
  const [testScriptId, setTestScriptId] = useState("");

  const executeScript = trpc.execution.executeScript.useMutation();
  const getExecutionHistory = trpc.execution.getExecutionHistory.useQuery();

  const handleExecute = async () => {
    if (!testScriptId) {
      toast.error("Please enter a test script ID");
      return;
    }
    try {
      await executeScript.mutateAsync({ testScriptId: parseInt(testScriptId) });
      toast.success("Script execution started");
      getExecutionHistory.refetch();
    } catch (error) {
      toast.error("Failed to execute script");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Script Execution</h1>
        <p className="text-gray-600 mt-2">Execute and monitor test scripts</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Execute Script</CardTitle>
          <CardDescription>Run a test script with real-time monitoring</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Test Script ID</Label>
            <Input type="number" placeholder="Enter script ID" value={testScriptId} onChange={(e) => setTestScriptId(e.target.value)} />
          </div>
          <Button onClick={handleExecute} disabled={executeScript.isPending}>
            {executeScript.isPending ? "Executing..." : "Execute Script"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Execution History</CardTitle>
          <CardDescription>Recent script executions</CardDescription>
        </CardHeader>
        <CardContent>
          {getExecutionHistory.isLoading ? (
            <p>Loading...</p>
          ) : getExecutionHistory.data && getExecutionHistory.data.length > 0 ? (
            <div className="space-y-2">
              {getExecutionHistory.data.map((record, idx) => (
                <div key={idx} className="p-3 border rounded-lg">
                  <p className="font-semibold">Status: {record.executionStatus}</p>
                  <p className="text-sm text-gray-600">Passed: {record.passedTests}/{record.totalTests}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No executions yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
