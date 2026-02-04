import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye } from "lucide-react";
import { toast } from "sonner";

const CsvViewer = () => {
  const [csv, setCsv] = useState("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<string[][]>([]);

  const parseCSV = () => {
    if (!csv.trim()) {
      toast.error("Please enter CSV data");
      return;
    }

    const lines = csv.trim().split("\n");
    const parseLine = (line: string) => {
      const result: string[] = [];
      let current = "";
      let inQuotes = false;
      
      for (const char of line) {
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === "," && !inQuotes) {
          result.push(current.trim());
          current = "";
        } else {
          current += char;
        }
      }
      result.push(current.trim());
      return result;
    };

    const headerRow = parseLine(lines[0]);
    const dataRows = lines.slice(1).map(parseLine);

    setHeaders(headerRow);
    setRows(dataRows);
    toast.success(`Parsed ${dataRows.length} rows`);
  };

  return (
    <ToolLayout
      title="CSV Viewer"
      description="View and explore CSV data in a formatted table"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["csv viewer", "csv parser", "csv table", "data viewer"]}
      faqs={[
        { question: "What CSV formats are supported?", answer: "Standard comma-separated values with optional quotes for fields containing commas." },
        { question: "Is there a row limit?", answer: "For best performance, keep data under 1000 rows." }
      ]}
      howItWorks={[
        { step: 1, title: "Paste CSV", description: "Enter your CSV data with headers" },
        { step: 2, title: "Parse", description: "Convert to a readable table" },
        { step: 3, title: "Explore", description: "View and analyze your data" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>CSV Data</Label>
          <Textarea
            placeholder="name,email,age&#10;John,john@example.com,25&#10;Jane,jane@example.com,30"
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            className="min-h-[150px] mt-2 font-mono text-sm"
          />
        </div>

        <Button onClick={parseCSV}>
          <Eye className="w-4 h-4 mr-2" />
          View Table
        </Button>

        {headers.length > 0 && (
          <div className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  {headers.map((h, i) => (
                    <TableHead key={i} className="font-semibold">{h}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.slice(0, 100).map((row, i) => (
                  <TableRow key={i}>
                    {row.map((cell, j) => (
                      <TableCell key={j}>{cell}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {rows.length > 100 && (
              <p className="text-sm text-muted-foreground text-center mt-4">
                Showing first 100 of {rows.length} rows
              </p>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CsvViewer;
