import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, Mail, Settings, Users } from "lucide-react";
import { toast } from "sonner";

/**
 * Email Notification Module
 * Manages stakeholder notifications, email templates, and notification settings
 */
export default function EmailNotificationModule() {
  const [activeTab, setActiveTab] = useState("stakeholders");
  const [stakeholders, setStakeholders] = useState([
    {
      id: 1,
      name: "QA Manager",
      email: "qa.manager@company.com",
      role: "manager",
      notificationFrequency: "immediate",
      isActive: true,
    },
    {
      id: 2,
      name: "Dev Lead",
      email: "dev.lead@company.com",
      role: "developer",
      notificationFrequency: "daily",
      isActive: true,
    },
  ]);

  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: "Test Completion Report",
      templateType: "test_completion",
      subject: "Test Execution Report - {{testSuiteName}}",
      preview: "Automated test execution completed with {{passedTests}}/{{totalTests}} tests passed",
      isDefault: true,
    },
    {
      id: 2,
      name: "Test Failure Alert",
      templateType: "test_failure",
      subject: "Test Failure Alert - {{testSuiteName}}",
      preview: "{{failedTests}} tests failed in {{testSuiteName}}",
      isDefault: false,
    },
  ]);

  const [notificationSettings, setNotificationSettings] = useState([
    {
      eventType: "test_completion",
      isEnabled: true,
      sendImmediately: true,
      recipients: ["qa.manager@company.com"],
    },
    {
      eventType: "test_failure",
      isEnabled: true,
      sendImmediately: true,
      recipients: ["qa.manager@company.com", "dev.lead@company.com"],
    },
  ]);

  const [newStakeholder, setNewStakeholder] = useState({
    name: "",
    email: "",
    role: "stakeholder",
  });

  const handleAddStakeholder = () => {
    if (!newStakeholder.name || !newStakeholder.email) {
      toast.error("Please fill in all fields");
      return;
    }

    const stakeholder = {
      id: stakeholders.length + 1,
      ...newStakeholder,
      notificationFrequency: "immediate",
      isActive: true,
    };

    setStakeholders([...stakeholders, stakeholder]);
    setNewStakeholder({ name: "", email: "", role: "stakeholder" });
    toast.success("Stakeholder added successfully");
  };

  const handleRemoveStakeholder = (id: number) => {
    setStakeholders(stakeholders.filter((s) => s.id !== id));
    toast.success("Stakeholder removed");
  };

  const handleSendTestEmail = (email: string) => {
    toast.loading("Sending test email...");
    setTimeout(() => {
      toast.success(`Test email sent to ${email}`);
    }, 1500);
  };

  const handleToggleNotification = (eventType: string) => {
    setNotificationSettings(
      notificationSettings.map((setting) =>
        setting.eventType === eventType
          ? { ...setting, isEnabled: !setting.isEnabled }
          : setting
      )
    );
    toast.success("Notification setting updated");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Email Notifications</h1>
        <p className="text-muted-foreground mt-2">
          Configure stakeholder notifications and email templates for test execution reports
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="stakeholders" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Stakeholders
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Stakeholders Tab */}
        <TabsContent value="stakeholders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Add Stakeholder</CardTitle>
              <CardDescription>Add team members to receive test notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  placeholder="Name"
                  value={newStakeholder.name}
                  onChange={(e) =>
                    setNewStakeholder({ ...newStakeholder, name: e.target.value })
                  }
                />
                <Input
                  placeholder="Email"
                  type="email"
                  value={newStakeholder.email}
                  onChange={(e) =>
                    setNewStakeholder({ ...newStakeholder, email: e.target.value })
                  }
                />
                <Button onClick={handleAddStakeholder} className="w-full">
                  Add Stakeholder
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Current Stakeholders</CardTitle>
              <CardDescription>{stakeholders.length} stakeholders configured</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stakeholders.map((stakeholder) => (
                  <div
                    key={stakeholder.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition"
                  >
                    <div className="flex-1">
                      <div className="font-medium">{stakeholder.name}</div>
                      <div className="text-sm text-muted-foreground">{stakeholder.email}</div>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">{stakeholder.role}</Badge>
                        <Badge variant="secondary">{stakeholder.notificationFrequency}</Badge>
                        {stakeholder.isActive && (
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSendTestEmail(stakeholder.email)}
                      >
                        Test Email
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleRemoveStakeholder(stakeholder.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Templates</CardTitle>
              <CardDescription>Customize email templates for different notification types</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="p-4 border rounded-lg space-y-3 hover:bg-muted/30 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium flex items-center gap-2">
                        {template.name}
                        {template.isDefault && (
                          <Badge className="bg-blue-100 text-blue-800">Default</Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        Type: {template.templateType}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </div>

                  <div className="bg-muted p-3 rounded text-sm space-y-2">
                    <div>
                      <span className="font-medium">Subject:</span> {template.subject}
                    </div>
                    <div>
                      <span className="font-medium">Preview:</span> {template.preview}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      Duplicate
                    </Button>
                    <Button variant="destructive" size="sm">
                      Delete
                    </Button>
                  </div>
                </div>
              ))}

              <Button className="w-full" variant="outline">
                Create New Template
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Events</CardTitle>
              <CardDescription>Configure which events trigger email notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {notificationSettings.map((setting) => (
                <div
                  key={setting.eventType}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="font-medium capitalize">{setting.eventType.replace(/_/g, " ")}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Recipients: {setting.recipients.length} stakeholder(s)
                    </div>
                    <div className="flex gap-2 mt-2">
                      {setting.recipients.map((email) => (
                        <Badge key={email} variant="secondary" className="text-xs">
                          {email}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {setting.isEnabled ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-muted-foreground" />
                    )}
                    <Button
                      variant={setting.isEnabled ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleToggleNotification(setting.eventType)}
                    >
                      {setting.isEnabled ? "Enabled" : "Disabled"}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Email Provider Configuration</CardTitle>
              <CardDescription>Configure SMTP or SendGrid for email delivery</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Email Provider</label>
                  <select className="w-full mt-2 px-3 py-2 border rounded-md">
                    <option>SMTP</option>
                    <option>SendGrid</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">From Email</label>
                  <Input placeholder="noreply@company.com" className="mt-2" />
                </div>
              </div>
              <Button>Save Configuration</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Statistics Card */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Total Stakeholders</div>
              <div className="text-2xl font-bold mt-2">{stakeholders.length}</div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Email Templates</div>
              <div className="text-2xl font-bold mt-2">{templates.length}</div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Active Events</div>
              <div className="text-2xl font-bold mt-2">
                {notificationSettings.filter((s) => s.isEnabled).length}
              </div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Emails Sent (Today)</div>
              <div className="text-2xl font-bold mt-2">24</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
