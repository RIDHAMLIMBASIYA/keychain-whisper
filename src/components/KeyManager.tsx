import { useState } from "react";
import { Key, Plus, Download, Upload, QrCode, Copy, Trash2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

interface KeyPair {
  id: string;
  name: string;
  type: "RSA-2048" | "RSA-4096" | "Curve25519";
  publicKey: string;
  privateKey?: string;
  fingerprint: string;
  created: Date;
  isOwnKey: boolean;
}

export default function KeyManager() {
  const [keys, setKeys] = useState<KeyPair[]>([
    {
      id: "1",
      name: "My Primary Key",
      type: "RSA-2048",
      publicKey: "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMI...",
      privateKey: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcw...",
      fingerprint: "SHA256:abc123def456789...",
      created: new Date("2024-01-15"),
      isOwnKey: true,
    },
    {
      id: "2",
      name: "John Doe",
      type: "Curve25519",
      publicKey: "-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEAGb9ECWmEzf6FQbrBZ9w5...",
      fingerprint: "SHA256:xyz789abc123456...",
      created: new Date("2024-02-20"),
      isOwnKey: false,
    },
  ]);
  
  const [keyType, setKeyType] = useState<"RSA-2048" | "RSA-4096" | "Curve25519">("RSA-2048");
  const [keyName, setKeyName] = useState("");
  const [showPrivateKey, setShowPrivateKey] = useState<string | null>(null);

  const generateKeyPair = async () => {
    if (!keyName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a key name",
        variant: "destructive",
      });
      return;
    }

    // Mock key generation - in real app, this would call the C++ backend
    const newKey: KeyPair = {
      id: Date.now().toString(),
      name: keyName.trim(),
      type: keyType,
      publicKey: `-----BEGIN PUBLIC KEY-----\nMocked${keyType}PublicKey...`,
      privateKey: `-----BEGIN PRIVATE KEY-----\nMocked${keyType}PrivateKey...`,
      fingerprint: `SHA256:${Math.random().toString(36).substr(2, 20)}...`,
      created: new Date(),
      isOwnKey: true,
    };

    setKeys([...keys, newKey]);
    setKeyName("");
    
    toast({
      title: "Key Generated",
      description: `${keyType} key pair generated successfully`,
    });
  };

  const deleteKey = (keyId: string) => {
    setKeys(keys.filter(k => k.id !== keyId));
    toast({
      title: "Key Deleted",
      description: "Key pair removed from keyring",
    });
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: `${type} copied to clipboard`,
    });
  };

  const exportKey = (key: KeyPair, includePrivate: boolean = false) => {
    const content = includePrivate && key.privateKey ? 
      `${key.publicKey}\n\n${key.privateKey}` : key.publicKey;
    
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${key.name.replace(/\s+/g, "_")}_${includePrivate ? "keypair" : "public"}.pem`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Key Manager</h1>
          <p className="text-muted-foreground">Manage your encryption keys and contacts</p>
        </div>
      </div>

      <Tabs defaultValue="keys" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="keys">My Keys & Contacts</TabsTrigger>
          <TabsTrigger value="generate">Generate New Key</TabsTrigger>
        </TabsList>

        <TabsContent value="keys" className="space-y-4">
          <div className="grid gap-4">
            {keys.map((key) => (
              <Card key={key.id} className="relative">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Key className="h-5 w-5" />
                        {key.name}
                        {key.isOwnKey && (
                          <Badge variant="secondary">Own Key</Badge>
                        )}
                      </CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                        <span>{key.type}</span>
                        <span>Created: {key.created.toLocaleDateString()}</span>
                      </div>
                      <div className="mt-2 font-mono text-xs bg-muted p-2 rounded">
                        {key.fingerprint}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => copyToClipboard(key.publicKey, "Public key")}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => exportKey(key)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      {key.isOwnKey && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="icon">
                              <QrCode className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>QR Code - {key.name}</DialogTitle>
                            </DialogHeader>
                            <div className="flex flex-col items-center space-y-4">
                              <div className="w-64 h-64 bg-muted rounded flex items-center justify-center">
                                <QrCode className="h-16 w-16 text-muted-foreground" />
                                <span className="ml-2 text-sm text-muted-foreground">
                                  QR Code would render here
                                </span>
                              </div>
                              <p className="text-sm text-center text-muted-foreground">
                                Share this QR code to distribute your public key
                              </p>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => deleteKey(key.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Public Key</Label>
                      <div className="relative">
                        <textarea
                          className="w-full h-24 p-3 text-xs font-mono bg-muted rounded border resize-none"
                          readOnly
                          value={key.publicKey}
                        />
                      </div>
                    </div>
                    
                    {key.isOwnKey && key.privateKey && (
                      <div>
                        <div className="flex items-center justify-between">
                          <Label>Private Key</Label>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => 
                              setShowPrivateKey(
                                showPrivateKey === key.id ? null : key.id
                              )
                            }
                          >
                            {showPrivateKey === key.id ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                        <div className="relative">
                          <textarea
                            className="w-full h-24 p-3 text-xs font-mono bg-muted rounded border resize-none"
                            readOnly
                            value={
                              showPrivateKey === key.id
                                ? key.privateKey
                                : "••••••••••••••••••••••••••••••••"
                            }
                          />
                        </div>
                        <div className="flex gap-2 mt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => exportKey(key, true)}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Export Key Pair
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="generate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generate New Key Pair</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="keyName">Key Name</Label>
                <Input
                  id="keyName"
                  placeholder="e.g., My Work Key, Personal Key"
                  value={keyName}
                  onChange={(e) => setKeyName(e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="keyType">Algorithm</Label>
                <Select value={keyType} onValueChange={(value: any) => setKeyType(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RSA-2048">RSA 2048-bit (Recommended)</SelectItem>
                    <SelectItem value="RSA-4096">RSA 4096-bit (High Security)</SelectItem>
                    <SelectItem value="Curve25519">Curve25519 (Modern, Fast)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground mt-1">
                  {keyType === "RSA-2048" && "Good balance of security and performance"}
                  {keyType === "RSA-4096" && "Maximum security, slower operations"}
                  {keyType === "Curve25519" && "Modern elliptic curve, very fast"}
                </p>
              </div>
              
              <Button onClick={generateKeyPair} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Generate Key Pair
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Import Key</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  <Upload className="h-4 w-4 mr-2" />
                  Import from File
                </Button>
                <Button variant="outline" className="flex-1">
                  <QrCode className="h-4 w-4 mr-2" />
                  Scan QR Code
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}