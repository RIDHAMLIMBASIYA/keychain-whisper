import { AlertCircle, Code, ExternalLink, GitBranch } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function DemoNotice() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">SecureMail Demo</h1>
        <p className="text-lg text-muted-foreground">
          End-to-End Email Encryption Platform with C++ Backend Specifications
        </p>
        <Badge variant="secondary" className="text-sm">
          Frontend Complete • Backend Specifications Provided
        </Badge>
      </div>

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          This is a fully functional <strong>frontend demo</strong> with mock cryptographic operations. 
          The C++ backend needs to be implemented separately using the provided API specifications.
        </AlertDescription>
      </Alert>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              What's Included
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <h4 className="font-semibold text-secure">✓ Complete Frontend</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Responsive React/TypeScript UI</li>
                <li>• Key management (RSA/Curve25519)</li>
                <li>• Message composition & encryption</li>
                <li>• Secure inbox with decryption</li>
                <li>• QR code key sharing</li>
                <li>• Audit logging & security indicators</li>
                <li>• Dark/light theme support</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-primary">📋 Backend Specifications</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Complete REST API documentation</li>
                <li>• C++ implementation guidelines</li>
                <li>• libsodium/OpenSSL integration examples</li>
                <li>• Security best practices</li>
                <li>• Build configuration (CMake)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitBranch className="h-5 w-5" />
              Backend Requirements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <h4 className="font-semibold">Core Dependencies</h4>
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline">libsodium</Badge>
                <Badge variant="outline">OpenSSL</Badge>
                <Badge variant="outline">cpp-httplib</Badge>
                <Badge variant="outline">nlohmann/json</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Supported Algorithms</h4>
              <div className="flex flex-wrap gap-1">
                <Badge>RSA-2048</Badge>
                <Badge>RSA-4096</Badge>
                <Badge>Curve25519</Badge>
                <Badge>Ed25519</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">API Endpoints</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• POST /api/keys/generate</li>
                <li>• POST /api/encrypt</li>
                <li>• POST /api/decrypt</li>
                <li>• POST /api/sign</li>
                <li>• POST /api/verify</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Documentation & Resources</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium">📖 README.md</h4>
              <p className="text-sm text-muted-foreground">
                Complete project overview, setup instructions, and architecture details
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">🔌 BACKEND_API.md</h4>
              <p className="text-sm text-muted-foreground">
                Detailed REST API specification with C++ implementation examples
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">🔒 SECURITY.md</h4>
              <p className="text-sm text-muted-foreground">
                Security model, threat analysis, and cryptographic implementation guidelines
              </p>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" className="flex-1">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Documentation
            </Button>
            <Button variant="outline" className="flex-1">
              <Code className="h-4 w-4 mr-2" />
              Backend Examples
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle>Next Steps for Implementation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">1. Backend Development</h4>
              <ul className="text-sm space-y-1">
                <li>• Set up C++ project with libsodium</li>
                <li>• Implement REST API endpoints</li>
                <li>• Add cryptographic operations</li>
                <li>• Write comprehensive tests</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">2. Integration & Deployment</h4>
              <ul className="text-sm space-y-1">
                <li>• Connect frontend to backend API</li>
                <li>• Configure HTTPS/TLS</li>
                <li>• Set up production deployment</li>
                <li>• Conduct security audit</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}