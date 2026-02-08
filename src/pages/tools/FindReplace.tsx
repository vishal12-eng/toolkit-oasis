import { useState, useRef } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Copy, Search } from "lucide-react";
import { toast } from "sonner";

const FindReplace = () => {
  const [text, setText] = useState("");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [result, setResult] = useState("");
  const [count, setCount] = useState(0);

  const doReplace = () => {
    if (!find) return;
    const flags = caseSensitive ? "g" : "gi";
    const regex = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags);
    const matches = text.match(regex);
    setCount(matches?.length || 0);
    setResult(text.replace(regex, replace));
  };

  return (
    <ToolLayout title="Find & Replace" description="Search and replace text with case-sensitive options and match counting" category="Text Tools" categoryPath="/category/text" keywords={["find replace", "search replace", "text editor", "bulk replace"]} faqs={[
      { question: "How does Find & Replace work?", answer: "Enter your text, specify the word or phrase to find, enter the replacement text, and click Replace All. The tool searches through all occurrences and replaces them simultaneously." },
      { question: "Is the search case-sensitive?", answer: "By default, the search is case-insensitive. You can toggle case sensitivity using the checkbox to match exact letter casing." },
      { question: "Can I replace with nothing to delete text?", answer: "Yes, leave the 'Replace with' field empty to effectively delete all occurrences of the search term from your text." },
      { question: "Does it support regular expressions?", answer: "Currently, the tool uses plain text matching with special characters escaped for safety. For regex-based replacement, use our dedicated Regex Tester tool." },
      { question: "How many replacements are made?", answer: "The tool shows the total number of matches found, and all of them are replaced at once. This gives you transparency about how many changes were made." }
    ]} howItWorks={[
      { step: 1, title: "Paste Your Text", description: "Enter or paste the text you want to search through in the main text area." },
      { step: 2, title: "Set Find & Replace", description: "Enter the text to find and optionally enter the replacement text. Toggle case sensitivity if needed." },
      { step: 3, title: "Replace & Copy", description: "Click Replace All to perform the replacement. See the match count and copy the result." }
    ]}>
      <div className="space-y-4">
        <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={8} placeholder="Paste your text here..." />
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="space-y-2"><label className="text-sm font-medium">Find</label><Input value={find} onChange={(e) => setFind(e.target.value)} placeholder="Text to find" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Replace with</label><Input value={replace} onChange={(e) => setReplace(e.target.value)} placeholder="Replacement text" /></div>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} className="rounded" />Case sensitive</label>
          <Button onClick={doReplace} className="btn-primary"><Search className="w-4 h-4 mr-2" />Replace All</Button>
          {count > 0 && <span className="text-sm text-muted-foreground">{count} match{count !== 1 ? "es" : ""} found</span>}
        </div>
        {result && (
          <>
            <Textarea value={result} readOnly rows={8} />
            <Button variant="outline" onClick={() => { navigator.clipboard.writeText(result); toast.success("Copied!"); }}><Copy className="w-4 h-4 mr-2" />Copy Result</Button>
          </>
        )}
      </div>
    </ToolLayout>
  );
};

export default FindReplace;
