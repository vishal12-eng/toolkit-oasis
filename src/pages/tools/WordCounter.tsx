import { useState, useEffect } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";

const WordCounter = () => {
  const [text, setText] = useState("");
  const [stats, setStats] = useState({
    characters: 0,
    charactersNoSpaces: 0,
    words: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: "0 min"
  });

  useEffect(() => {
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim()).length || (text.trim() ? 1 : 0);
    const readingTime = Math.ceil(words / 200);

    setStats({
      characters,
      charactersNoSpaces,
      words,
      sentences,
      paragraphs,
      readingTime: readingTime === 0 ? "< 1 min" : `${readingTime} min`
    });
  }, [text]);

  const statItems = [
    { label: "Characters", value: stats.characters },
    { label: "Characters (no spaces)", value: stats.charactersNoSpaces },
    { label: "Words", value: stats.words },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Reading Time", value: stats.readingTime }
  ];

  return (
    <>
      <Helmet>
        <title>Word Counter - Free Online Word Count Tool | ToolHub</title>
        <meta name="description" content="Free online word counter tool. Count words, characters, sentences, and paragraphs instantly. Calculate reading time for your content." />
        <meta name="keywords" content="word counter, character counter, word count, text analysis, reading time calculator" />
      </Helmet>
      <ToolLayout
        title="Word Counter"
        description="Count words, characters, sentences, and paragraphs in your text"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["word count", "character count", "text analysis"]}
      >
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {statItems.map(item => (
              <div key={item.label} className="bg-secondary/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{item.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Text Area */}
          <div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste your text here..."
              className="input-field min-h-[300px] resize-y"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => setText("")}
              className="btn-secondary"
            >
              Clear Text
            </button>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default WordCounter;
