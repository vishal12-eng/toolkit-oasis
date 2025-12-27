import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const CharacterCounter = () => {
  const [text, setText] = useState("");

  const stats = {
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, "").length,
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    sentences: text.split(/[.!?]+/).filter(s => s.trim()).length,
    paragraphs: text.split(/\n\n+/).filter(p => p.trim()).length,
    lines: text.split(/\n/).length,
  };

  return (
    <>
      <Helmet>
        <title>Character Counter - Count Characters Online | ToolBox Pro</title>
        <meta name="description" content="Count characters with and without spaces. Free online character counter tool." />
      </Helmet>
      <ToolLayout
        title="Character Counter"
        description="Count characters with and without spaces"
        category="Text Tools"
        categoryPath="/category/text"
        keywords={["character", "count", "letters", "spaces"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="text" className="mb-2 block">Enter Your Text</Label>
            <Textarea
              id="text"
              placeholder="Start typing or paste your text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-primary">{stats.characters}</div>
                <div className="text-sm text-muted-foreground">Characters</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-primary">{stats.charactersNoSpaces}</div>
                <div className="text-sm text-muted-foreground">Without Spaces</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-primary">{stats.words}</div>
                <div className="text-sm text-muted-foreground">Words</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-primary">{stats.sentences}</div>
                <div className="text-sm text-muted-foreground">Sentences</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-primary">{stats.paragraphs}</div>
                <div className="text-sm text-muted-foreground">Paragraphs</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-primary">{stats.lines}</div>
                <div className="text-sm text-muted-foreground">Lines</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default CharacterCounter;
