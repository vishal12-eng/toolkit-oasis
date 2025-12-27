import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Sparkles } from "lucide-react";

const SqlFormatter = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatSql = () => {
    try {
      let sql = input.trim();
      const keywords = [
        "SELECT", "FROM", "WHERE", "AND", "OR", "ORDER BY", "GROUP BY",
        "HAVING", "JOIN", "LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "OUTER JOIN",
        "ON", "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM",
        "CREATE TABLE", "ALTER TABLE", "DROP TABLE", "LIMIT", "OFFSET",
        "UNION", "UNION ALL", "AS", "DISTINCT", "COUNT", "SUM", "AVG", "MAX", "MIN"
      ];
      
      // Uppercase keywords
      keywords.forEach(kw => {
        const regex = new RegExp(`\\b${kw}\\b`, "gi");
        sql = sql.replace(regex, kw);
      });
      
      // Add newlines before major clauses
      const majorClauses = ["SELECT", "FROM", "WHERE", "ORDER BY", "GROUP BY", "HAVING", "LIMIT", "JOIN", "LEFT JOIN", "RIGHT JOIN", "INNER JOIN"];
      majorClauses.forEach(clause => {
        sql = sql.replace(new RegExp(`\\b${clause}\\b`, "g"), `\n${clause}`);
      });
      
      // Add newlines after AND/OR with indentation
      sql = sql.replace(/\bAND\b/g, "\n  AND");
      sql = sql.replace(/\bOR\b/g, "\n  OR");
      
      // Add newlines after commas in SELECT
      sql = sql.replace(/,\s*/g, ",\n  ");
      
      // Clean up
      sql = sql.replace(/^\n+/, "").trim();
      
      setOutput(sql);
      toast.success("SQL formatted!");
    } catch {
      toast.error("Error formatting SQL");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>SQL Formatter - Format SQL Queries Online | ToolBox Pro</title>
        <meta name="description" content="Format and beautify SQL queries instantly. Free online SQL formatter tool." />
      </Helmet>
      <ToolLayout
        title="SQL Formatter"
        description="Format and beautify SQL queries"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["sql", "format", "beautify", "query"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="input" className="mb-2 block">SQL Query</Label>
            <Textarea
              id="input"
              placeholder="Paste your SQL query here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          <Button onClick={formatSql} className="w-full">
            <Sparkles className="w-4 h-4 mr-2" />
            Format SQL
          </Button>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Formatted SQL</Label>
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
              <Textarea
                value={output}
                readOnly
                rows={12}
                className="font-mono text-sm bg-secondary"
              />
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default SqlFormatter;
