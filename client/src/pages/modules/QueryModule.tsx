import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Search, Loader2, AlertCircle, CheckCircle, ChevronDown } from "lucide-react";

interface SearchResult {
  id: number;
  documentName: string;
  content: string;
  relevance: number;
  source: string;
  documentType: string;
}

export default function QueryModule() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searched, setSearched] = useState(false);
  const [expandedResult, setExpandedResult] = useState<number | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      // Mock API call to RAG
      await new Promise(resolve => setTimeout(resolve, 1500));

      const mockResults: SearchResult[] = [
        {
          id: 1,
          documentName: "ATM Withdrawal Requirements",
          content:
            "The ATM system must allow users to withdraw money using their debit card. The system should validate the PIN, check account balance, and dispense the requested amount. The transaction should be logged for audit purposes.",
          relevance: 0.95,
          source: "manual",
          documentType: "requirement",
        },
        {
          id: 2,
          documentName: "ATM-1: Withdraw money from ATM",
          content:
            "As a bank customer, I want to withdraw money from the ATM so that I can access my funds at any time. The system should support withdrawals in standard denominations and provide receipt confirmation.",
          relevance: 0.87,
          source: "jira",
          documentType: "user_story",
        },
        {
          id: 3,
          documentName: "Security Requirements",
          content:
            "All ATM transactions must be encrypted using AES-256. PIN validation should be performed securely without storing plain text passwords. The system must implement rate limiting to prevent brute force attacks.",
          relevance: 0.72,
          source: "upload",
          documentType: "requirement",
        },
      ];

      setResults(mockResults);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getRelevanceColor = (relevance: number) => {
    if (relevance >= 0.9) return "bg-green-100 text-green-800";
    if (relevance >= 0.7) return "bg-yellow-100 text-yellow-800";
    return "bg-orange-100 text-orange-800";
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case "jira":
        return "bg-blue-100 text-blue-800";
      case "upload":
        return "bg-purple-100 text-purple-800";
      case "manual":
        return "bg-slate-100 text-slate-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Ask Your Query</h1>
        <p className="text-slate-600">Search embedded documents using semantic search (RAG)</p>
      </div>

      {/* Search Form */}
      <Card>
        <CardHeader>
          <CardTitle>Semantic Search</CardTitle>
          <CardDescription>Query your knowledge base with natural language</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Ask a question about your requirements..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={loading || !query.trim()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
              </Button>
            </div>
            <p className="text-sm text-slate-500">
              Example: "How should the ATM validate user PIN?"
            </p>
          </form>
        </CardContent>
      </Card>

      {/* Results */}
      {searched && (
        <div className="space-y-4">
          {loading ? (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-blue-600 mr-2" />
                <span className="text-slate-600">Searching knowledge base...</span>
              </CardContent>
            </Card>
          ) : results.length > 0 ? (
            <>
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-700">
                  Found {results.length} relevant documents
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                {results.map((result) => (
                  <Card
                    key={result.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() =>
                      setExpandedResult(expandedResult === result.id ? null : result.id)
                    }
                  >
                    <CardContent className="pt-6">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-slate-900 mb-2">
                              {result.documentName}
                            </h3>
                            <div className="flex flex-wrap gap-2 mb-3">
                              <Badge className={getSourceColor(result.source)}>
                                {result.source}
                              </Badge>
                              <Badge variant="outline">{result.documentType}</Badge>
                              <Badge className={getRelevanceColor(result.relevance)}>
                                {(result.relevance * 100).toFixed(0)}% Match
                              </Badge>
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-400 transition-transform ${
                              expandedResult === result.id ? "rotate-180" : ""
                            }`}
                          />
                        </div>

                        {expandedResult === result.id && (
                          <div className="pt-3 border-t border-slate-200">
                            <p className="text-slate-700 text-sm leading-relaxed">
                              {result.content}
                            </p>
                            <div className="mt-4 flex gap-2">
                              <Button variant="outline" size="sm">
                                Copy
                              </Button>
                              <Button variant="outline" size="sm">
                                Use in Test Case
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Relevance Guide */}
              <Card className="bg-slate-50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Relevance Guide</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-green-500"></div>
                    <span>90%+ - Highly relevant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-yellow-500"></div>
                    <span>70-89% - Moderately relevant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-orange-500"></div>
                    <span>&lt;70% - Low relevance</span>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Alert className="bg-orange-50 border-orange-200">
              <AlertCircle className="h-4 w-4 text-orange-600" />
              <AlertDescription className="text-orange-700">
                No relevant documents found. Try a different query or embed more documents.
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}

      {/* Tips */}
      {!searched && (
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-sm">Tips for Better Results</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-700 space-y-2">
            <p>• Use specific keywords from your requirements</p>
            <p>• Ask questions in natural language</p>
            <p>• Combine multiple concepts for better context</p>
            <p>• Review relevance scores to find the best matches</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
