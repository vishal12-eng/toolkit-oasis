import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import ToolLayout from "@/components/tools/ToolLayout";
import PremiumGate from "@/components/PremiumGate";
import { Loader2, Copy, Languages, ArrowRightLeft } from "lucide-react";

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
  { code: "ru", name: "Russian" },
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" },
  { code: "tr", name: "Turkish" },
];

const AiTranslator = () => {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("es");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text to translate");
      return;
    }

    setIsProcessing(true);
    try {
      const sourceLanguage = languages.find(l => l.code === sourceLang)?.name;
      const targetLanguage = languages.find(l => l.code === targetLang)?.name;

      const { data, error } = await supabase.functions.invoke("ai-process", {
        body: {
          type: "translate",
          prompt: `Translate the following text from ${sourceLanguage} to ${targetLanguage}. Only provide the translation, no explanations.

Text to translate:
${text}`,
        },
      });

      if (error) throw error;
      setTranslatedText(data.result);
      toast.success("Translation complete!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to translate text. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setText(translatedText);
    setTranslatedText(text);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(translatedText);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>AI Translator | Toolnix</title>
        <meta name="description" content="Translate text between languages using AI" />
      </Helmet>
      <ToolLayout
        title="AI Translator"
        description="Translate text between 15+ languages using advanced AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai", "translate", "language", "multilingual"]}
        faqs={[
          { question: "Which languages are supported?", answer: "We support 15+ languages including English, Spanish, French, German, Chinese, Japanese, and more." },
          { question: "Is the translation accurate?", answer: "Our AI provides high-quality translations suitable for most use cases." },
        ]}
        howItWorks={[
          { step: 1, title: "Enter Text", description: "Type or paste your text" },
          { step: 2, title: "Select Languages", description: "Choose source and target languages" },
          { step: 3, title: "Translate", description: "Get your translated text instantly" },
        ]}
      >
        <PremiumGate toolName="AI Translator" toolSlug="ai-translator">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Select value={sourceLang} onValueChange={setSourceLang}>
                <SelectTrigger className="w-[180px] bg-background/50 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="icon"
                onClick={handleSwapLanguages}
                className="rounded-full"
              >
                <ArrowRightLeft className="w-4 h-4" />
              </Button>

              <Select value={targetLang} onValueChange={setTargetLang}>
                <SelectTrigger className="w-[180px] bg-background/50 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <label className="text-sm font-medium text-foreground/80">Original Text</label>
                <Textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Enter text to translate..."
                  className="min-h-[200px] bg-background/50 border-border/50 focus:border-primary/50"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground/80">Translation</label>
                  {translatedText && (
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                  )}
                </div>
                <div className="min-h-[200px] p-4 rounded-lg bg-background/50 border border-border/50">
                  {translatedText ? (
                    <p className="text-foreground/90 whitespace-pre-wrap">{translatedText}</p>
                  ) : (
                    <p className="text-muted-foreground italic">Translation will appear here...</p>
                  )}
                </div>
              </motion.div>
            </div>

            <Button
              onClick={handleTranslate}
              disabled={isProcessing || !text.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Translating...
                </>
              ) : (
                <>
                  <Languages className="w-4 h-4 mr-2" />
                  Translate
                </>
              )}
            </Button>
          </div>
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiTranslator;
