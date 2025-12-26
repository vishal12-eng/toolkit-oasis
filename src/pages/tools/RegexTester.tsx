import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const RegexTester = () => {
  const [pattern, setPattern] = useState("");
  const [text, setText] = useState("");
  const [flags, setFlags] = useState({ g: true, i: false, m: false });

  const result = useMemo(() => {
    if (!pattern || !text) return { matches: [], error: null };
    try {
      const flagStr = Object.entries(flags).filter(([_, v]) => v).map(([k]) => k).join('');
      const regex = new RegExp(pattern, flagStr);
      const matches: { match: string; index: number; groups?: Record<string, string> }[] = [];
      let match;
      
      if (flags.g) {
        while ((match = regex.exec(text)) !== null) {
          matches.push({ match: match[0], index: match.index, groups: match.groups });
        }
      } else {
        match = regex.exec(text);
        if (match) matches.push({ match: match[0], index: match.index, groups: match.groups });
      }
      
      return { matches, error: null };
    } catch (e: any) {
      return { matches: [], error: e.message };
    }
  }, [pattern, text, flags]);

  return (
    <>
      <Helmet>
        <title>Regex Tester - Test Regular Expressions Online | ToolBox Pro</title>
        <meta name="description" content="Test and debug regular expressions in real-time. See matches highlighted with capture groups." />
      </Helmet>
      <ToolLayout
        title="Regex Tester"
        description="Test and debug regular expressions"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["regex", "regular", "expression", "test"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="pattern" className="mb-2 block">Regular Expression</Label>
            <Input
              id="pattern"
              placeholder="[a-z]+@[a-z]+\.[a-z]+"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              className="font-mono"
            />
            {result.error && <p className="text-destructive text-sm mt-2">{result.error}</p>}
          </div>

          <div className="flex flex-wrap gap-4">
            {Object.entries({ g: "Global", i: "Case Insensitive", m: "Multiline" }).map(([key, label]) => (
              <div key={key} className="flex items-center gap-2">
                <Switch
                  checked={flags[key as keyof typeof flags]}
                  onCheckedChange={(v) => setFlags(f => ({ ...f, [key]: v }))}
                  id={key}
                />
                <Label htmlFor={key}>{label}</Label>
              </div>
            ))}
          </div>

          <div>
            <Label htmlFor="text" className="mb-2 block">Test String</Label>
            <Textarea
              id="text"
              placeholder="Enter text to test against..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
            />
          </div>

          <div className="p-4 bg-secondary/50 rounded-lg">
            <p className="font-medium mb-2">
              {result.matches.length} match{result.matches.length !== 1 ? 'es' : ''} found
            </p>
            {result.matches.length > 0 && (
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {result.matches.map((m, i) => (
                  <div key={i} className="p-2 bg-background rounded text-sm font-mono">
                    <span className="text-primary">"{m.match}"</span>
                    <span className="text-muted-foreground ml-2">at index {m.index}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default RegexTester;
