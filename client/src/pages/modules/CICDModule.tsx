import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function CICDModule() {
  const [platform, setPlatform] = useState<"github_actions" | "jenkins" | "gitlab_ci" | "circleci">("github_actions");
  const [configName, setConfigName] = useState("");
  const [configContent, setConfigContent] = useState("");

  const createPipeline = trpc.cicd.createPipeline.useMutation();
  const getPipelines = trpc.cicd.getPipelines.useQuery();

  const handleCreate = async () => {
    if (!configName || !configContent) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      await createPipeline.mutateAsync({ platform, configName, configContent });
      toast.success("Pipeline created successfully");
      setConfigName("");
      setConfigContent("");
      getPipelines.refetch();
    } catch (error) {
      toast.error("Failed to create pipeline");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">CI/CD Integration</h1>
        <p className="text-gray-600 mt-2">Configure and manage CI/CD pipelines</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create Pipeline</CardTitle>
          <CardDescription>Set up a new CI/CD pipeline</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Platform</Label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md" value={platform} onChange={(e) => setPlatform(e.target.value as any)}>
              <option value="github_actions">GitHub Actions</option>
              <option value="jenkins">Jenkins</option>
              <option value="gitlab_ci">GitLab CI</option>
              <option value="circleci">CircleCI</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Config Name</Label>
            <Input placeholder="Pipeline name" value={configName} onChange={(e) => setConfigName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Configuration</Label>
            <Textarea placeholder="YAML/Groovy configuration..." value={configContent} onChange={(e) => setConfigContent(e.target.value)} rows={6} />
          </div>
          <Button onClick={handleCreate} disabled={createPipeline.isPending}>
            {createPipeline.isPending ? "Creating..." : "Create Pipeline"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pipelines</CardTitle>
          <CardDescription>Your CI/CD pipelines</CardDescription>
        </CardHeader>
        <CardContent>
          {getPipelines.isLoading ? (
            <p>Loading...</p>
          ) : getPipelines.data && getPipelines.data.length > 0 ? (
            <div className="space-y-2">
              {getPipelines.data.map((pipeline, idx) => (
                <div key={idx} className="p-3 border rounded-lg">
                  <h3 className="font-semibold">{pipeline.configName}</h3>
                  <p className="text-sm text-gray-600">{pipeline.platform}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No pipelines configured</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
