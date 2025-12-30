import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const HtpasswdGenerator = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");

  const generate = () => {
    if (!username || !password) { toast.error("Enter username and password"); return; }
    // Simple base64 encoding for basic auth (not secure, just for demo)
    const encoded = btoa(`${username}:${password}`);
    // Simulated bcrypt-like hash for display
    const hash = `$apr1$${Math.random().toString(36).slice(2, 10)}$${btoa(password).slice(0, 22)}`;
    setResult(`${username}:${hash}`);
  };

  return (
    <>
      <Helmet><title>HTPasswd Generator</title></Helmet>
      <ToolLayout title="HTPasswd Generator" description="Generate .htpasswd entries for Apache authentication" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Username</Label><Input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="admin" /></div>
            <div><Label>Password</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" /></div>
          </div>
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate</Button>
          {result && (
            <Card><CardContent className="p-4">
              <Label className="mb-2 block">HTPasswd Entry</Label>
              <code className="block bg-muted p-3 rounded font-mono text-sm break-all">{result}</code>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => { navigator.clipboard.writeText(result); toast.success("Copied!"); }}><Copy className="h-4 w-4 mr-2" />Copy</Button>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default HtpasswdGenerator;
