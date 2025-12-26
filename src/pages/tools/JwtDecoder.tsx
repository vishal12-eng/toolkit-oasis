import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const JwtDecoder = () => {
  const [input, setInput] = useState("");

  const decoded = useMemo(() => {
    if (!input.trim()) return null;
    try {
      const parts = input.split('.');
      if (parts.length !== 3) throw new Error("Invalid JWT format");
      
      const decodeBase64 = (str: string) => {
        const padded = str.replace(/-/g, '+').replace(/_/g, '/');
        return JSON.parse(atob(padded));
      };
      
      return {
        header: decodeBase64(parts[0]),
        payload: decodeBase64(parts[1]),
        signature: parts[2]
      };
    } catch (e: any) {
      return { error: e.message };
    }
  }, [input]);

  return (
    <>
      <Helmet>
        <title>JWT Decoder - Decode JWT Tokens Online | ToolBox Pro</title>
        <meta name="description" content="Decode and inspect JWT tokens. View header, payload, and signature without verification." />
      </Helmet>
      <ToolLayout
        title="JWT Decoder"
        description="Decode JWT tokens"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["jwt", "token", "decode", "auth"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">JWT Token</Label>
            <Textarea
              id="input"
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
              className="font-mono text-sm"
            />
          </div>

          {decoded?.error && (
            <div className="p-4 bg-destructive/10 text-destructive rounded-lg">
              {decoded.error}
            </div>
          )}

          {decoded && !decoded.error && (
            <div className="space-y-4">
              <div>
                <Label className="mb-2 block text-primary">Header</Label>
                <pre className="p-4 bg-secondary rounded-lg font-mono text-sm overflow-x-auto">
                  {JSON.stringify(decoded.header, null, 2)}
                </pre>
              </div>
              <div>
                <Label className="mb-2 block text-primary">Payload</Label>
                <pre className="p-4 bg-secondary rounded-lg font-mono text-sm overflow-x-auto">
                  {JSON.stringify(decoded.payload, null, 2)}
                </pre>
              </div>
              <div>
                <Label className="mb-2 block text-muted-foreground">Signature (Base64)</Label>
                <div className="p-4 bg-secondary rounded-lg font-mono text-xs break-all text-muted-foreground">
                  {decoded.signature}
                </div>
              </div>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default JwtDecoder;
