import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Copy, ArrowUpDown } from "lucide-react";

const SortLines = () => {
  const [input, setInput] = useState("");
  const [descending, setDescending] = useState(false);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [numeric, setNumeric] = useState(false);
  const [removeEmpty, setRemoveEmpty] = useState(false);

  const sortLines = (): string => {
    if (!input) return "";
    let lines = input.split("\n");
    
    if (removeEmpty) {
      lines = lines.filter(l => l.trim());
    }
    
    lines.sort((a, b) => {
      let valA = caseSensitive ? a : a.toLowerCase();
      let valB = caseSensitive ? b : b.toLowerCase();
      
      if (numeric) {
        const numA = parseFloat(valA) || 0;
        const numB = parseFloat(valB) || 0;
        return descending ? numB - numA : numA - numB;
      }
      
      return descending ? valB.localeCompare(valA) : valA.localeCompare(valB);
    });
    
    return lines.join("\n");
  };

  const output = sortLines();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>Sort Lines Online - Alphabetical & Numeric Sorting | ToolBox Pro</title>
        <meta name="description" content="Sort lines alphabetically or numerically. Free online line sorter with ascending/descending options." />
        <meta name="keywords" content="sort lines, alphabetical sort, numeric sort, order lines, line sorter" />
      </Helmet>
      <ToolLayout
        title="Sort Lines"
        description="Sort lines alphabetically or numerically"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["sort", "lines", "alphabetical", "order"]}
      >
        <div className="space-y-6">
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Switch checked={descending} onCheckedChange={setDescending} id="desc" />
              <Label htmlFor="desc">Descending (Z-A)</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={numeric} onCheckedChange={setNumeric} id="numeric" />
              <Label htmlFor="numeric">Numeric Sort</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={caseSensitive} onCheckedChange={setCaseSensitive} id="case" />
              <Label htmlFor="case">Case Sensitive</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={removeEmpty} onCheckedChange={setRemoveEmpty} id="empty" />
              <Label htmlFor="empty">Remove Empty Lines</Label>
            </div>
          </div>

          <div>
            <Label htmlFor="input" className="mb-2 block">Input Text (one item per line)</Label>
            <Textarea
              id="input"
              placeholder="Enter lines to sort..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Sorted Lines</Label>
              <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={8}
              className="font-mono bg-secondary"
              placeholder="Sorted lines will appear here..."
            />
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default SortLines;
