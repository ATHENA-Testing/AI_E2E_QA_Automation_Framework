import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, Loader2, CheckCircle, AlertCircle, Plus, Edit2 } from "lucide-react";

interface TestCase {
  id: number;
  title: string;
  description: string;
  testType: string;
  complexity: string;
  steps: string;
  expectedResults: string;
  preconditions: string;
  acceptanceCriteria: string[];
  status: string;
  createdAt: string;
}

export default function TestCaseModule() {
  const [requirement, setRequirement] = useState("");
  const [testType, setTestType] = useState("functional");
  const [complexity, setComplexity] = useState("intermediate");
  const [count, setCount] = useState([5]);
  const [jiraIssue, setJiraIssue] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedCases, setGeneratedCases] = useState<TestCase[]>([
    {
      id: 1,
      title: "TC-001: Verify successful ATM withdrawal",
      description: "Test successful money withdrawal from ATM",
      testType: "functional",
      complexity: "beginner",
      steps:
        "1. Insert card\n2. Enter PIN\n3. Select withdrawal\n4. Enter amount\n5. Confirm transaction",
      expectedResults: "Money dispensed, receipt printed, card returned",
      preconditions: "Card should be valid, account should have sufficient balance",
      acceptanceCriteria: [
        "Correct amount dispensed",
        "Receipt printed",
        "Card returned",
        "Transaction logged",
      ],
      status: "draft",
      createdAt: "2026-03-03T10:00:00Z",
    },
  ]);

  const [editingCase, setEditingCase] = useState<TestCase | null>(null);
  const [selectedCases, setSelectedCases] = useState<number[]>([]);

  const handleGenerateTestCases = async () => {
    if (!requirement.trim()) {
      alert("Please enter a requirement");
      return;
    }

    setLoading(true);

    try {
      // Mock Ollama LLM call
      await new Promise(resolve => setTimeout(resolve, 2500));

      const newCases: TestCase[] = [];
      for (let i = 0; i < count[0]; i++) {
        newCases.push({
          id: generatedCases.length + i + 1,
          title: `TC-${String(generatedCases.length + i + 1).padStart(3, "0")}: ${requirement.substring(0, 40)}...`,
          description: `Test case for: ${requirement}`,
          testType,
          complexity,
          steps: `Step 1: Setup\nStep 2: Execute action\nStep 3: Verify result\nStep 4: Cleanup`,
          expectedResults: "Test should pass with expected behavior",
          preconditions: "System should be in ready state",
          acceptanceCriteria: [
            "Requirement is met",
            "No errors occur",
            "Performance is acceptable",
          ],
          status: "draft",
          createdAt: new Date().toISOString(),
        });
      }

      setGeneratedCases([...newCases, ...generatedCases]);
      setRequirement("");
      setCount([5]);
    } catch (error) {
      console.error("Generation error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFinalizeCase = (id: number) => {
    setGeneratedCases(
      generatedCases.map((tc) =>
        tc.id === id ? { ...tc, status: "finalized" } : tc
      )
    );
  };

  const handleDeleteCase = (id: number) => {
    setGeneratedCases(generatedCases.filter((tc) => tc.id !== id));
  };

  const handleDownloadCases = () => {
    const casesToDownload = selectedCases.length > 0
      ? generatedCases.filter((tc) => selectedCases.includes(tc.id))
      : generatedCases;

    // Create JSON file
    const jsonContent = JSON.stringify(casesToDownload, null, 2);
    const jsonBlob = new Blob([jsonContent], { type: "application/json" });
    const jsonUrl = URL.createObjectURL(jsonBlob);
    const jsonLink = document.createElement("a");
    jsonLink.href = jsonUrl;
    jsonLink.download = "test-cases.json";
    jsonLink.click();

    // Create TXT file
    const txtContent = casesToDownload
      .map(
        (tc) =>
          `Title: ${tc.title}\nDescription: ${tc.description}\nSteps: ${tc.steps}\nExpected Results: ${tc.expectedResults}\n---`
      )
      .join("\n\n");
    const txtBlob = new Blob([txtContent], { type: "text/plain" });
    const txtUrl = URL.createObjectURL(txtBlob);
    const txtLink = document.createElement("a");
    txtLink.href = txtUrl;
    txtLink.download = "test-cases.txt";
    txtLink.click();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Test Case Authoring</h1>
        <p className="text-slate-600">AI-driven test case generation with acceptance criteria mapping</p>
      </div>

      <Tabs defaultValue="generate" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="generate">Generate Test Cases</TabsTrigger>
          <TabsTrigger value="manage">Manage Cases</TabsTrigger>
        </TabsList>

        {/* Generate Tab */}
        <TabsContent value="generate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generate Test Cases</CardTitle>
              <CardDescription>
                Powered by Ollama LLM for intelligent test case creation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">
                  Requirement
                </label>
                <Textarea
                  placeholder="Describe the requirement or user story..."
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">
                    Test Type
                  </label>
                  <select
                    value={testType}
                    onChange={(e) => setTestType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white text-slate-900"
                  >
                    <option value="functional">Functional</option>
                    <option value="ui">UI</option>
                    <option value="api">API</option>
                    <option value="mobile">Mobile</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">
                    Complexity Level
                  </label>
                  <select
                    value={complexity}
                    onChange={(e) => setComplexity(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white text-slate-900"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">
                  Number of Test Cases: {count[0]}
                </label>
                <Slider
                  value={count}
                  onValueChange={setCount}
                  min={1}
                  max={20}
                  step={1}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">
                  JIRA Issue Key (Optional)
                </label>
                <Input
                  placeholder="e.g., ATM-1"
                  value={jiraIssue}
                  onChange={(e) => setJiraIssue(e.target.value)}
                />
              </div>

              <Button
                onClick={handleGenerateTestCases}
                disabled={loading || !requirement.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Test Cases...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Generate {count[0]} Test Cases
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Manage Tab */}
        <TabsContent value="manage" className="space-y-4">
          {generatedCases.length > 0 && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    {selectedCases.length > 0
                      ? `${selectedCases.length} selected`
                      : `Total: ${generatedCases.length} test cases`}
                  </span>
                  <Button
                    onClick={handleDownloadCases}
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download (JSON + TXT)
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {generatedCases.map((testCase) => (
              <Card key={testCase.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-start gap-4">
                      <Checkbox
                        checked={selectedCases.includes(testCase.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedCases([...selectedCases, testCase.id]);
                          } else {
                            setSelectedCases(
                              selectedCases.filter((id) => id !== testCase.id)
                            );
                          }
                        }}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 mb-2">
                          {testCase.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline">{testCase.testType}</Badge>
                          <Badge variant="outline">{testCase.complexity}</Badge>
                          <Badge
                            className={
                              testCase.status === "finalized"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }
                          >
                            {testCase.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 mb-3">
                          {testCase.description}
                        </p>
                        <div className="bg-slate-50 p-3 rounded text-sm text-slate-700 mb-3 max-h-[100px] overflow-y-auto">
                          <strong>Steps:</strong> {testCase.steps}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-3 border-t border-slate-200">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setEditingCase(testCase)}
                      >
                        <Edit2 className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleFinalizeCase(testCase.id)
                        }
                        disabled={testCase.status === "finalized"}
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Finalize
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteCase(testCase.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Traceability Matrix Info */}
      <Alert className="bg-blue-50 border-blue-200">
        <AlertCircle className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-700">
          All generated test cases are automatically mapped to requirements and tracked in the traceability matrix for compliance reporting.
        </AlertDescription>
      </Alert>
    </div>
  );
}
