import { useState } from "react";
import { Send, Paperclip, Shield, Users, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";

interface Contact {
  id: string;
  name: string;
  email: string;
  publicKey: string;
  fingerprint: string;
}

interface AttachedFile {
  id: string;
  name: string;
  size: number;
  type: string;
}

export default function Composer() {
  const [recipients, setRecipients] = useState<Contact[]>([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [signMessage, setSignMessage] = useState(true);
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [signingKey, setSigningKey] = useState("1");

  // Mock contacts data
  const contacts: Contact[] = [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      publicKey: "-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEAGb9ECWmEzf6FQbrBZ9w5...",
      fingerprint: "SHA256:xyz789abc123456...",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      publicKey: "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMI...",
      fingerprint: "SHA256:def456ghi789012...",
    },
  ];

  const myKeys = [
    { id: "1", name: "My Primary Key", type: "RSA-2048" },
    { id: "2", name: "My Work Key", type: "Curve25519" },
  ];

  const addRecipient = (contactId: string) => {
    const contact = contacts.find(c => c.id === contactId);
    if (contact && !recipients.find(r => r.id === contactId)) {
      setRecipients([...recipients, contact]);
    }
  };

  const removeRecipient = (contactId: string) => {
    setRecipients(recipients.filter(r => r.id !== contactId));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles: AttachedFile[] = Array.from(files).map(file => ({
        id: Date.now().toString() + Math.random(),
        name: file.name,
        size: file.size,
        type: file.type,
      }));
      setAttachedFiles([...attachedFiles, ...newFiles]);
    }
  };

  const removeAttachment = (fileId: string) => {
    setAttachedFiles(attachedFiles.filter(f => f.id !== fileId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const encryptAndSend = async () => {
    if (recipients.length === 0) {
      toast({
        title: "Error",
        description: "Please add at least one recipient",
        variant: "destructive",
      });
      return;
    }

    if (!message.trim()) {
      toast({
        title: "Error",
        description: "Please enter a message",
        variant: "destructive",
      });
      return;
    }

    // Mock encryption process
    const encryptionResult = {
      encryptedMessage: `-----BEGIN PGP MESSAGE-----\nVersion: SecureMail 1.0\n\nhF4DwU4m7dC8QOgSAQdAMocked${Math.random()}...`,
      signature: signMessage ? `-----BEGIN PGP SIGNATURE-----\nVersion: SecureMail 1.0\n\niQGz...MockedSignature...` : null,
      recipientFingerprints: recipients.map(r => r.fingerprint),
    };

    toast({
      title: "Message Encrypted",
      description: `Message encrypted for ${recipients.length} recipient(s)`,
    });

    // Reset form
    setRecipients([]);
    setSubject("");
    setMessage("");
    setAttachedFiles([]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Compose Message</h1>
        <p className="text-muted-foreground">Create and encrypt a secure message</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Message Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="recipients">Recipients</Label>
                <div className="flex gap-2 mt-2">
                  <Select onValueChange={addRecipient}>
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Add recipient..." />
                    </SelectTrigger>
                    <SelectContent>
                      {contacts.filter(c => !recipients.find(r => r.id === c.id)).map(contact => (
                        <SelectItem key={contact.id} value={contact.id}>
                          {contact.name} ({contact.email})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {recipients.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {recipients.map(recipient => (
                      <Badge key={recipient.id} variant="secondary" className="flex items-center gap-1">
                        {recipient.name}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0 hover:bg-transparent"
                          onClick={() => removeRecipient(recipient.id)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="Enter subject (will be encrypted)"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Enter your secure message..."
                  className="min-h-[200px]"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button variant="outline" asChild>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <Paperclip className="h-4 w-4 mr-2" />
                      Attach Files
                    </label>
                  </Button>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="sign-message"
                    checked={signMessage}
                    onCheckedChange={setSignMessage}
                  />
                  <Label htmlFor="sign-message">Sign message</Label>
                </div>
              </div>

              {attachedFiles.length > 0 && (
                <div>
                  <Label>Attachments (will be encrypted)</Label>
                  <div className="space-y-2 mt-2">
                    {attachedFiles.map(file => (
                      <div key={file.id} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <span className="text-sm font-medium">{file.name}</span>
                          <span className="text-xs text-muted-foreground ml-2">
                            {formatFileSize(file.size)}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeAttachment(file.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {signMessage && (
                <div>
                  <Label htmlFor="signing-key">Signing Key</Label>
                  <Select value={signingKey} onValueChange={setSigningKey}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {myKeys.map(key => (
                        <SelectItem key={key.id} value={key.id}>
                          {key.name} ({key.type})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Encryption Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium">Recipients</Label>
                  <p className="text-sm text-muted-foreground">
                    {recipients.length === 0 ? "No recipients selected" : 
                     `${recipients.length} recipient(s) selected`}
                  </p>
                </div>

                <div>
                  <Label className="text-sm font-medium">Encryption</Label>
                  <p className="text-sm text-muted-foreground">
                    {recipients.length > 0 ? "Message will be encrypted" : "Add recipients to enable encryption"}
                  </p>
                </div>

                <div>
                  <Label className="text-sm font-medium">Signature</Label>
                  <p className="text-sm text-muted-foreground">
                    {signMessage ? "Message will be signed" : "Message will not be signed"}
                  </p>
                </div>

                {attachedFiles.length > 0 && (
                  <div>
                    <Label className="text-sm font-medium">Attachments</Label>
                    <p className="text-sm text-muted-foreground">
                      {attachedFiles.length} file(s) will be encrypted
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Button 
            onClick={encryptAndSend} 
            className="w-full" 
            disabled={recipients.length === 0 || !message.trim()}
          >
            <Send className="h-4 w-4 mr-2" />
            Encrypt & Send
          </Button>
        </div>
      </div>
    </div>
  );
}