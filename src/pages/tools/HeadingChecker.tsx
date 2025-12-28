import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface HeadingItem {
  level: number;
  text: string;
  issues: string[];
}

const HeadingChecker = () => {
  const [html, setHtml] = useState("");
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [issues, setIssues] = useState<string[]>([]);
  const [analyzed, setAnalyzed] = useState(false);

  const analyzeHeadings = () => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const foundHeadings: HeadingItem[] = [];
    const globalIssues: string[] = [];
    
    // Find all headings
    for (let i = 1; i <= 6; i++) {
      doc.querySelectorAll(`h${i}`).forEach(h => {
        foundHeadings.push({
          level: i,
          text: h.textContent?.trim() || '',
          issues: []
        });
      });
    }

    // Sort by document order
    const allHeadings = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const orderedHeadings: HeadingItem[] = [];
    allHeadings.forEach(h => {
      const level = parseInt(h.tagName.charAt(1));
      orderedHeadings.push({
        level,
        text: h.textContent?.trim() || '',
        issues: []
      });
    });

    // Check for issues
    const h1Count = orderedHeadings.filter(h => h.level === 1).length;
    if (h1Count === 0) {
      globalIssues.push("Missing H1 tag - every page should have exactly one H1");
    } else if (h1Count > 1) {
      globalIssues.push(`Multiple H1 tags found (${h1Count}) - use only one H1 per page`);
    }

    // Check for skipped levels
    for (let i = 1; i < orderedHeadings.length; i++) {
      const prev = orderedHeadings[i - 1].level;
      const curr = orderedHeadings[i].level;
      if (curr > prev + 1) {
        orderedHeadings[i].issues.push(`Skipped heading level: H${prev} → H${curr}`);
      }
    }

    // Check for empty headings
    orderedHeadings.forEach(h => {
      if (!h.text) {
        h.issues.push("Empty heading text");
      }
    });

    setHeadings(orderedHeadings);
    setIssues(globalIssues);
    setAnalyzed(true);
  };

  const getIcon = (heading: HeadingItem) => {
    if (heading.issues.length > 0) return <XCircle className="w-4 h-4 text-red-500" />;
    return <CheckCircle className="w-4 h-4 text-green-500" />;
  };

  return (
    <ToolLayout
      title="Heading Structure Checker"
      description="Analyze HTML heading hierarchy (H1-H6) for SEO and accessibility"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["heading", "h1", "h2", "structure", "seo", "accessibility"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Paste HTML Code</label>
          <Textarea
            placeholder="Paste your HTML code here to analyze heading structure..."
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            rows={8}
            className="bg-secondary font-mono text-sm"
          />
        </div>
        
        <Button onClick={analyzeHeadings} className="w-full">
          Analyze Heading Structure
        </Button>

        {analyzed && (
          <div className="space-y-6">
            {/* Global Issues */}
            {issues.length > 0 && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <h3 className="font-medium text-red-500 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Issues Found
                </h3>
                <ul className="text-sm space-y-1">
                  {issues.map((issue, i) => (
                    <li key={i} className="text-red-400">{issue}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Heading Outline */}
            {headings.length > 0 ? (
              <div className="space-y-3">
                <h3 className="font-semibold">Heading Outline ({headings.length} headings)</h3>
                <div className="p-4 bg-secondary rounded-lg space-y-2">
                  {headings.map((heading, i) => (
                    <div 
                      key={i} 
                      className="flex items-start gap-2"
                      style={{ paddingLeft: `${(heading.level - 1) * 20}px` }}
                    >
                      {getIcon(heading)}
                      <span className={`px-2 py-0.5 rounded text-xs font-mono ${
                        heading.level === 1 ? "bg-primary/20 text-primary" : "bg-muted"
                      }`}>
                        H{heading.level}
                      </span>
                      <span className="flex-1">{heading.text || "(empty)"}</span>
                    </div>
                  ))}
                </div>
                
                {headings.some(h => h.issues.length > 0) && (
                  <div className="space-y-2">
                    {headings.filter(h => h.issues.length > 0).map((h, i) => (
                      <div key={i} className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-sm">
                        <strong>H{h.level}:</strong> {h.text || "(empty)"}
                        <ul className="mt-1 text-yellow-400">
                          {h.issues.map((issue, j) => (
                            <li key={j}>• {issue}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-center text-muted-foreground">No headings found in the HTML</p>
            )}

            {/* Stats */}
            <div className="grid grid-cols-6 gap-2">
              {[1, 2, 3, 4, 5, 6].map(level => (
                <div key={level} className="p-3 bg-secondary rounded-lg text-center">
                  <div className="font-bold">{headings.filter(h => h.level === level).length}</div>
                  <div className="text-xs text-muted-foreground">H{level}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default HeadingChecker;
