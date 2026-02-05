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
import { Loader2, Copy, Mail } from "lucide-react";

const emailTypes = [
  { id: "professional", name: "Professional", description: "Formal business communication" },
  { id: "follow-up", name: "Follow-up", description: "Following up on a previous email" },
  { id: "thank-you", name: "Thank You", description: "Expressing gratitude" },
  { id: "apology", name: "Apology", description: "Apologizing for an issue" },
  { id: "introduction", name: "Introduction", description: "Introducing yourself or others" },
  { id: "request", name: "Request", description: "Making a polite request" },
];

const AiEmailWriter = () => {
  const [subject, setSubject] = useState("");
  const [context, setContext] = useState("");
  const [emailType, setEmailType] = useState("professional");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleGenerate = async () => {
    if (!context.trim()) {
      toast.error("Please describe what the email should be about");
      return;
    }

    setIsProcessing(true);
    try {
      const emailTypeName = emailTypes.find(e => e.id === emailType)?.name;

      const { data, error } = await supabase.functions.invoke("ai-process", {
        body: {
          type: "email-writer",
          prompt: `Write a ${emailTypeName} email based on the following context:

Subject: ${subject || "Generate an appropriate subject"}
Context/Purpose: ${context}

Create a professional, well-structured email with:
1. Appropriate greeting
2. Clear main body
3. Professional closing
4. Signature placeholder [Your Name]

Make it concise yet comprehensive.`,
        },
      });

      if (error) throw error;
      setGeneratedEmail(data.result);
      toast.success("Email generated successfully!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to generate email. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedEmail);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Helmet>
        <title>AI Email Writer | Toolnix</title>
        <meta name="description" content="Generate professional emails using AI" />
      </Helmet>
      <ToolLayout
        title="AI Email Writer"
        description="Generate professional, well-crafted emails in seconds using AI"
        category="AI Tools"
        categoryPath="/category/ai"
        keywords={["ai", "email", "writer", "professional", "generate"]}
        faqs={[
          { question: "What types of emails can it write?", answer: "Professional, follow-up, thank you, apology, introduction, and request emails." },
          { question: "Can I customize the output?", answer: "Yes, provide detailed context and select the email type for best results." },
        ]}
        howItWorks={[
          { step: 1, title: "Describe Context", description: "Tell us what the email should be about" },
          { step: 2, title: "Select Type", description: "Choose the type of email" },
          { step: 3, title: "Generate", description: "Get a professionally written email" },
        ]}
      >
        <PremiumGate toolName="AI Email Writer" toolSlug="ai-email-writer">
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Subject (optional)</label>
                <Input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Leave blank to auto-generate"
                  className="bg-background/50 border-border/50 focus:border-primary/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Email Type</label>
                <Select value={emailType} onValueChange={setEmailType}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {emailTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name} - {type.description}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Context / What is this email about?</label>
                <Textarea
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="Describe the purpose and key points of the email..."
                  className="min-h-[150px] bg-background/50 border-border/50 focus:border-primary/50"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isProcessing || !context.trim()}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 mr-2" />
                    Generate Email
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
                <label className="text-sm font-medium text-foreground/80">Generated Email</label>
                {generatedEmail && (
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                )}
              </div>
              <div className="min-h-[350px] p-4 rounded-lg bg-background/50 border border-border/50 overflow-auto">
                {generatedEmail ? (
                  <pre className="text-foreground/90 whitespace-pre-wrap font-sans text-sm">{generatedEmail}</pre>
                ) : (
                  <p className="text-muted-foreground italic">Your email will appear here...</p>
                )}
              </div>
            </motion.div>
          </div>
        </PremiumGate>
      </ToolLayout>
    </>
  );
};

export default AiEmailWriter;
