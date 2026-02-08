import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart } from "lucide-react";

const LoveCalculator = () => {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState<{ score: number; message: string } | null>(null);

  const calculate = () => {
    if (!name1.trim() || !name2.trim()) return;
    const combined = (name1 + name2).toLowerCase().replace(/\s/g, "");
    let hash = 0; for (let i = 0; i < combined.length; i++) { hash = ((hash << 5) - hash) + combined.charCodeAt(i); hash |= 0; }
    const score = Math.abs(hash % 101);
    const messages = score > 80 ? "A perfect match! 💕" : score > 60 ? "Great compatibility! 💛" : score > 40 ? "There's potential! ✨" : score > 20 ? "Friendship is strong! 🤝" : "Opposites attract? 🤔";
    setResult({ score, message: messages });
  };

  return (
    <ToolLayout title="Love Calculator" description="Calculate love compatibility between two names for fun and entertainment" category="Generators" categoryPath="/category/generators" keywords={["love calculator", "compatibility test", "love meter", "fun tool"]} faqs={[
      { question: "How does the Love Calculator work?", answer: "The Love Calculator uses a fun hashing algorithm that combines two names to produce a compatibility score between 0 and 100. It's purely for entertainment and generates consistent results for the same name pair." },
      { question: "Is this scientifically accurate?", answer: "No, this is purely a fun entertainment tool. Real relationship compatibility depends on communication, shared values, mutual respect, and many other personal factors that no algorithm can measure." },
      { question: "Why do I get the same score every time?", answer: "The algorithm is deterministic, meaning the same two names will always produce the same score. This makes results consistent and shareable — you can tell friends to try it themselves." },
      { question: "Does the order of names matter?", answer: "Yes, swapping the order of names may produce a slightly different score since the hash computation is order-dependent. Try both orders for fun!" },
      { question: "Can I use this at parties?", answer: "Absolutely! The Love Calculator is a great icebreaker at parties, gatherings, and social events. Just remember it's all in good fun and not a relationship predictor." }
    ]} howItWorks={[
      { step: 1, title: "Enter Two Names", description: "Type the first person's name and the second person's name in the input fields." },
      { step: 2, title: "Calculate Love Score", description: "Click the Calculate button to generate a compatibility score from 0 to 100." },
      { step: 3, title: "Share the Results", description: "See your compatibility score and a fun message. Share the results with friends for laughs!" }
    ]}>
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4 items-end">
          <div className="space-y-2"><label className="text-sm font-medium">First Name</label><Input value={name1} onChange={(e) => setName1(e.target.value)} placeholder="Enter first name" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Second Name</label><Input value={name2} onChange={(e) => setName2(e.target.value)} placeholder="Enter second name" /></div>
        </div>
        <Button onClick={calculate} className="btn-primary w-full"><Heart className="w-4 h-4 mr-2" />Calculate Love</Button>
        {result && (
          <div className="text-center p-8 rounded-xl bg-secondary/50 border border-border/50">
            <div className="text-6xl font-bold gradient-text mb-2">{result.score}%</div>
            <p className="text-lg text-muted-foreground">{result.message}</p>
            <div className="w-full bg-secondary rounded-full h-4 mt-4"><div className="h-4 rounded-full transition-all duration-1000" style={{ width: `${result.score}%`, background: "var(--gradient-primary)" }} /></div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default LoveCalculator;
