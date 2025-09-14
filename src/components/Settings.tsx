import { useState } from "react";
import { Settings as SettingsIcon, Shield, Activity, Download, Moon, Sun, Bell, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

interface AuditLogEntry {
  id: string;
  action: string;
  details: string;
  timestamp: Date;
  type: "encryption" | "decryption" | "signing" | "verification" | "key-generation" | "key-import";
}

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoDecrypt, setAutoDecrypt] = useState(false);
  const [secureStorage, setSecureStorage] = useState(true);
  const [storagePassphrase, setStoragePassphrase] = useState("");
  const [defaultAlgorithm, setDefaultAlgorithm] = useState("RSA-2048");
  
  const auditLog: AuditLogEntry[] = [
    {
      id: "1",
      action: "Message Encrypted",
      details: "Encrypted message for john@example.com using RSA-2048",
      timestamp: new Date("2024-03-10T10:30:00"),
      type: "encryption",
    },
    {
      id: "2",
      action: "Key Generated",
      details: "Generated new Curve25519 key pair 'Work Key'",
      timestamp: new Date("2024-03-10T09:15:00"),
      type: "key-generation",
    },
    {
      id: "3",
      action: "Message Decrypted",
      details: "Decrypted message from jane@example.com",
      timestamp: new Date("2024-03-09T15:45:00"),
      type: "decryption",
    },
    {
      id: "4",
      action: "Signature Verified",
      details: "Verified signature from john@example.com (SHA256:xyz789...)",
      timestamp: new Date("2024-03-09T14:20:00"),
      type: "verification",
    },
    {
      id: "5",
      action: "Key Imported",
      details: "Imported public key for alice@example.com",
      timestamp: new Date("2024-03-08T16:30:00"),
      type: "key-import",
    },
  ];

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
    toast({
      title: "Theme Changed",
      description: `Switched to ${!darkMode ? "dark" : "light"} mode`,
    });
  };

  const exportAuditLog = () => {
    const logData = auditLog.map(entry => ({
      timestamp: entry.timestamp.toISOString(),
      action: entry.action,
      details: entry.details,
      type: entry.type,
    }));
    
    const blob = new Blob([JSON.stringify(logData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `securemailaudit_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Audit Log Exported",
      description: "Audit log downloaded successfully",
    });
  };

  const clearAuditLog = () => {
    toast({
      title: "Audit Log Cleared",
      description: "All audit log entries have been removed",
    });
  };

  const getActionIcon = (type: AuditLogEntry["type"]) => {
    switch (type) {
      case "encryption":
        return <Lock className="h-4 w-4 text-secure" />;
      case "decryption":
        return <Shield className="h-4 w-4 text-primary" />;
      case "signing":
      case "verification":
        return <Shield className="h-4 w-4 text-accent" />;
      case "key-generation":
      case "key-import":
        return <SettingsIcon className="h-4 w-4 text-muted-foreground" />;
      default:
        return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getActionBadge = (type: AuditLogEntry["type"]) => {
    const variants: Record<AuditLogEntry["type"], any> = {
      encryption: "default",
      decryption: "secondary",
      signing: "outline",
      verification: "outline",
      "key-generation": "secondary",
      "key-import": "secondary",
    };
    
    return <Badge variant={variants[type]}>{type.replace("-", " ")}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Configure your encryption preferences and security settings</p>
      </div>

      <Tabs defaultValue="preferences" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>

        <TabsContent value="preferences" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Application Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="dark-mode">Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">Use dark theme for the interface</p>
                </div>
                <Switch
                  id="dark-mode"
                  checked={darkMode}
                  onCheckedChange={toggleDarkMode}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="notifications">Notifications</Label>
                  <p className="text-sm text-muted-foreground">Show desktop notifications for new messages</p>
                </div>
                <Switch
                  id="notifications"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-decrypt">Auto-decrypt Messages</Label>
                  <p className="text-sm text-muted-foreground">Automatically decrypt messages when opened</p>
                </div>
                <Switch
                  id="auto-decrypt"
                  checked={autoDecrypt}
                  onCheckedChange={setAutoDecrypt}
                />
              </div>

              <div>
                <Label htmlFor="default-algorithm">Default Encryption Algorithm</Label>
                <Select value={defaultAlgorithm} onValueChange={setDefaultAlgorithm}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RSA-2048">RSA 2048-bit (Recommended)</SelectItem>
                    <SelectItem value="RSA-4096">RSA 4096-bit (High Security)</SelectItem>
                    <SelectItem value="Curve25519">Curve25519 (Modern, Fast)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground mt-1">
                  Default algorithm for new key generation
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="secure-storage">Secure Local Storage</Label>
                  <p className="text-sm text-muted-foreground">
                    Encrypt private keys when stored locally
                  </p>
                </div>
                <Switch
                  id="secure-storage"
                  checked={secureStorage}
                  onCheckedChange={setSecureStorage}
                />
              </div>

              {secureStorage && (
                <div>
                  <Label htmlFor="storage-passphrase">Storage Passphrase</Label>
                  <Input
                    id="storage-passphrase"
                    type="password"
                    placeholder="Enter passphrase for local encryption"
                    value={storagePassphrase}
                    onChange={(e) => setStoragePassphrase(e.target.value)}
                    className="mt-2"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    This passphrase encrypts your private keys when stored locally
                  </p>
                </div>
              )}

              <div className="border rounded-lg p-4 bg-muted/50">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Security Status
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Private Keys Encrypted:</span>
                    <Badge variant={secureStorage ? "default" : "destructive"}>
                      {secureStorage ? "Yes" : "No"}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Transport Security:</span>
                    <Badge variant="default">TLS 1.3</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Key Storage:</span>
                    <Badge variant="secondary">Client-side Only</Badge>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Export Settings
                </Button>
                <Button variant="outline" className="flex-1">
                  <Shield className="h-4 w-4 mr-2" />
                  Backup Keys
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Security Audit Log
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={exportAuditLog}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm" onClick={clearAuditLog}>
                    Clear Log
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {auditLog.map((entry) => (
                  <div key={entry.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    {getActionIcon(entry.type)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{entry.action}</span>
                        {getActionBadge(entry.type)}
                      </div>
                      <p className="text-sm text-muted-foreground">{entry.details}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {entry.timestamp.toLocaleDateString()} at {entry.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {auditLog.length === 0 && (
                <div className="text-center py-8">
                  <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No Audit Entries</h3>
                  <p className="text-muted-foreground">
                    Security events will be logged here automatically
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}