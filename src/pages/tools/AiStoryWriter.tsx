import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Loader2, Copy, BookOpen } from "lucide-react";

const genres = [
  { id: "fantasy", name: "Fantasy" },
  { id: "scifi", name: "Science Fiction" },
  { id: "romance", name: "Romance" },
  { id: "mystery", name: "Mystery" },
  { id: "horror", name: "Horror" },
  { id: "adventure", name: "Adventure" },
  { id: "comedy", name: "Comedy" },
  { id: "drama", name: "Drama" },
];

const AiStoryWriter = () => {
  const [title, setTitle] = useState("");
  const [premise, setPremise] = useState("");
  const [genre, setGenre] = useState("fantasy");
  const [story, setStory] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleGenerate = async () => {
    if (!premise.trim()) {
      toast.error("Please provide a story premise");
      return;
    }

    setIsProcessing(true);
    try {
      const genreName = genres.find(g => g.id === genre)?.name;

      const { data, error } = await supabase.functions.invoke("ai-process", {
        body: {
          type: "story-writer",
          prompt: `Write a short ${genreName} story based on the following:

Title: ${title || "Generate a creative title"}
Premise: ${premise}

Create an engaging story with:
- A compelling beginning that hooks the reader
- Character development
- Rising tension
- A satisfying conclusion
- Approximately 500-800 words

Make it creative, immersive, and entertaining.`,
        },
      });

      if (error) throw error;
      setStory(data.result);
      toast.success("Story generated successfully!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to generate story. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(story);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>AI Story Writer | Toolnix</title>
        <meta name="description" content="Generate creative stories using AI" />
      </Helmet>
      <ToolLayout
        title="AI Story Writer"
        description="Generate creative, engaging stories in any genre using AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai", "story", "writer", "creative", "fiction"]}
        faqs={[
          { question: "What genres are available?", answer: "Fantasy, Sci-Fi, Romance, Mystery, Horror, Adventure, Comedy, and Drama." },
          { question: "How long are the stories?", answer: "Generated stories are typically 500-800 words." },
        ]}
        howItWorks={[
          { step: 1, title: "Set Premise", description: "Describe your story idea" },
          { step: 2, title: "Choose Genre", description: "Select the story genre" },
          { step: 3, title: "Generate", description: "Get a unique creative story" },
        ]}
      >
        <PremiumGate toolName="AI Story Writer" toolSlug="ai-story-writer">
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Story Title (optional)</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Leave blank to auto-generate"
                  className="bg-background/50 border-border/50 focus:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Genre</label>
                <Select value={genre} onValueChange={setGenre}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {genres.map((g) => (
                      <SelectItem key={g.id} value={g.id}>
                        {g.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Story Premise</label>
                <Textarea
                  value={premise}
                  onChange={(e) => setPremise(e.target.value)}
                  placeholder="Describe your story idea, characters, setting..."
                  className="min-h-[150px] bg-background/50 border-border/50 focus:border-primary/50"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isProcessing || !premise.trim()}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Writing Story...
                  </>
                ) : (
                  <>
                    <BookOpen className="w-4 h-4 mr-2" />
                    Generate Story
                  </>
                )}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground/80">Generated Story</label>
                {story && (
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                )}
              </div>
              <div className="min-h-[350px] max-h-[500px] p-4 rounded-lg bg-background/50 border border-border/50 overflow-auto">
                {story ? (
                  <div className="prose prose-invert prose-sm max-w-none">
                    <p className="text-foreground/90 whitespace-pre-wrap">{story}</p>
                  </div>
                ) : (
                  <p className="text-muted-foreground italic">Your story will appear here...</p>
                )}
              </div>
              {story && (
                <p className="text-sm text-muted-foreground">{story.split(/\s+/).length} words</p>
              )}
            </motion.div>
          </div>
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiStoryWriter;
