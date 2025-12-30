import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const ApiKeyGenerator = () => {
  const [keys, setKeys] = useState<string[]>([]);
  const [prefix, setPrefix] = useState("sk");
  const [length, setLength] = useState(32);

  const generate = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const newKeys = Array.from({ length: 5 }, () => {
      let key = "";
      for (let i = 0; i < length; i++) {
        key += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return prefix ? `${prefix}_${key}` : key;
    });
    setKeys(newKeys);
  };

  const copy = (key: string) => {
    navigator.clipboard.writeText(key);
    toast.success("Copied!");
  };

  return (
    <>
      <Helmet><title>API Key Generator - Create Random API Keys</title></Helmet>
      <ToolLayout title="API Key Generator" description="Generate random API keys for your applications" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Prefix (optional)</Label><Input value={prefix} onChange={(e) => setPrefix(e.target.value)} placeholder="sk" /></div>
            <div><Label>Key Length</Label><Input type="number" min={16} max={64} value={length} onChange={(e) => setLength(parseInt(e.target.value) || 32)} /></div>
          </div>
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate Keys</Button>
          {keys.length > 0 && (
            <Card><CardContent className="p-4 space-y-2">
              {keys.map((key, i) => (
                <div key={i} className="flex items-center justify-between bg-muted p-2 rounded font-mono text-sm">
                  <span className="break-all">{key}</span>
                  <Button variant="ghost" size="icon" onClick={() => copy(key)}><Copy className="h-4 w-4" /></Button>
                </div>
              ))}
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default ApiKeyGenerator;
