import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Copy, Loader2, CheckCircle, AlertCircle, Zap } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface GeneratedPrompt {
  id: number;
  requirement: string;
  prompt: string;
  expertise: string;
  createdAt: string;
}

export default function PromptModule() {
  const [requirement, setRequirement] = useState("");
  const [context, setContext] = useState("");
  const [expertise, setExpertise] = useState("QA Expert with 20+ years experience");
  const [loading, setLoading] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<GeneratedPrompt[]>([
    {
      id: 1,
      requirement: "ATM Money Withdrawal",
      prompt:
        "As a QA Expert with 20+ years experience, analyze the ATM withdrawal requirement and generate comprehensive test scenarios...",
      expertise: "QA Expert with 20+ years experience",
      createdAt: "2026-03-03T10:00:00Z",
    },
  ]);

  const handleGeneratePrompt = async () => {
    if (!requirement.trim()) {
      alert("Please enter a requirement");
      return;
    }

    setLoading(true);
    setGeneratedPrompt("");

    try {
      // Mock Ollama LLM call
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockPrompt = `As a ${expertise}, analyze the following requirement and generate comprehensive test scenarios:

**Requirement:** ${requirement}

${context ? `**Additional Context:** ${context}` : ""}

**Analysis & Test Scenarios:**

1. **Functional Test Scenarios**
   - Verify core functionality works as expected
   - Test all user workflows
   - Validate business logic implementation

2. **Edge Cases & Boundary Conditions**
   - Test minimum and maximum values
   - Test with empty/null inputs
   - Test with special characters and unicode

3. **Error Handling Scenarios**
   - Test error messages clarity
   - Verify graceful degradation
   - Test recovery mechanisms

4. **Performance Considerations**
   - Test response times under load
   - Verify resource utilization
   - Test scalability limits

5. **Security Implications**
   - Test authentication mechanisms
   - Verify authorization controls
   - Test data encryption and protection

**Recommended Test Cases:**
- TC-001: Happy path scenario
- TC-002: Invalid input handling
- TC-003: Boundary value testing
- TC-004: Performance under load
- TC-005: Security validation

**Test Data Requirements:**
- Valid and invalid test data sets
- Edge case data samples
- Performance test data volumes

**Expected Outcomes:**
- All test cases should pass
- No security vulnerabilities
- Performance meets SLA requirements
- Error handling is graceful`;

      setGeneratedPrompt(mockPrompt);

      // Add to history
      const newPrompt: GeneratedPrompt = {
        id: history.length + 1,
        requirement,
        prompt: mockPrompt,
        expertise,
        createdAt: new Date().toISOString(),
      };
      setHistory([newPrompt, ...history]);
    } catch (error) {
      console.error("Generation error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Prompt Generation</h1>
        <p className="text-slate-600">Generate professional QA prompts using Ollama LLM</p>
      </div>

      <Tabs defaultValue="generate" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="generate">Generate Prompt</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Generate Tab */}
        <TabsContent value="generate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create QA Prompt</CardTitle>
              <CardDescription>
                Powered by Ollama LLM (Llama 3.1 8B)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">
                  Requirement
                </label>
                <Textarea
                  placeholder="Describe the requirement or feature to test..."
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">
                  Additional Context (Optional)
                </label>
                <Textarea
                  placeholder="Add any additional context or constraints..."
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">
                  Expertise Level
                </label>
                <select
                  value={expertise}
                  onChange={(e) => setExpertise(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white text-slate-900"
                >
                  <option>QA Expert with 20+ years experience</option>
                  <option>Senior QA Engineer</option>
                  <option>QA Automation Specialist</option>
                  <option>Test Architect</option>
                  <option>QA Lead</option>
                </select>
              </div>

              <Button
                onClick={handleGeneratePrompt}
                disabled={loading || !requirement.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating with Ollama...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Generate Prompt
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Generated Prompt Display */}
          {generatedPrompt && (
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Generated Prompt</CardTitle>
                  <Button
                    onClick={handleCopyPrompt}
                    size="sm"
                    variant="outline"
                    className="gap-2"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-white p-4 rounded-lg border border-slate-200 max-h-[400px] overflow-y-auto">
                  <pre className="text-sm text-slate-700 whitespace-pre-wrap font-mono">
                    {generatedPrompt}
                  </pre>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm">
                    Use in Test Case
                  </Button>
                  <Button variant="outline" size="sm">
                    Save to Knowledge Base
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Prompt History</CardTitle>
              <CardDescription>
                Previously generated prompts ({history.length})
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 mb-1">
                          {item.requirement}
                        </h4>
                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            {item.expertise}
                          </Badge>
                          <span className="text-xs text-slate-500">
                            {new Date(item.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                      {item.prompt}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setGeneratedPrompt(item.prompt)}
                      >
                        View Full
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          navigator.clipboard.writeText(item.prompt);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        }}
                      >
                        Copy
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Info Card */}
      <Alert className="bg-blue-50 border-blue-200">
        <AlertCircle className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-700">
          Prompts are generated using Ollama LLM (Llama 3.1 8B) running locally. All prompts are saved to your knowledge base for future reference.
        </AlertDescription>
      </Alert>
    </div>
  );
}
