import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Copy, Plus, Minus, Table, Wand2 } from "lucide-react";
import { toast } from "sonner";

const MarkdownTableGenerator = () => {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [data, setData] = useState<string[][]>([
    ["Header 1", "Header 2", "Header 3"],
    ["Row 1 Col 1", "Row 1 Col 2", "Row 1 Col 3"],
    ["Row 2 Col 1", "Row 2 Col 2", "Row 2 Col 3"]
  ]);
  const [output, setOutput] = useState("");
  const [alignment, setAlignment] = useState<("left" | "center" | "right")[]>(["left", "left", "left"]);

  const updateDimensions = (newRows: number, newCols: number) => {
    const newData: string[][] = [];
    for (let i = 0; i < newRows; i++) {
      const row: string[] = [];
      for (let j = 0; j < newCols; j++) {
        row.push(data[i]?.[j] || (i === 0 ? `Header ${j + 1}` : `Row ${i} Col ${j + 1}`));
      }
      newData.push(row);
    }
    setData(newData);
    setRows(newRows);
    setCols(newCols);
    
    // Update alignment array
    const newAlignment = [...alignment];
    while (newAlignment.length < newCols) {
      newAlignment.push("left");
    }
    setAlignment(newAlignment.slice(0, newCols));
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    const newData = [...data];
    newData[rowIndex][colIndex] = value;
    setData(newData);
  };

  const toggleAlignment = (colIndex: number) => {
    const newAlignment = [...alignment];
    const order: ("left" | "center" | "right")[] = ["left", "center", "right"];
    const currentIndex = order.indexOf(newAlignment[colIndex]);
    newAlignment[colIndex] = order[(currentIndex + 1) % 3];
    setAlignment(newAlignment);
  };

  const getAlignmentSymbol = (align: "left" | "center" | "right") => {
    switch (align) {
      case "left": return ":---";
      case "center": return ":---:";
      case "right": return "---:";
    }
  };

  const generateMarkdown = () => {
    if (data.length < 1) return;

    const lines: string[] = [];
    
    // Header row
    lines.push(`| ${data[0].join(" | ")} |`);
    
    // Alignment row
    const alignRow = alignment.map(a => getAlignmentSymbol(a));
    lines.push(`| ${alignRow.join(" | ")} |`);
    
    // Data rows
    for (let i = 1; i < data.length; i++) {
      lines.push(`| ${data[i].join(" | ")} |`);
    }

    setOutput(lines.join("\n"));
    toast.success("Markdown table generated!");
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
    toast.success("Markdown copied to clipboard!");
  };

  const faqItems = [
    {
      question: "What is Markdown table syntax?",
      answer: "Markdown tables use pipes (|) to separate columns and hyphens (-) for the header separator. Colons (:) indicate text alignment within columns."
    },
    {
      question: "How do I set column alignment?",
      answer: "Click the alignment button on each column header to cycle through left, center, and right alignment. This adds colons to the separator row."
    },
    {
      question: "Where can I use Markdown tables?",
      answer: "Markdown tables work in GitHub README files, documentation sites, Reddit, Discord, Notion, Obsidian, and most Markdown editors."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Set dimensions", description: "Set the number of rows and columns" },
    { step: 2, title: "Fill content", description: "Fill in the table cells with your content" },
    { step: 3, title: "Set alignment", description: "Click alignment buttons to set column alignment" },
    { step: 4, title: "Generate", description: "Generate and copy the Markdown code" }
  ];

  return (
    <ToolLayout
      title="Markdown Table Generator"
      description="Create formatted Markdown tables visually with alignment options"
      category="developer"
      categoryPath="/category/developer"
      keywords={["markdown table", "table generator", "github markdown", "readme table", "markdown syntax"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Label>Rows:</Label>
            <Button
              variant="outline"
              size="icon"
              onClick={() => rows > 2 && updateDimensions(rows - 1, cols)}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-mono">{rows}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => updateDimensions(rows + 1, cols)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Label>Columns:</Label>
            <Button
              variant="outline"
              size="icon"
              onClick={() => cols > 1 && updateDimensions(rows, cols - 1)}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-mono">{cols}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => updateDimensions(rows, cols + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-fit space-y-1">
            {/* Alignment buttons */}
            <div className="flex gap-1 mb-2">
              <div className="w-8" />
              {alignment.map((align, colIndex) => (
                <Button
                  key={colIndex}
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleAlignment(colIndex)}
                  className="w-32 text-xs"
                >
                  {align.charAt(0).toUpperCase() + align.slice(1)}
                </Button>
              ))}
            </div>
            
            {/* Table cells */}
            {data.map((row, rowIndex) => (
              <div key={rowIndex} className="flex gap-1 items-center">
                <div className="w-8 text-xs text-muted-foreground">
                  {rowIndex === 0 ? "H" : rowIndex}
                </div>
                {row.map((cell, colIndex) => (
                  <Input
                    key={colIndex}
                    value={cell}
                    onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                    className={`w-32 ${rowIndex === 0 ? "font-bold" : ""} bg-background/50`}
                    placeholder={rowIndex === 0 ? "Header" : "Cell"}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={generateMarkdown} className="flex-1">
            <Table className="mr-2 h-4 w-4" />
            Generate Markdown
          </Button>
          <Button variant="outline" onClick={copyOutput} disabled={!output}>
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>
        </div>

        {output && (
          <div className="space-y-2">
            <Label>Generated Markdown</Label>
            <Textarea
              readOnly
              value={output}
              className="min-h-[150px] font-mono text-sm bg-background/50 border-border/50"
            />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default MarkdownTableGenerator;
