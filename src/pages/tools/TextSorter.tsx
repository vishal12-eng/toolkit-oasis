import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowDownAZ, ArrowUpAZ, Shuffle, Copy } from "lucide-react";
import { toast } from "sonner";

const TextSorter = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const sort = (mode: string) => {
    const lines = input.split("\n").filter(l => l.trim());
    let sorted: string[];
    switch (mode) {
      case "az": sorted = [...lines].sort((a, b) => a.localeCompare(b)); break;
      case "za": sorted = [...lines].sort((a, b) => b.localeCompare(a)); break;
      case "length-asc": sorted = [...lines].sort((a, b) => a.length - b.length); break;
      case "length-desc": sorted = [...lines].sort((a, b) => b.length - a.length); break;
      case "shuffle": sorted = [...lines].sort(() => Math.random() - 0.5); break;
      case "unique": sorted = [...new Set(lines)]; break;
      case "reverse": sorted = [...lines].reverse(); break;
      default: sorted = lines;
    }
    setOutput(sorted.join("\n"));
  };

  return (
    <ToolLayout title="Advanced Text Sorter" description="Sort text lines alphabetically, by length, remove duplicates, shuffle, or reverse order" category="Text Tools" categoryPath="/category/text" keywords={["text sorter", "sort lines", "alphabetical sort", "remove duplicates"]} faqs={[
      { question: "How does alphabetical sorting work?", answer: "Alphabetical sorting uses locale-aware comparison to properly handle accented characters, case sensitivity, and different languages. It sorts A-Z by default, with an option for Z-A reverse order." },
      { question: "Can I sort by line length?", answer: "Yes, you can sort lines from shortest to longest or longest to shortest. This is useful for organizing code, lists, or finding the longest/shortest entries in your data." },
      { question: "What does Remove Duplicates do?", answer: "Remove Duplicates keeps only the first occurrence of each unique line, removing all exact duplicates. This is case-sensitive, so 'Hello' and 'hello' are treated as different lines." },
      { question: "How does Shuffle work?", answer: "Shuffle randomizes the order of all lines using a random sorting algorithm. Each click produces a different random arrangement, useful for randomizing lists or quiz questions." },
      { question: "Can I sort numbers?", answer: "The alphabetical sort handles numbers lexicographically (1, 10, 2 instead of 1, 2, 10). For numeric sorting, ensure numbers are padded with leading zeros or use a dedicated number sorter." }
    ]} howItWorks={[
      { step: 1, title: "Paste Your Text", description: "Enter or paste multi-line text in the input field. Each line will be treated as a separate item to sort." },
      { step: 2, title: "Choose Sort Method", description: "Click one of the sort buttons: A-Z, Z-A, by length, shuffle, remove duplicates, or reverse order." },
      { step: 3, title: "Copy Results", description: "The sorted text appears in the output area. Copy it to your clipboard with one click for use anywhere." }
    ]}>
      <div className="space-y-4">
        <Textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} placeholder="Enter text with one item per line..." />
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => sort("az")} variant="outline" size="sm"><ArrowDownAZ className="w-4 h-4 mr-1" />A → Z</Button>
          <Button onClick={() => sort("za")} variant="outline" size="sm"><ArrowUpAZ className="w-4 h-4 mr-1" />Z → A</Button>
          <Button onClick={() => sort("length-asc")} variant="outline" size="sm">Short → Long</Button>
          <Button onClick={() => sort("length-desc")} variant="outline" size="sm">Long → Short</Button>
          <Button onClick={() => sort("shuffle")} variant="outline" size="sm"><Shuffle className="w-4 h-4 mr-1" />Shuffle</Button>
          <Button onClick={() => sort("unique")} variant="outline" size="sm">Unique</Button>
          <Button onClick={() => sort("reverse")} variant="outline" size="sm">Reverse</Button>
        </div>
        {output && (
          <>
            <Textarea value={output} readOnly rows={8} />
            <Button variant="outline" onClick={() => { navigator.clipboard.writeText(output); toast.success("Copied!"); }}><Copy className="w-4 h-4 mr-2" />Copy</Button>
          </>
        )}
      </div>
    </ToolLayout>
  );
};

export default TextSorter;
