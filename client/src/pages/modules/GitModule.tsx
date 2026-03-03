import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { GitBranch, Upload, GitPullRequest } from "lucide-react";

export default function GitModule() {
  const [provider, setProvider] = useState<"github" | "gitlab" | "bitbucket">("github");
  const [repoUrl, setRepoUrl] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [commitMessage, setCommitMessage] = useState("");
  const [prTitle, setPrTitle] = useState("");
  const [prDescription, setPrDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConnectRepository = async () => {
    if (!repoUrl.trim()) {
      toast.error("Please enter repository URL");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsConnected(true);
      toast.success("Repository connected successfully!");
    } catch (error) {
      toast.error("Failed to connect repository");
    } finally {
      setLoading(false);
    }
  };

  const handleCommitChanges = async () => {
    if (!commitMessage.trim()) {
      toast.error("Please enter commit message");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Changes committed successfully!");
      setCommitMessage("");
    } catch (error) {
      toast.error("Failed to commit changes");
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePullRequest = async () => {
    if (!prTitle.trim()) {
      toast.error("Please enter PR title");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Pull request created successfully!");
      setPrTitle("");
      setPrDescription("");
    } catch (error) {
      toast.error("Failed to create pull request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Git Integration</h1>
          <p className="text-slate-600">Manage repositories and automate git workflows</p>
        </div>

        {!isConnected ? (
          <Card className="p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold mb-6">Connect Repository</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Git Provider</label>
                <Select value={provider} onValueChange={(v: any) => setProvider(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="github">GitHub</SelectItem>
                    <SelectItem value="gitlab">GitLab</SelectItem>
                    <SelectItem value="bitbucket">Bitbucket</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Repository URL</label>
                <Input
                  placeholder="https://github.com/user/repo.git"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                />
              </div>

              <Button
                onClick={handleConnectRepository}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? "Connecting..." : "Connect Repository"}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Repository Info */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <GitBranch className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Repository Info</h2>
              </div>

              <div className="space-y-3 mb-4">
                <div className="bg-slate-50 p-3 rounded">
                  <p className="text-sm text-slate-600">Provider</p>
                  <p className="font-medium capitalize">{provider}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded">
                  <p className="text-sm text-slate-600">Repository</p>
                  <p className="font-medium text-sm break-all">{repoUrl}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded">
                  <p className="text-sm text-slate-600">Status</p>
                  <p className="font-medium text-green-600">Connected</p>
                </div>
              </div>

              <Button
                onClick={() => setIsConnected(false)}
                variant="outline"
                className="w-full"
              >
                Disconnect
              </Button>
            </Card>

            {/* Commit Changes */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Upload className="w-5 h-5 text-green-600" />
                <h2 className="text-lg font-semibold">Commit Changes</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Commit Message</label>
                  <Textarea
                    placeholder="Describe your changes..."
                    value={commitMessage}
                    onChange={(e) => setCommitMessage(e.target.value)}
                    className="h-24"
                  />
                </div>

                <Button
                  onClick={handleCommitChanges}
                  disabled={loading || !commitMessage.trim()}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {loading ? "Committing..." : "Commit & Push"}
                </Button>
              </div>
            </Card>

            {/* Create Pull Request */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center gap-2 mb-4">
                <GitPullRequest className="w-5 h-5 text-purple-600" />
                <h2 className="text-lg font-semibold">Create Pull Request</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">PR Title</label>
                  <Input
                    placeholder="Brief description of changes"
                    value={prTitle}
                    onChange={(e) => setPrTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Target Branch</label>
                  <Select defaultValue="main">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">main</SelectItem>
                      <SelectItem value="develop">develop</SelectItem>
                      <SelectItem value="staging">staging</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                  <Textarea
                    placeholder="Detailed description of changes..."
                    value={prDescription}
                    onChange={(e) => setPrDescription(e.target.value)}
                    className="h-24"
                  />
                </div>

                <Button
                  onClick={handleCreatePullRequest}
                  disabled={loading || !prTitle.trim()}
                  className="md:col-span-2 w-full bg-purple-600 hover:bg-purple-700"
                >
                  {loading ? "Creating PR..." : "Create Pull Request"}
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
