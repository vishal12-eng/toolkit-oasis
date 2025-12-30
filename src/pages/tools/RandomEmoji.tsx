import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RefreshCw } from "lucide-react";

const RandomEmoji = () => {
  const [emojis, setEmojis] = useState<string[]>([]);
  const emojiList = ["😀","😂","🥹","😊","😎","🤔","😍","🥳","😴","🤯","👍","👏","🙌","💪","🎉","🔥","⭐","❤️","💯","🎯","🚀","💡","✨","🌟","🎨","🎭","🎪","🎢","🌈","☀️","🌙","⚡","🍕","🍔","🍦","☕","🎵","🎸","⚽","🏀","🎮","📱","💻","📸","🎬","📚","✈️","🚗","🏠","🌍"];

  const generate = () => {
    setEmojis(Array.from({ length: 20 }, () => emojiList[Math.floor(Math.random() * emojiList.length)]));
  };

  return (
    <>
      <Helmet><title>Random Emoji Generator</title></Helmet>
      <ToolLayout title="Random Emoji Generator" description="Generate random emojis" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate Emojis</Button>
          {emojis.length > 0 && (
            <Card><CardContent className="p-6">
              <div className="flex flex-wrap gap-4 text-4xl justify-center">
                {emojis.map((e, i) => <span key={i} className="cursor-pointer hover:scale-125 transition-transform" onClick={() => { navigator.clipboard.writeText(e); }}>{e}</span>)}
              </div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default RandomEmoji;
