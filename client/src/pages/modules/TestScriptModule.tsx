import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Copy, Download } from "lucide-react";

export default function TestScriptModule() {
  const [framework, setFramework] = useState<"selenium" | "playwright" | "cypress">("selenium");
  const [language, setLanguage] = useState<"python" | "javascript" | "java">("python");
  const [testCaseTitle, setTestCaseTitle] = useState("");
  const [testCaseDescription, setTestCaseDescription] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerateScript = async () => {
    if (!testCaseTitle.trim()) {
      toast.error("Please enter test case title");
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      const code = `// Generated ${framework} test script
// Framework: ${framework}
// Language: ${language}
// Test Case: ${testCaseTitle}

${language === "python" ? generatePythonScript(framework) : language === "javascript" ? generateJavaScriptScript(framework) : generateJavaScript(framework)}`;

      setGeneratedCode(code);
      toast.success("Script generated successfully!");
    } catch (error) {
      toast.error("Failed to generate script");
    } finally {
      setLoading(false);
    }
  };

  const generatePythonScript = (fw: string) => {
    if (fw === "selenium") {
      return `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

class TestCase:
    def setup(self):
        self.driver = webdriver.Chrome()
    
    def test_${testCaseTitle.toLowerCase().replace(/\\s+/g, "_")}(self):
        try:
            # Test implementation
            self.driver.get("https://example.com")
            wait = WebDriverWait(self.driver, 10)
            # Add test steps here
            print("Test passed!")
        except Exception as e:
            print(f"Test failed: {e}")
        finally:
            self.driver.quit()`;
    } else if (fw === "playwright") {
      return `from playwright.sync_api import sync_playwright

def test_${testCaseTitle.toLowerCase().replace(/\\s+/g, "_")}():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        
        # Test implementation
        page.goto("https://example.com")
        # Add test steps here
        
        browser.close()`;
    }
    return "";
  };

  const generateJavaScriptScript = (fw: string) => {
    if (fw === "playwright") {
      return `const { chromium } = require('playwright');

async function test${testCaseTitle.replace(/\\s+/g, "")}() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Test implementation
  await page.goto('https://example.com');
  // Add test steps here
  
  await browser.close();
}

test${testCaseTitle.replace(/\\s+/g, "")}();`;
    } else if (fw === "cypress") {
      return `describe('${testCaseTitle}', () => {
  beforeEach(() => {
    cy.visit('https://example.com');
  });

  it('should complete test case', () => {
    // Add test steps here
    cy.get('body').should('exist');
  });
});`;
    }
    return "";
  };

  const generateJavaScript = (fw: string) => {
    return `// Java implementation for ${fw}
public class ${testCaseTitle.replace(/\\s+/g, "")}Test {
  public static void main(String[] args) {
    // Test implementation
    System.out.println("Test execution started");
  }
}`;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    toast.success("Code copied to clipboard!");
  };

  const handleDownloadCode = () => {
    const element = document.createElement("a");
    const file = new Blob([generatedCode], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `test_script_${Date.now()}.${language === "python" ? "py" : "js"}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Script downloaded!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Test Script Generator</h1>
          <p className="text-slate-600">Generate automated test scripts for Selenium, Playwright, and Cypress</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Configuration Panel */}
          <Card className="lg:col-span-1 p-6">
            <h2 className="text-lg font-semibold mb-4">Configuration</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Framework</label>
                <Select value={framework} onValueChange={(v: any) => setFramework(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="selenium">Selenium</SelectItem>
                    <SelectItem value="playwright">Playwright</SelectItem>
                    <SelectItem value="cypress">Cypress</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Language</label>
                <Select value={language} onValueChange={(v: any) => setLanguage(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="python">Python</SelectItem>
                    <SelectItem value="javascript">JavaScript</SelectItem>
                    <SelectItem value="java">Java</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Test Case Title</label>
                <Input
                  placeholder="e.g., User Login Test"
                  value={testCaseTitle}
                  onChange={(e) => setTestCaseTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <Textarea
                  placeholder="Describe the test case..."
                  value={testCaseDescription}
                  onChange={(e) => setTestCaseDescription(e.target.value)}
                  className="h-24"
                />
              </div>

              <Button
                onClick={handleGenerateScript}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? "Generating..." : "Generate Script"}
              </Button>
            </div>
          </Card>

          {/* Code Output Panel */}
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Generated Code</h2>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopyCode}
                  disabled={!generatedCode}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleDownloadCode}
                  disabled={!generatedCode}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>

            {generatedCode ? (
              <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-auto max-h-96 text-sm">
                <code>{generatedCode}</code>
              </pre>
            ) : (
              <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                <p className="text-slate-500">Generated code will appear here</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
