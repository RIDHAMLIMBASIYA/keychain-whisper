import { useState } from "react";
import { Mail, Shield, Lock, Unlock, Download, Reply, Trash2, Eye, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";

interface EncryptedMessage {
  id: string;
  sender: string;
  senderFingerprint: string;
  subject: string;
  encryptedContent: string;
  signature?: string;
  received: Date;
  isDecrypted: boolean;
  decryptedContent?: string;
  signatureValid?: boolean;
  attachments: Array<{
    id: string;
    name: string;
    size: number;
    encrypted: boolean;
  }>;
}

export default function Inbox() {
  const [messages, setMessages] = useState<EncryptedMessage[]>([
    {
      id: "1",
      sender: "John Doe <john@example.com>",
      senderFingerprint: "SHA256:xyz789abc123456...",
      subject: "Project Update",
      encryptedContent: "-----BEGIN PGP MESSAGE-----\nVersion: OpenPGP.js 5.0.0\n\nhF4DwU4m7dC8QOgSAQdAMocked1234...\n=AbCd\n-----END PGP MESSAGE-----",
      signature: "-----BEGIN PGP SIGNATURE-----\nVersion: OpenPGP.js 5.0.0\n\niQGzBAABCAAdMockedSignature...\n=XyZw\n-----END PGP SIGNATURE-----",
      received: new Date("2024-03-10T10:30:00"),
      isDecrypted: false,
      attachments: [
        { id: "1", name: "report.pdf", size: 2048576, encrypted: true },
      ],
    },
    {
      id: "2",
      sender: "Jane Smith <jane@example.com>",
      senderFingerprint: "SHA256:def456ghi789012...",
      subject: "Meeting Notes",
      encryptedContent: "-----BEGIN PGP MESSAGE-----\nVersion: OpenPGP.js 5.0.0\n\nhF4DwU4m7dC8QOgSAQdAMocked5678...\n=EfGh\n-----END PGP MESSAGE-----",
      received: new Date("2024-03-09T15:45:00"),
      isDecrypted: true,
      decryptedContent: "Hi there!\n\nHere are the notes from today's meeting. Please review and let me know if you have any questions.\n\nBest regards,\nJane",
      signatureValid: true,
      attachments: [],
    },
    {
      id: "3",
      sender: "Unknown Sender <unknown@example.com>",
      senderFingerprint: "SHA256:unknown123456789...",
      subject: "Suspicious Message",
      encryptedContent: "-----BEGIN PGP MESSAGE-----\nVersion: OpenPGP.js 5.0.0\n\nhF4DwU4m7dC8QOgSAQdAMocked9999...\n=SuSp\n-----END PGP MESSAGE-----",
      signature: "-----BEGIN PGP SIGNATURE-----\nVersion: OpenPGP.js 5.0.0\n\niQGzBAABCAAdSuspiciousSignature...\n=Fake\n-----END PGP SIGNATURE-----",
      received: new Date("2024-03-08T08:15:00"),
      isDecrypted: false,
      attachments: [],
    },
  ]);

  const [selectedMessage, setSelectedMessage] = useState<EncryptedMessage | null>(null);

  const decryptMessage = async (messageId: string) => {
    // Mock decryption process - in real app, this would call the C++ backend
    const messageIndex = messages.findIndex(m => m.id === messageId);
    if (messageIndex === -1) return;

    const updatedMessages = [...messages];
    updatedMessages[messageIndex] = {
      ...updatedMessages[messageIndex],
      isDecrypted: true,
      decryptedContent: "This is a decrypted message content. In a real implementation, this would be the actual decrypted content from the C++ backend.",
      signatureValid: Math.random() > 0.5, // Random for demo
    };

    setMessages(updatedMessages);
    
    toast({
      title: "Message Decrypted",
      description: "Message successfully decrypted and signature verified",
    });
  };

  const deleteMessage = (messageId: string) => {
    setMessages(messages.filter(m => m.id !== messageId));
    toast({
      title: "Message Deleted",
      description: "Message removed from inbox",
    });
  };

  const downloadAttachment = (messageId: string, attachmentId: string) => {
    toast({
      title: "Download Started",
      description: "Decrypting and downloading attachment...",
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getSecurityBadge = (message: EncryptedMessage) => {
    if (!message.isDecrypted) {
      return <Badge variant="secondary">Encrypted</Badge>;
    }
    
    if (message.signature) {
      if (message.signatureValid) {
        return <Badge className="bg-secure text-secure-foreground">Verified</Badge>;
      } else {
        return <Badge className="bg-danger text-danger-foreground">Invalid Signature</Badge>;
      }
    }
    
    return <Badge className="bg-warning text-warning-foreground">No Signature</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inbox</h1>
        <p className="text-muted-foreground">Encrypted messages and secure communications</p>
      </div>

      <div className="grid gap-4">
        {messages.map((message) => (
          <Card key={message.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Mail className="h-4 w-4" />
                    <span className="font-semibold">{message.sender}</span>
                    {getSecurityBadge(message)}
                  </div>
                  <CardTitle className="text-lg">{message.subject}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {message.received.toLocaleDateString()} at {message.received.toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  {!message.isDecrypted && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        decryptMessage(message.id);
                      }}
                    >
                      <Unlock className="h-4 w-4" />
                    </Button>
                  )}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMessage(message);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh]">
                      <DialogHeader>
                        <DialogTitle>Message Details</DialogTitle>
                      </DialogHeader>
                      {selectedMessage && (
                        <Tabs defaultValue="content" className="w-full">
                          <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="content">Content</TabsTrigger>
                            <TabsTrigger value="security">Security</TabsTrigger>
                            <TabsTrigger value="raw">Raw Data</TabsTrigger>
                          </TabsList>
                          
                          <TabsContent value="content" className="space-y-4 max-h-[60vh] overflow-y-auto">
                            <div>
                              <div className="flex items-center justify-between mb-4">
                                <div>
                                  <h3 className="font-semibold">{selectedMessage.subject}</h3>
                                  <p className="text-sm text-muted-foreground">From: {selectedMessage.sender}</p>
                                </div>
                                {getSecurityBadge(selectedMessage)}
                              </div>
                              
                              {selectedMessage.isDecrypted ? (
                                <div className="p-4 bg-muted rounded-md">
                                  <pre className="whitespace-pre-wrap text-sm">{selectedMessage.decryptedContent}</pre>
                                </div>
                              ) : (
                                <div className="p-4 border-2 border-dashed border-border rounded-md text-center">
                                  <Lock className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                                  <p className="text-muted-foreground">Message is encrypted. Click decrypt to view content.</p>
                                  <Button 
                                    variant="outline" 
                                    className="mt-2"
                                    onClick={() => decryptMessage(selectedMessage.id)}
                                  >
                                    <Unlock className="h-4 w-4 mr-2" />
                                    Decrypt Message
                                  </Button>
                                </div>
                              )}
                              
                              {selectedMessage.attachments.length > 0 && (
                                <div>
                                  <h4 className="font-medium mb-2">Attachments</h4>
                                  <div className="space-y-2">
                                    {selectedMessage.attachments.map(attachment => (
                                      <div key={attachment.id} className="flex items-center justify-between p-2 border rounded">
                                        <div className="flex items-center gap-2">
                                          <Shield className="h-4 w-4 text-muted-foreground" />
                                          <span className="text-sm">{attachment.name}</span>
                                          <span className="text-xs text-muted-foreground">
                                            ({formatFileSize(attachment.size)})
                                          </span>
                                          {attachment.encrypted && (
                                            <Badge variant="secondary" className="text-xs">Encrypted</Badge>
                                          )}
                                        </div>
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() => downloadAttachment(selectedMessage.id, attachment.id)}
                                        >
                                          <Download className="h-4 w-4 mr-2" />
                                          Download
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </TabsContent>
                          
                          <TabsContent value="security" className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-medium mb-2">Sender Verification</h4>
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    {selectedMessage.signatureValid ? (
                                      <CheckCircle2 className="h-4 w-4 text-secure" />
                                    ) : (
                                      <AlertTriangle className="h-4 w-4 text-warning" />
                                    )}
                                    <span className="text-sm">
                                      {selectedMessage.signatureValid ? "Signature Valid" : "Signature Invalid"}
                                    </span>
                                  </div>
                                  <div className="text-xs font-mono bg-muted p-2 rounded">
                                    {selectedMessage.senderFingerprint}
                                  </div>
                                </div>
                              </div>
                              
                              <div>
                                <h4 className="font-medium mb-2">Encryption Status</h4>
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Lock className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">End-to-End Encrypted</span>
                                  </div>
                                  <p className="text-xs text-muted-foreground">
                                    This message was encrypted with your public key
                                  </p>
                                </div>
                              </div>
                            </div>
                          </TabsContent>
                          
                          <TabsContent value="raw" className="space-y-4">
                            <div>
                              <h4 className="font-medium mb-2">Encrypted Content</h4>
                              <textarea
                                className="w-full h-48 p-3 text-xs font-mono bg-muted rounded border resize-none"
                                readOnly
                                value={selectedMessage.encryptedContent}
                              />
                            </div>
                            
                            {selectedMessage.signature && (
                              <div>
                                <h4 className="font-medium mb-2">Digital Signature</h4>
                                <textarea
                                  className="w-full h-32 p-3 text-xs font-mono bg-muted rounded border resize-none"
                                  readOnly
                                  value={selectedMessage.signature}
                                />
                              </div>
                            )}
                          </TabsContent>
                        </Tabs>
                      )}
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteMessage(message.id);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  {message.attachments.length > 0 && (
                    <span>{message.attachments.length} attachment(s)</span>
                  )}
                  {message.signature && (
                    <span>Digitally signed</span>
                  )}
                </div>
                <div>
                  {message.isDecrypted ? "Decrypted" : "Encrypted"}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {messages.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-8">
            <Mail className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-2">No Messages</h3>
            <p className="text-muted-foreground text-center">
              Your secure inbox is empty. Encrypted messages will appear here.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}