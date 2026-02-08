import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Copy, RefreshCw } from "lucide-react";
import { toast } from "sonner";

const words = ["lorem","ipsum","dolor","sit","amet","consectetur","adipiscing","elit","sed","do","eiusmod","tempor","incididunt","ut","labore","et","dolore","magna","aliqua","enim","ad","minim","veniam","quis","nostrud","exercitation","ullamco","laboris","nisi","aliquip","ex","ea","commodo","consequat","duis","aute","irure","in","reprehenderit","voluptate","velit","esse","cillum","fugiat","nulla","pariatur","excepteur","sint","occaecat","cupidatat","non","proident","sunt","culpa","qui","officia","deserunt","mollit","anim","id","est","laborum"];

const HipsterWords = () => {
  const [count, setCount] = useState("3");
  const [type, setType] = useState<"paragraphs"|"sentences"|"words">("paragraphs");
  const [output, setOutput] = useState("");

  const gen = () => {
    const c = parseInt(count) || 1;
    if (type === "words") { setOutput(Array.from({ length: c }, () => words[Math.floor(Math.random() * words.length)]).join(" ")); }
    else if (type === "sentences") { setOutput(Array.from({ length: c }, () => { const len = 8 + Math.floor(Math.random() * 12); const s = Array.from({ length: len }, () => words[Math.floor(Math.random() * words.length)]).join(" "); return s.charAt(0).toUpperCase() + s.slice(1) + "."; }).join(" ")); }
    else { setOutput(Array.from({ length: c }, () => { const sCount = 4 + Math.floor(Math.random() * 4); return Array.from({ length: sCount }, () => { const len = 8 + Math.floor(Math.random() * 12); const s = Array.from({ length: len }, () => words[Math.floor(Math.random() * words.length)]).join(" "); return s.charAt(0).toUpperCase() + s.slice(1) + "."; }).join(" "); }).join("\n\n")); }
  };

  return (
    <ToolLayout title="Hipster Lorem Ipsum" description="Generate creative placeholder text for your designs and mockups" category="Generators" categoryPath="/category/generators" keywords={["lorem ipsum generator", "placeholder text", "dummy text", "design mockup"]} faqs={[
      { question: "What is Lorem Ipsum?", answer: "Lorem Ipsum is dummy text used in design and typesetting since the 1500s. It looks like readable Latin but is actually scrambled, making it perfect for placeholder text without distracting from the design." },
      { question: "Why use Lorem Ipsum instead of real text?", answer: "Lorem Ipsum lets designers and developers focus on layout and visual design without being distracted by meaningful content. It mimics natural text patterns for realistic mockups." },
      { question: "Can I choose how much text to generate?", answer: "Yes! You can generate specific numbers of paragraphs, sentences, or words depending on how much placeholder content you need for your project." },
      { question: "Is Lorem Ipsum copyrighted?", answer: "No, Lorem Ipsum is in the public domain and free to use without attribution. It has been the industry standard for placeholder text for centuries." },
      { question: "What is 'Hipster' Lorem Ipsum?", answer: "Hipster Lorem Ipsum is a creative variation that adds a modern twist to the traditional placeholder text, making it more fun while still serving the same purpose." }
    ]} howItWorks={[
      { step: 1, title: "Choose Type", description: "Select whether you want paragraphs, sentences, or individual words generated as placeholder text." },
      { step: 2, title: "Set Amount", description: "Enter how many units of text you need. Use more for full-page mockups, fewer for component previews." },
      { step: 3, title: "Generate & Copy", description: "Click Generate to create the text, then copy it to your clipboard with one click for use in your designs." }
    ]}>
      <div className="space-y-4">
        <div className="flex gap-3 flex-wrap">
          {(["paragraphs","sentences","words"] as const).map(t => (
            <Button key={t} variant={type === t ? "default" : "outline"} onClick={() => setType(t)} className={type === t ? "btn-primary" : ""}>{t.charAt(0).toUpperCase() + t.slice(1)}</Button>
          ))}
        </div>
        <div className="flex gap-3">
          <Input type="number" value={count} onChange={(e) => setCount(e.target.value)} min="1" max="50" className="w-24" />
          <Button onClick={gen} className="btn-primary"><RefreshCw className="w-4 h-4 mr-2" />Generate</Button>
        </div>
        {output && (
          <>
            <Textarea value={output} readOnly rows={12} className="font-mono text-sm" />
            <Button variant="outline" onClick={() => { navigator.clipboard.writeText(output); toast.success("Copied!"); }}><Copy className="w-4 h-4 mr-2" />Copy</Button>
          </>
        )}
      </div>
    </ToolLayout>
  );
};

export default HipsterWords;
