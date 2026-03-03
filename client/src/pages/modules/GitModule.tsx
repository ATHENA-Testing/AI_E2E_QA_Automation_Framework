import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function GitModule() {
  const [repoUrl, setRepoUrl] = useState("");
  const [branch, setBranch] = useState("main");
  const [accessToken, setAccessToken] = useState("");

  const configureRepository = trpc.git.configureRepository.useMutation();
  const getRepositories = trpc.git.getRepositories.useQuery();

  const handleConfigure = async () => {
    if (!repoUrl || !accessToken) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      await configureRepository.mutateAsync({ repositoryUrl: repoUrl, branch, accessToken });
      toast.success("Repository configured successfully");
      getRepositories.refetch();
    } catch (error) {
      toast.error("Failed to configure repository");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Git Integration</h1>
        <p className="text-gray-600 mt-2">Manage your Git repositories</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Configure Repository</CardTitle>
          <CardDescription>Add a new Git repository</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Repository URL</Label>
            <Input placeholder="https://github.com/user/repo.git" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Branch</Label>
            <Input placeholder="main" value={branch} onChange={(e) => setBranch(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Access Token</Label>
            <Input type="password" placeholder="Your access token" value={accessToken} onChange={(e) => setAccessToken(e.target.value)} />
          </div>
          <Button onClick={handleConfigure} disabled={configureRepository.isPending}>
            {configureRepository.isPending ? "Configuring..." : "Configure Repository"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Repositories</CardTitle>
          <CardDescription>Your configured repositories</CardDescription>
        </CardHeader>
        <CardContent>
          {getRepositories.isLoading ? (
            <p>Loading...</p>
          ) : getRepositories.data && getRepositories.data.length > 0 ? (
            <div className="space-y-2">
              {getRepositories.data.map((repo, idx) => (
                <div key={idx} className="p-3 border rounded-lg">
                  <h3 className="font-semibold">{repo.repositoryUrl}</h3>
                  <p className="text-sm text-gray-600">Branch: {repo.branch}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No repositories configured</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
