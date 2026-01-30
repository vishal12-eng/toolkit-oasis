import { useState, useMemo } from "react";
import { Clock, BookOpen, FileText, Mic } from "lucide-react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const ReadingTimeCalculator = () => {
  const [text, setText] = useState("");
  const [wpm, setWpm] = useState([238]); // Average adult reading speed

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0).length;
    
    const readingTimeMinutes = words / wpm[0];
    const speakingTimeMinutes = words / 150; // Average speaking pace
    
    return {
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readingTime: readingTimeMinutes,
      speakingTime: speakingTimeMinutes,
    };
  }, [text, wpm]);

  const formatTime = (minutes: number): string => {
    if (minutes < 1) {
      const seconds = Math.round(minutes * 60);
      return `${seconds} sec`;
    }
    if (minutes < 60) {
      const mins = Math.floor(minutes);
      const secs = Math.round((minutes - mins) * 60);
      return secs > 0 ? `${mins} min ${secs} sec` : `${mins} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours} hr ${mins} min`;
  };

  const faqs = [
    { question: "How is reading time calculated?", answer: "Reading time is calculated by dividing the word count by the reading speed (words per minute). The average adult reads at about 238 words per minute, but you can adjust this based on content complexity." },
    { question: "What's the average reading speed?", answer: "The average adult reads at 200-250 words per minute. Technical content may be read at 150-200 WPM, while light fiction can be read at 300+ WPM." },
    { question: "How is speaking time different?", answer: "Speaking time assumes a presentation pace of about 150 words per minute, which is comfortable for audiences to follow. This is useful for planning speeches or video scripts." },
  ];

  const howItWorks = [
    { step: 1, title: "Paste Your Content", description: "Enter or paste the text you want to analyze in the text area." },
    { step: 2, title: "Adjust Reading Speed", description: "Use the slider to set the reading speed based on your content type." },
    { step: 3, title: "View Statistics", description: "See reading time, speaking time, and detailed text statistics." },
  ];

  return (
    <ToolLayout
      title="Reading Time Calculator"
      description="Calculate how long it takes to read or speak your content with detailed text statistics"
      category="Text Tools"
      categoryPath="/category/text"
      keywords={["reading time", "word count", "speaking time", "text statistics", "content length", "reading speed"]}
      faqs={faqs}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div>
          <Label htmlFor="text-input">Your Text</Label>
          <Textarea
            id="text-input"
            placeholder="Paste your article, blog post, or any text here to calculate reading time..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-1.5 min-h-[200px]"
          />
        </div>

        <div>
          <Label>Reading Speed: {wpm[0]} words per minute</Label>
          <div className="flex items-center gap-4 mt-2">
            <span className="text-sm text-muted-foreground">Slow (100)</span>
            <Slider
              value={wpm}
              onValueChange={setWpm}
              min={100}
              max={500}
              step={10}
              className="flex-1"
            />
            <span className="text-sm text-muted-foreground">Fast (500)</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Average: 238 WPM • Technical: 150-200 WPM • Light reading: 300+ WPM
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{formatTime(stats.readingTime)}</div>
              <div className="text-sm text-muted-foreground">Reading Time</div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/50">
            <CardContent className="p-4 text-center">
              <Mic className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <div className="text-2xl font-bold">{formatTime(stats.speakingTime)}</div>
              <div className="text-sm text-muted-foreground">Speaking Time</div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/50">
            <CardContent className="p-4 text-center">
              <FileText className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <div className="text-2xl font-bold">{stats.words.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Words</div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/50">
            <CardContent className="p-4 text-center">
              <BookOpen className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <div className="text-2xl font-bold">{stats.characters.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Characters</div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <h3 className="font-medium mb-3">Detailed Statistics</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-2xl font-bold">{stats.words.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Words</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.charactersNoSpaces.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Characters (no spaces)</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.sentences}</div>
                <div className="text-sm text-muted-foreground">Sentences</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.paragraphs}</div>
                <div className="text-sm text-muted-foreground">Paragraphs</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {stats.words > 0 && (
          <Card className="bg-secondary/30">
            <CardContent className="p-4">
              <h3 className="font-medium mb-3">Reading Time by Context</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">📚 Academic/Technical (150 WPM):</span>
                  <span className="font-medium">{formatTime(stats.words / 150)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">📖 Average Reading (238 WPM):</span>
                  <span className="font-medium">{formatTime(stats.words / 238)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">📰 Skimming (400 WPM):</span>
                  <span className="font-medium">{formatTime(stats.words / 400)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">🎤 Presentation (150 WPM):</span>
                  <span className="font-medium">{formatTime(stats.words / 150)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </ToolLayout>
  );
};

export default ReadingTimeCalculator;
