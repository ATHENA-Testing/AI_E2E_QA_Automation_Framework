import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function JiraModule() {
  const [instanceUrl, setInstanceUrl] = useState("");
  const [apiToken, setApiToken] = useState("");
  const [email, setEmail] = useState("");
  const [projectKey, setProjectKey] = useState("");

  const configureJira = trpc.jira.configureJira.useMutation();
  const getJiraConfig = trpc.jira.getJiraConfig.useQuery();

  const handleConfigure = async () => {
    if (!instanceUrl || !apiToken || !email || !projectKey) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      await configureJira.mutateAsync({ instanceUrl, apiToken, email, projectKey });
      toast.success("JIRA configured successfully");
      getJiraConfig.refetch();
    } catch (error) {
      toast.error("Failed to configure JIRA");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">JIRA Integration</h1>
        <p className="text-gray-600 mt-2">Connect and sync your JIRA project data</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>JIRA Configuration</CardTitle>
          <CardDescription>Set up your JIRA instance connection</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Instance URL</Label>
            <Input placeholder="https://your-instance.atlassian.net" value={instanceUrl} onChange={(e) => setInstanceUrl(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>API Token</Label>
            <Input type="password" placeholder="Your JIRA API token" value={apiToken} onChange={(e) => setApiToken(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Project Key</Label>
            <Input placeholder="e.g., PROJ" value={projectKey} onChange={(e) => setProjectKey(e.target.value)} />
          </div>
          <Button onClick={handleConfigure} disabled={configureJira.isPending}>
            {configureJira.isPending ? "Configuring..." : "Configure JIRA"}
          </Button>
        </CardContent>
      </Card>

      {getJiraConfig.data && (
        <Card>
          <CardHeader>
            <CardTitle>Current Configuration</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Instance: {getJiraConfig.data.instanceUrl}</p>
            <p>Project: {getJiraConfig.data.projectKey}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
