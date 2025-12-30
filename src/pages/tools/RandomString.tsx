import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

const RandomString = () => {
  const [length, setLength] = useState(16);
  const [result, setResult] = useState("");
  const [options, setOptions] = useState({ upper: true, lower: true, numbers: true, special: false });

  const generate = () => {
    let chars = "";
    if (options.upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (options.lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (options.numbers) chars += "0123456789";
    if (options.special) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    
    if (!chars) { toast.error("Select at least one option"); return; }
    
    let str = "";
    for (let i = 0; i < length; i++) {
      str += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setResult(str);
  };

  return (
    <>
      <Helmet><title>Random String Generator</title></Helmet>
      <ToolLayout title="Random String Generator" description="Generate random strings" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Length</Label><Input type="number" value={length} onChange={(e) => setLength(parseInt(e.target.value) || 8)} min={1} max={256} /></div>
          </div>
          <div className="flex flex-wrap gap-4">
            {Object.entries(options).map(([key, val]) => (
              <div key={key} className="flex items-center gap-2">
                <Checkbox checked={val} onCheckedChange={(c) => setOptions(p => ({...p, [key]: c}))} />
                <Label className="capitalize">{key}</Label>
              </div>
            ))}
          </div>
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate</Button>
          {result && <Card><CardContent className="p-4"><code className="break-all">{result}</code><Button variant="outline" size="sm" className="mt-2" onClick={() => { navigator.clipboard.writeText(result); toast.success("Copied!"); }}><Copy className="h-4 w-4 mr-2" />Copy</Button></CardContent></Card>}
        </div>
      </ToolLayout>
    </>
  );
};
export default RandomString;
