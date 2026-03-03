import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function EmbeddingModule() {
  const [query, setQuery] = useState("");
  const [documentName, setDocumentName] = useState("");
  const [documentContent, setDocumentContent] = useState("");
  const [documentType, setDocumentType] = useState<"requirement" | "user_story" | "epic" | "custom">("custom");

  const listEmbeddings = trpc.embedding.listEmbeddings.useQuery();
  const createEmbedding = trpc.embedding.createEmbedding.useMutation();
  const queryRAG = trpc.embedding.queryRAG.useMutation();

  const handleCreateEmbedding = async () => {
    if (!documentName || !documentContent) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await createEmbedding.mutateAsync({
        documentId: `doc-${Date.now()}`,
        documentName,
        content: documentContent,
        embedding: JSON.stringify(Array(384).fill(0)), // Placeholder embedding
        documentType,
        source: "manual",
      });
      toast.success("Embedding created successfully");
      setDocumentName("");
      setDocumentContent("");
      listEmbeddings.refetch();
    } catch (error) {
      toast.error("Failed to create embedding");
    }
  };

  const handleRAGQuery = async () => {
    if (!query) {
      toast.error("Please enter a query");
      return;
    }

    try {
      const result = await queryRAG.mutateAsync({ query });
      toast.success("RAG query executed successfully");
    } catch (error) {
      toast.error("Failed to execute RAG query");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Embedding & RAG System</h1>
        <p className="text-gray-600 mt-2">Manage knowledge base embeddings and perform semantic searches</p>
      </div>

      <Tabs defaultValue="embeddings" className="w-full">
        <TabsList>
          <TabsTrigger value="embeddings">Knowledge Base</TabsTrigger>
          <TabsTrigger value="rag">RAG Query</TabsTrigger>
        </TabsList>

        <TabsContent value="embeddings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create Embedding</CardTitle>
              <CardDescription>Add new documents to your knowledge base</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Document Name</Label>
                <Input
                  placeholder="e.g., Login Feature Requirements"
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Document Type</Label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value as any)}
                >
                  <option value="requirement">Requirement</option>
                  <option value="user_story">User Story</option>
                  <option value="epic">Epic</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Content</Label>
                <Textarea
                  placeholder="Enter document content..."
                  value={documentContent}
                  onChange={(e) => setDocumentContent(e.target.value)}
                  rows={6}
                />
              </div>
              <Button onClick={handleCreateEmbedding} disabled={createEmbedding.isPending}>
                {createEmbedding.isPending ? "Creating..." : "Create Embedding"}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Knowledge Base</CardTitle>
              <CardDescription>Your stored embeddings and documents</CardDescription>
            </CardHeader>
            <CardContent>
              {listEmbeddings.isLoading ? (
                <p>Loading embeddings...</p>
              ) : listEmbeddings.data && listEmbeddings.data.length > 0 ? (
                <div className="space-y-2">
                  {listEmbeddings.data.map((embedding, idx) => (
                    <div key={idx} className="p-3 border rounded-lg">
                      <h3 className="font-semibold">{embedding.documentName}</h3>
                      <p className="text-sm text-gray-600">{embedding.documentType}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No embeddings yet. Create one to get started.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rag" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Semantic Search (RAG)</CardTitle>
              <CardDescription>Query your knowledge base using natural language</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Query</Label>
                <Textarea
                  placeholder="Ask a question about your requirements..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  rows={4}
                />
              </div>
              <Button onClick={handleRAGQuery} disabled={queryRAG.isPending}>
                {queryRAG.isPending ? "Searching..." : "Execute Query"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
