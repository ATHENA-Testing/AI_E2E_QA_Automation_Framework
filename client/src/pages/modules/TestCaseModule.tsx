import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function TestCaseModule() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [testType, setTestType] = useState<"functional" | "ui" | "api" | "mobile" | "performance" | "security">("functional");
  const [steps, setSteps] = useState("");
  const [expectedResults, setExpectedResults] = useState("");

  const createTestCase = trpc.testCase.createTestCase.useMutation();
  const listTestCases = trpc.testCase.listTestCases.useQuery();

  const handleCreate = async () => {
    if (!title || !steps || !expectedResults) {
      toast.error("Please fill in required fields");
      return;
    }
    try {
      await createTestCase.mutateAsync({ title, description, testType, steps, expectedResults });
      toast.success("Test case created successfully");
      setTitle("");
      setDescription("");
      setSteps("");
      setExpectedResults("");
      listTestCases.refetch();
    } catch (error) {
      toast.error("Failed to create test case");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Test Case Authoring</h1>
        <p className="text-gray-600 mt-2">Create and manage AI-powered test cases</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create Test Case</CardTitle>
          <CardDescription>Author a new test case with AI assistance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Title</Label>
            <Input placeholder="Test case title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea placeholder="Test case description" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Test Type</Label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md" value={testType} onChange={(e) => setTestType(e.target.value as any)}>
              <option value="functional">Functional</option>
              <option value="ui">UI</option>
              <option value="api">API</option>
              <option value="mobile">Mobile</option>
              <option value="performance">Performance</option>
              <option value="security">Security</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Steps</Label>
            <Textarea placeholder="Test steps..." value={steps} onChange={(e) => setSteps(e.target.value)} rows={4} />
          </div>
          <div className="space-y-2">
            <Label>Expected Results</Label>
            <Textarea placeholder="Expected results..." value={expectedResults} onChange={(e) => setExpectedResults(e.target.value)} rows={4} />
          </div>
          <Button onClick={handleCreate} disabled={createTestCase.isPending}>
            {createTestCase.isPending ? "Creating..." : "Create Test Case"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Test Cases</CardTitle>
          <CardDescription>Your created test cases</CardDescription>
        </CardHeader>
        <CardContent>
          {listTestCases.isLoading ? (
            <p>Loading...</p>
          ) : listTestCases.data && listTestCases.data.length > 0 ? (
            <div className="space-y-2">
              {listTestCases.data.map((tc, idx) => (
                <div key={idx} className="p-3 border rounded-lg">
                  <h3 className="font-semibold">{tc.title}</h3>
                  <p className="text-sm text-gray-600">{tc.testType}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No test cases yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
