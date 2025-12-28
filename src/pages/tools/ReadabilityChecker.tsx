import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const ReadabilityChecker = () => {
  const [text, setText] = useState("");
  const [results, setResults] = useState<{
    fleschReading: number;
    fleschKincaid: number;
    avgWordsPerSentence: number;
    avgSyllablesPerWord: number;
    wordCount: number;
    sentenceCount: number;
    syllableCount: number;
    readingLevel: string;
  } | null>(null);

  const countSyllables = (word: string): number => {
    word = word.toLowerCase().replace(/[^a-z]/g, '');
    if (word.length <= 3) return 1;
    
    word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
    word = word.replace(/^y/, '');
    const matches = word.match(/[aeiouy]{1,2}/g);
    return matches ? matches.length : 1;
  };

  const analyze = () => {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.split(/\s+/).filter(w => w.length > 0);
    
    const sentenceCount = sentences.length;
    const wordCount = words.length;
    const syllableCount = words.reduce((acc, word) => acc + countSyllables(word), 0);

    if (wordCount === 0 || sentenceCount === 0) return;

    const avgWordsPerSentence = wordCount / sentenceCount;
    const avgSyllablesPerWord = syllableCount / wordCount;

    // Flesch Reading Ease
    const fleschReading = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord);
    
    // Flesch-Kincaid Grade Level
    const fleschKincaid = (0.39 * avgWordsPerSentence) + (11.8 * avgSyllablesPerWord) - 15.59;

    const getReadingLevel = (score: number): string => {
      if (score >= 90) return "Very Easy (5th grade)";
      if (score >= 80) return "Easy (6th grade)";
      if (score >= 70) return "Fairly Easy (7th grade)";
      if (score >= 60) return "Standard (8th-9th grade)";
      if (score >= 50) return "Fairly Difficult (10th-12th grade)";
      if (score >= 30) return "Difficult (College level)";
      return "Very Difficult (College graduate)";
    };

    setResults({
      fleschReading: Math.round(fleschReading * 10) / 10,
      fleschKincaid: Math.round(fleschKincaid * 10) / 10,
      avgWordsPerSentence: Math.round(avgWordsPerSentence * 10) / 10,
      avgSyllablesPerWord: Math.round(avgSyllablesPerWord * 100) / 100,
      wordCount,
      sentenceCount,
      syllableCount,
      readingLevel: getReadingLevel(fleschReading),
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return "text-green-500";
    if (score >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <ToolLayout
      title="Readability Checker"
      description="Check content readability using Flesch Reading Ease and grade level scores"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["readability", "flesch", "reading ease", "grade level", "content"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Enter Your Content</label>
          <Textarea
            placeholder="Paste your content here to analyze readability..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
            className="bg-secondary"
          />
        </div>
        
        <Button onClick={analyze} className="w-full">
          Analyze Readability
        </Button>

        {results && (
          <div className="space-y-6">
            {/* Main Score */}
            <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl text-center">
              <div className={`text-5xl font-bold ${getScoreColor(results.fleschReading)}`}>
                {results.fleschReading}
              </div>
              <div className="text-lg mt-2">Flesch Reading Ease</div>
              <div className="text-muted-foreground mt-1">{results.readingLevel}</div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-secondary rounded-lg text-center">
                <div className="text-2xl font-bold">{results.wordCount}</div>
                <div className="text-sm text-muted-foreground">Words</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg text-center">
                <div className="text-2xl font-bold">{results.sentenceCount}</div>
                <div className="text-sm text-muted-foreground">Sentences</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg text-center">
                <div className="text-2xl font-bold">{results.avgWordsPerSentence}</div>
                <div className="text-sm text-muted-foreground">Words/Sentence</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg text-center">
                <div className="text-2xl font-bold">{results.fleschKincaid}</div>
                <div className="text-sm text-muted-foreground">Grade Level</div>
              </div>
            </div>

            {/* Score Scale */}
            <div className="p-4 bg-secondary rounded-lg">
              <h4 className="font-medium mb-3">Flesch Reading Ease Scale</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-green-500">90-100:</span>
                  <span>Very Easy</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-400">80-89:</span>
                  <span>Easy</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-yellow-400">70-79:</span>
                  <span>Fairly Easy</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-yellow-500">60-69:</span>
                  <span>Standard</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-500">50-59:</span>
                  <span>Fairly Difficult</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-400">30-49:</span>
                  <span>Difficult</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-500">0-29:</span>
                  <span>Very Difficult</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default ReadabilityChecker;
