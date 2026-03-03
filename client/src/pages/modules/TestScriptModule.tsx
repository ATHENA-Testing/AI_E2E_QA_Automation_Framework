import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function TestScriptModule() {
  const [testCaseId, setTestCaseId] = useState("");
  const [title, setTitle] = useState("");
  const [framework, setFramework] = useState<"selenium" | "playwright" | "cypress" | "testcafe" | "robot_framework" | "pytest" | "rest_assured" | "postman" | "appium">("selenium");
  const [scriptContent, setScriptContent] = useState("");

  const createTestScript = trpc.testScript.createTestScript.useMutation();
  const listTestScripts = trpc.testScript.listTestScripts.useQuery();

  const handleCreate = async () => {
    if (!testCaseId || !title || !scriptContent) {
      toast.error("Please fill in required fields");
      return;
    }
    try {
      await createTestScript.mutateAsync({
        testCaseId: parseInt(testCaseId),
        title,
        framework,
        scriptContent,
      });
      toast.success("Test script created successfully");
      setTestCaseId("");
      setTitle("");
      setScriptContent("");
      listTestScripts.refetch();
    } catch (error) {
      toast.error("Failed to create test script");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Test Script Generation</h1>
        <p className="text-gray-600 mt-2">Generate automation scripts from test cases</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create Test Script</CardTitle>
          <CardDescription>Generate a test script from a test case</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Test Case ID</Label>
            <Input type="number" placeholder="Test case ID" value={testCaseId} onChange={(e) => setTestCaseId(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Title</Label>
            <Input placeholder="Script title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Framework</Label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md" value={framework} onChange={(e) => setFramework(e.target.value as any)}>
              <option value="selenium">Selenium</option>
              <option value="playwright">Playwright</option>
              <option value="cypress">Cypress</option>
              <option value="testcafe">TestCafe</option>
              <option value="robot_framework">Robot Framework</option>
              <option value="pytest">Pytest</option>
              <option value="rest_assured">REST Assured</option>
              <option value="postman">Postman</option>
              <option value="appium">Appium</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Script Content</Label>
            <Textarea placeholder="Script code..." value={scriptContent} onChange={(e) => setScriptContent(e.target.value)} rows={6} />
          </div>
          <Button onClick={handleCreate} disabled={createTestScript.isPending}>
            {createTestScript.isPending ? "Creating..." : "Create Script"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Test Scripts</CardTitle>
          <CardDescription>Your generated test scripts</CardDescription>
        </CardHeader>
        <CardContent>
          {listTestScripts.isLoading ? (
            <p>Loading...</p>
          ) : listTestScripts.data && listTestScripts.data.length > 0 ? (
            <div className="space-y-2">
              {listTestScripts.data.map((ts, idx) => (
                <div key={idx} className="p-3 border rounded-lg">
                  <h3 className="font-semibold">{ts.title}</h3>
                  <p className="text-sm text-gray-600">{ts.framework}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No scripts yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
