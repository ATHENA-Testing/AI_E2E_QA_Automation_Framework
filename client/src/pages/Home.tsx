import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { 
  Database, 
  Zap, 
  FileText, 
  Code, 
  Play, 
  BarChart3, 
  GitBranch, 
  CheckCircle, 
  Cpu,
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect to dashboard if authenticated
  useEffect(() => {
    if (isAuthenticated && !loading) {
      setLocation("/dashboard");
    }
  }, [isAuthenticated, loading, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Header */}
        <header className="border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold text-gray-900">AI E2E Framework</span>
              </div>
              <Button onClick={() => window.location.href = getLoginUrl()} size="lg">
                Sign In
              </Button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Comprehensive AI-Powered Test Automation Platform
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              From requirement analysis to test execution and reporting, automate your entire testing workflow with AI-powered intelligence.
            </p>
            <Button 
              onClick={() => window.location.href = getLoginUrl()} 
              size="lg"
              className="gap-2"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
            <FeatureCard
              icon={Database}
              title="Embedding & RAG"
              description="Knowledge base management with semantic search"
            />
            <FeatureCard
              icon={Zap}
              title="JIRA Integration"
              description="Sync requirements from JIRA automatically"
            />
            <FeatureCard
              icon={FileText}
              title="Test Cases"
              description="AI-powered test case generation"
            />
            <FeatureCard
              icon={Code}
              title="Test Scripts"
              description="Generate scripts in multiple frameworks"
            />
            <FeatureCard
              icon={Play}
              title="Execution"
              description="Execute tests with real-time feedback"
            />
            <FeatureCard
              icon={BarChart3}
              title="Reports"
              description="Multi-format comprehensive reports"
            />
            <FeatureCard
              icon={GitBranch}
              title="Git Integration"
              description="Version control and repository management"
            />
            <FeatureCard
              icon={CheckCircle}
              title="PR Review"
              description="AI-powered code quality analysis"
            />
            <FeatureCard
              icon={Cpu}
              title="CI/CD"
              description="Automated pipeline integration"
            />
          </div>

          {/* CTA Section */}
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Testing?
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Sign in to access the complete AI E2E Testing Framework and start automating your test workflows today.
            </p>
            <Button 
              onClick={() => window.location.href = getLoginUrl()} 
              size="lg"
              className="gap-2"
            >
              Sign In Now <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t bg-white/50 backdrop-blur-sm mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600">
            <p>AI E2E Testing Framework © 2026. All rights reserved.</p>
          </div>
        </footer>
      </div>
    );
  }

  // If authenticated, this shouldn't render (redirected to dashboard above)
  return null;
}

function FeatureCard({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: any; 
  title: string; 
  description: string;
}) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <Icon className="h-8 w-8 text-primary mb-2" />
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
