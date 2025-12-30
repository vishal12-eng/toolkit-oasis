import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const RandomSentence = () => {
  const [sentences, setSentences] = useState<string[]>([]);
  const [count, setCount] = useState(5);

  const subjects = ["The cat", "A dog", "The teacher", "My friend", "The scientist", "A bird", "The programmer", "The artist"];
  const verbs = ["runs", "jumps", "thinks", "creates", "discovers", "writes", "builds", "explores"];
  const adverbs = ["quickly", "slowly", "carefully", "happily", "mysteriously", "boldly", "quietly", "eagerly"];
  const objects = ["in the park", "at home", "near the river", "in the city", "under the stars", "through the forest", "across the bridge", "around the world"];

  const generate = () => {
    setSentences(Array.from({ length: count }, () => {
      const s = subjects[Math.floor(Math.random() * subjects.length)];
      const v = verbs[Math.floor(Math.random() * verbs.length)];
      const a = adverbs[Math.floor(Math.random() * adverbs.length)];
      const o = objects[Math.floor(Math.random() * objects.length)];
      return `${s} ${a} ${v} ${o}.`;
    }));
  };

  return (
    <>
      <Helmet><title>Random Sentence Generator</title></Helmet>
      <ToolLayout title="Random Sentence Generator" description="Generate random sentences" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <div className="flex gap-4 items-end">
            <div className="w-32"><Label>Count</Label><Input type="number" min={1} max={20} value={count} onChange={(e) => setCount(parseInt(e.target.value) || 5)} /></div>
            <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate</Button>
          </div>
          {sentences.length > 0 && (
            <Card><CardContent className="p-4 space-y-2">
              {sentences.map((s, i) => <p key={i} className="text-lg">{s}</p>)}
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default RandomSentence;
