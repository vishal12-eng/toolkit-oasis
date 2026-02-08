import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Code } from "lucide-react";
import { toast } from "sonner";

const HtmlTableGenerator = () => {
  const [rows, setRows] = useState(3); const [cols, setCols] = useState(3);
  const [data, setData] = useState<string[][]>(Array.from({ length: 3 }, () => Array(3).fill("")));
  const [html, setHtml] = useState("");

  const updateCell = (r: number, c: number, val: string) => {
    const nd = data.map(row => [...row]); nd[r][c] = val; setData(nd);
  };

  const resize = (r: number, c: number) => {
    const nd = Array.from({ length: r }, (_, ri) => Array.from({ length: c }, (_, ci) => data[ri]?.[ci] || ""));
    setData(nd); setRows(r); setCols(c);
  };

  const generate = () => {
    const headerRow = `  <tr>\n${data[0].map(c => `    <th>${c || "&nbsp;"}</th>`).join("\n")}\n  </tr>`;
    const bodyRows = data.slice(1).map(r => `  <tr>\n${r.map(c => `    <td>${c || "&nbsp;"}</td>`).join("\n")}\n  </tr>`).join("\n");
    setHtml(`<table>\n<thead>\n${headerRow}\n</thead>\n<tbody>\n${bodyRows}\n</tbody>\n</table>`);
  };

  return (
    <ToolLayout title="HTML Table Generator" description="Create HTML tables visually with header styling and clean code output" category="Developer Tools" categoryPath="/category/developer" keywords={["html table", "table generator", "html code", "web table"]} faqs={[
      { question: "How do I create an HTML table?", answer: "Enter your data in the grid by clicking each cell and typing. The first row automatically becomes the table header (th elements). Click Generate to get clean, semantic HTML code." },
      { question: "Can I customize the number of rows and columns?", answer: "Yes, use the Rows and Cols inputs to resize the table. You can add up to 20 rows and 10 columns. Existing data is preserved when resizing." },
      { question: "Is the generated HTML semantic?", answer: "Yes, the tool generates proper semantic HTML with thead, tbody, th, and td elements. This ensures accessibility and proper styling with CSS frameworks." },
      { question: "Can I style the generated table?", answer: "The generated HTML is unstyled, allowing you to apply any CSS framework or custom styles. It works great with Tailwind CSS, Bootstrap, or vanilla CSS." },
      { question: "What if I need a responsive table?", answer: "Wrap the generated table in a div with overflow-x: auto for horizontal scrolling on mobile. Many CSS frameworks provide responsive table utilities out of the box." }
    ]} howItWorks={[
      { step: 1, title: "Set Dimensions", description: "Choose the number of rows and columns for your table using the size inputs." },
      { step: 2, title: "Enter Data", description: "Click each cell in the grid and enter your content. The first row becomes the table header." },
      { step: 3, title: "Generate & Copy", description: "Click Generate to create clean HTML code. Copy it for use in your website or application." }
    ]}>
      <div className="space-y-4">
        <div className="flex gap-4 items-end">
          <div className="space-y-1"><label className="text-xs font-medium">Rows</label><input type="number" value={rows} onChange={(e) => resize(Math.max(2, Math.min(20, parseInt(e.target.value) || 2)), cols)} className="w-20 px-3 py-2 rounded-lg border border-border bg-secondary/50 text-sm" /></div>
          <div className="space-y-1"><label className="text-xs font-medium">Cols</label><input type="number" value={cols} onChange={(e) => resize(rows, Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))} className="w-20 px-3 py-2 rounded-lg border border-border bg-secondary/50 text-sm" /></div>
        </div>
        <div className="overflow-x-auto rounded-xl border border-border/50">
          <table className="w-full">
            {data.map((row, ri) => (
              <tr key={ri} className={ri === 0 ? "bg-secondary/80" : "border-t border-border/30"}>
                {row.map((cell, ci) => (
                  <td key={ci} className="p-1"><input value={cell} onChange={(e) => updateCell(ri, ci, e.target.value)} className="w-full px-3 py-2 bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 rounded" placeholder={ri === 0 ? `Header ${ci+1}` : ""} /></td>
                ))}
              </tr>
            ))}
          </table>
        </div>
        <div className="flex gap-3">
          <Button onClick={generate} className="btn-primary"><Code className="w-4 h-4 mr-2" />Generate HTML</Button>
          {html && <Button variant="outline" onClick={() => { navigator.clipboard.writeText(html); toast.success("Copied!"); }}><Copy className="w-4 h-4 mr-2" />Copy</Button>}
        </div>
        {html && <pre className="p-4 rounded-xl bg-secondary/80 font-mono text-xs overflow-x-auto max-h-80">{html}</pre>}
      </div>
    </ToolLayout>
  );
};

export default HtmlTableGenerator;
