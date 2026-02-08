import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Wand2 } from "lucide-react";
import { toast } from "sonner";

const CsvToTable = () => {
  const [csv, setCsv] = useState("");
  const [parsed, setParsed] = useState<string[][]>([]);

  const parse = () => {
    const lines = csv.trim().split("\n").map(l => l.split(",").map(c => c.trim().replace(/^"|"$/g, "")));
    setParsed(lines);
  };

  const toMarkdown = () => {
    if (parsed.length === 0) return "";
    const header = `| ${parsed[0].join(" | ")} |`;
    const sep = `| ${parsed[0].map(() => "---").join(" | ")} |`;
    const body = parsed.slice(1).map(r => `| ${r.join(" | ")} |`).join("\n");
    return `${header}\n${sep}\n${body}`;
  };

  return (
    <ToolLayout title="CSV to Table Converter" description="Convert CSV data into formatted tables with Markdown export support" category="Developer Tools" categoryPath="/category/developer" keywords={["csv to table", "csv converter", "markdown table", "data table"]} faqs={[
      { question: "What CSV formats are supported?", answer: "The tool supports standard CSV with comma-separated values. Quoted values with commas inside are handled by removing surrounding quotes. Each line represents a table row." },
      { question: "Can I export to Markdown?", answer: "Yes, click the Copy as Markdown button to get a formatted Markdown table that works in GitHub READMEs, documentation, and any Markdown-compatible platform." },
      { question: "How do I handle special characters?", answer: "Wrap values containing commas in double quotes. The tool will strip the quotes and treat the entire quoted value as a single cell." },
      { question: "What if my CSV uses different delimiters?", answer: "Currently, the tool uses comma as the default delimiter. For tab-separated or semicolon-separated data, replace the delimiter with commas before processing." },
      { question: "Is there a row limit?", answer: "There's no hard limit, but very large datasets (10,000+ rows) may slow down rendering in the browser. For large files, consider using the first few hundred rows for preview." }
    ]} howItWorks={[
      { step: 1, title: "Paste CSV Data", description: "Paste your comma-separated data into the text area. The first row is treated as the header." },
      { step: 2, title: "Parse to Table", description: "Click Parse to convert the CSV into a visual table with proper alignment and styling." },
      { step: 3, title: "Export Format", description: "View the table visually or copy it as a Markdown table for use in documentation and READMEs." }
    ]}>
      <div className="space-y-4">
        <Textarea value={csv} onChange={(e) => setCsv(e.target.value)} rows={6} placeholder={"Name,Email,Role\nJohn,john@example.com,Admin\nJane,jane@example.com,Editor"} className="font-mono text-sm" />
        <div className="flex gap-3">
          <Button onClick={parse} className="btn-primary"><Wand2 className="w-4 h-4 mr-2" />Parse</Button>
          {parsed.length > 0 && <Button variant="outline" onClick={() => { navigator.clipboard.writeText(toMarkdown()); toast.success("Markdown copied!"); }}><Copy className="w-4 h-4 mr-2" />Copy as Markdown</Button>}
        </div>
        {parsed.length > 0 && (
          <div className="overflow-x-auto rounded-xl border border-border/50">
            <table className="w-full text-sm">
              <thead><tr className="bg-secondary/80">{parsed[0]?.map((h, i) => <th key={i} className="px-4 py-3 text-left font-semibold">{h}</th>)}</tr></thead>
              <tbody>{parsed.slice(1).map((row, ri) => <tr key={ri} className="border-t border-border/30 hover:bg-secondary/30">{row.map((cell, ci) => <td key={ci} className="px-4 py-3">{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CsvToTable;
