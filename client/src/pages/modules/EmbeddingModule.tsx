import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface EmbeddedDocument {
  id: number;
  name: string;
  type: string;
  source: string;
  chunkCount: number;
  createdAt: string;
}

export default function EmbeddingModule() {
  const [textInput, setTextInput] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [documents, setDocuments] = useState<EmbeddedDocument[]>([
    {
      id: 1,
      name: "ATM Withdrawal Requirements",
      type: "requirement",
      source: "manual",
      chunkCount: 5,
      createdAt: "2026-03-03T10:30:00Z",
    },
  ]);

  const [jiraConfig, setJiraConfig] = useState({
    instanceUrl: "",
    email: "",
    projectKey: "",
    apiToken: "",
    connected: false,
  });

  const [showJiraForm, setShowJiraForm] = useState(false);

  const handleTextEmbedding = async () => {
    if (!textInput.trim()) {
      setError("Please enter text to embed");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      const newDoc: EmbeddedDocument = {
        id: documents.length + 1,
        name: textInput.substring(0, 50) + "...",
        type: "custom",
        source: "manual",
        chunkCount: Math.ceil(textInput.length / 500),
        createdAt: new Date().toISOString(),
      };

      setDocuments([...documents, newDoc]);
      setTextInput("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Failed to embed text. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"].includes(file.type)) {
      setError("Only PDF, DOCX, and TXT files are supported");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newDoc: EmbeddedDocument = {
        id: documents.length + 1,
        name: file.name,
        type: "requirement",
        source: "upload",
        chunkCount: Math.ceil(file.size / 1000),
        createdAt: new Date().toISOString(),
      };

      setDocuments([...documents, newDoc]);
      setUploadedFile(null);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Failed to upload file. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleJiraConnect = async () => {
    if (!jiraConfig.instanceUrl || !jiraConfig.email || !jiraConfig.projectKey || !jiraConfig.apiToken) {
      setError("Please fill all JIRA fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      setJiraConfig({ ...jiraConfig, connected: true });
      setShowJiraForm(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);

      // Mock: Add JIRA stories to documents
      const jiraStories: EmbeddedDocument[] = [
        {
          id: documents.length + 1,
          name: "ATM-1: Withdraw money from ATM",
          type: "user_story",
          source: "jira",
          chunkCount: 2,
          createdAt: new Date().toISOString(),
        },
        {
          id: documents.length + 2,
          name: "ATM-2: Validate PIN before withdrawal",
          type: "user_story",
          source: "jira",
          chunkCount: 2,
          createdAt: new Date().toISOString(),
        },
      ];

      setDocuments([...documents, ...jiraStories]);
    } catch (err) {
      setError("Failed to connect to JIRA. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Embedding Section</h1>
        <p className="text-slate-600">Upload documents and embed them for RAG-based querying</p>
      </div>

      {error && (
        <Alert className="bg-red-50 border-red-200">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-700">{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="bg-green-50 border-green-200">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">Successfully embedded document!</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="text" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="text">Text Input</TabsTrigger>
          <TabsTrigger value="file">File Upload</TabsTrigger>
          <TabsTrigger value="jira">JIRA Integration</TabsTrigger>
        </TabsList>

        {/* Text Input Tab */}
        <TabsContent value="text" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Embed Text Content</CardTitle>
              <CardDescription>Paste requirement text or specifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Paste your requirement text here..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="min-h-[200px]"
              />
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">
                  {textInput.length} characters
                </span>
                <Button
                  onClick={handleTextEmbedding}
                  disabled={loading || !textInput.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Embed Text
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* File Upload Tab */}
        <TabsContent value="file" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upload Document</CardTitle>
              <CardDescription>Support PDF, DOCX, and TXT files</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                <Upload className="w-12 h-12 mx-auto text-slate-400 mb-3" />
                <p className="text-slate-600 mb-2">Drag and drop your file here</p>
                <p className="text-sm text-slate-500 mb-4">or</p>
                <Input
                  type="file"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileUpload}
                  disabled={loading}
                  className="hidden"
                  id="file-upload"
                />
                <Button
                  onClick={() => document.getElementById("file-upload")?.click()}
                  variant="outline"
                  disabled={loading}
                >
                  Select File
                </Button>
              </div>
              {uploadedFile && (
                <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-900">{uploadedFile.name}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* JIRA Integration Tab */}
        <TabsContent value="jira" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>JIRA Integration</CardTitle>
              <CardDescription>Connect to JIRA and embed user stories</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {jiraConfig.connected ? (
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-900">Connected to JIRA</span>
                  </div>
                  <div className="text-sm text-green-800 space-y-1">
                    <p><strong>Instance:</strong> {jiraConfig.instanceUrl}</p>
                    <p><strong>Project:</strong> {jiraConfig.projectKey}</p>
                    <p><strong>Email:</strong> {jiraConfig.email}</p>
                  </div>
                  <Button
                    onClick={() => setShowJiraForm(true)}
                    variant="outline"
                    className="mt-4"
                  >
                    Reconfigure
                  </Button>
                </div>
              ) : null}

              {!jiraConfig.connected || showJiraForm ? (
                <div className="space-y-4">
                  <Input
                    placeholder="JIRA Instance URL (e.g., https://jira.example.com)"
                    value={jiraConfig.instanceUrl}
                    onChange={(e) => setJiraConfig({ ...jiraConfig, instanceUrl: e.target.value })}
                  />
                  <Input
                    placeholder="Email"
                    type="email"
                    value={jiraConfig.email}
                    onChange={(e) => setJiraConfig({ ...jiraConfig, email: e.target.value })}
                  />
                  <Input
                    placeholder="Project Key (e.g., ATM)"
                    value={jiraConfig.projectKey}
                    onChange={(e) => setJiraConfig({ ...jiraConfig, projectKey: e.target.value })}
                  />
                  <Input
                    placeholder="API Token"
                    type="password"
                    value={jiraConfig.apiToken}
                    onChange={(e) => setJiraConfig({ ...jiraConfig, apiToken: e.target.value })}
                  />
                  <Button
                    onClick={handleJiraConnect}
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Connect to JIRA
                  </Button>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Embedded Documents List */}
      <Card>
        <CardHeader>
          <CardTitle>Embedded Documents ({documents.length})</CardTitle>
          <CardDescription>Knowledge base for RAG queries</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-start justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4 text-slate-500" />
                    <h4 className="font-semibold text-slate-900">{doc.name}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {doc.type}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {doc.source}
                    </Badge>
                    <span className="text-xs text-slate-500">
                      {doc.chunkCount} chunks
                    </span>
                  </div>
                </div>
                <span className="text-xs text-slate-500">
                  {new Date(doc.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
