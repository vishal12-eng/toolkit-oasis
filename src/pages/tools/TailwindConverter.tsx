import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Code } from "lucide-react";
import { toast } from "sonner";

const TailwindConverter = () => {
  const [px, setPx] = useState("");
  const [result, setResult] = useState<{ rem: string; tailwind: string; closest: string }[] | null>(null);

  const convert = () => {
    const values = px.split(",").map(v => v.trim()).filter(Boolean).map(v => parseInt(v));
    const scale: Record<number, string> = { 0:"0",1:"px",2:"0.5",4:"1",6:"1.5",8:"2",10:"2.5",12:"3",14:"3.5",16:"4",20:"5",24:"6",28:"7",32:"8",36:"9",40:"10",44:"11",48:"12",52:"13",56:"14",60:"15",64:"16",72:"[4.5rem]",80:"20",96:"24",112:"28",128:"32",144:"36",160:"40",176:"44",192:"48",208:"52",224:"56",240:"60",256:"64",288:"72",320:"80",384:"96" };
    const results = values.map(v => {
      const rem = (v / 16).toFixed(3).replace(/\.?0+$/, "");
      const exact = scale[v];
      if (exact) return { rem: `${rem}rem`, tailwind: exact, closest: `${v}px = ${exact} (exact)` };
      const keys = Object.keys(scale).map(Number).sort((a, b) => a - b);
      const closest = keys.reduce((prev, curr) => Math.abs(curr - v) < Math.abs(prev - v) ? curr : prev);
      return { rem: `${rem}rem`, tailwind: `[${rem}rem]`, closest: `Nearest: ${closest}px = ${scale[closest]}` };
    });
    setResult(results);
  };

  return (
    <ToolLayout title="Tailwind CSS Converter" description="Convert pixel values to Tailwind CSS spacing classes and rem units" category="Developer Tools" categoryPath="/category/developer" keywords={["tailwind converter", "px to rem", "tailwind spacing", "css units"]} faqs={[
      { question: "How does Tailwind spacing work?", answer: "Tailwind uses a spacing scale where 1 unit = 0.25rem (4px at default 16px base). So p-4 = 1rem = 16px, m-8 = 2rem = 32px. The scale covers most common values." },
      { question: "What if my pixel value doesn't match a Tailwind class?", answer: "Use arbitrary values with square brackets: p-[13px] or m-[1.75rem]. The converter will suggest the closest standard class and provide the arbitrary value syntax." },
      { question: "Why use rem instead of pixels?", answer: "Rem units are relative to the root font size, making your layout more accessible. Users who change their browser font size will see proportional scaling with rem units." },
      { question: "Can I convert multiple values at once?", answer: "Yes, enter comma-separated pixel values like '16, 24, 32' to convert all of them at once. Each value will show its rem equivalent and Tailwind class." },
      { question: "What base font size is used?", answer: "The standard base of 16px per rem is used, which is the browser default. If your project uses a different base, multiply accordingly." }
    ]} howItWorks={[
      { step: 1, title: "Enter Pixel Values", description: "Type one or more pixel values separated by commas (e.g., 16, 24, 32)." },
      { step: 2, title: "Convert", description: "Click Convert to get the rem equivalent and matching Tailwind CSS class for each value." },
      { step: 3, title: "Copy & Use", description: "Use the exact Tailwind class or the arbitrary value syntax in your components." }
    ]}>
      <div className="space-y-4">
        <div className="flex gap-3">
          <Input value={px} onChange={(e) => setPx(e.target.value)} placeholder="Enter px values (e.g. 16, 24, 32)" className="font-mono" />
          <Button onClick={convert} className="btn-primary whitespace-nowrap"><Code className="w-4 h-4 mr-2" />Convert</Button>
        </div>
        {result && (
          <div className="space-y-3">
            {result.map((r, i) => (
              <div key={i} className="p-4 rounded-xl bg-secondary/50 border border-border/50 flex items-center justify-between gap-4">
                <div className="grid sm:grid-cols-3 gap-4 flex-1">
                  <div><span className="text-xs text-muted-foreground block">REM</span><span className="font-mono font-semibold">{r.rem}</span></div>
                  <div><span className="text-xs text-muted-foreground block">Tailwind</span><span className="font-mono font-semibold text-primary">{r.tailwind}</span></div>
                  <div><span className="text-xs text-muted-foreground block">Info</span><span className="text-sm text-muted-foreground">{r.closest}</span></div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => { navigator.clipboard.writeText(r.tailwind); toast.success("Copied!"); }}><Copy className="w-4 h-4" /></Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default TailwindConverter;
