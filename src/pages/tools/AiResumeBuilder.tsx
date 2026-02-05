import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { FileText, Sparkles, Copy, Loader2, Check } from "lucide-react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import PremiumGate from "@/components/PremiumGate";
import { supabase } from "@/integrations/supabase/client";

const AiResumeBuilder = () => {
  const [jobTitle, setJobTitle] = useState("");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");
  const [tone, setTone] = useState("professional");
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const tones = [
    { value: "professional", label: "Professional & Formal" },
    { value: "creative", label: "Creative & Dynamic" },
    { value: "technical", label: "Technical & Detailed" },
    { value: "executive", label: "Executive & Strategic" },
    { value: "entry", label: "Entry-Level & Enthusiastic" },
  ];

  const handleGenerate = async () => {
    if (!jobTitle.trim()) {
      toast.error("Please enter the job title you're applying for");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-process', {
        body: { 
          type: 'resume-generate',
          jobTitle,
          experience: experience || "Not provided",
          skills: skills || "Not provided",
          education: education || "Not provided",
          tone: tones.find(t => t.value === tone)?.label || "Professional"
        }
      });

      if (error) throw error;
      
      if (data?.content) {
        setGeneratedContent(data.content);
        toast.success("Resume content generated!");
      } else {
        throw new Error("No content generated");
      }
    } catch (error) {
      console.error("Generation error:", error);
      toast.error("Failed to generate. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PremiumGate toolName="AI Resume Builder" toolSlug="ai-resume-builder">
      <ToolLayout
        title="AI Resume Builder"
        description="Generate professional resume content tailored to your target role"
        category="AI Tools"
        categoryPath="/category/ai"
      >
        <Helmet>
          <title>AI Resume Builder - Create Professional Resumes | Toolnix</title>
          <meta name="description" content="Generate tailored resume content using AI. Perfect for job seekers looking to stand out." />
        </Helmet>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Your Details</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <Label htmlFor="jobTitle">Target Job Title *</Label>
                  <Input
                    id="jobTitle"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g., Senior Software Engineer, Marketing Manager"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="experience">Work Experience</Label>
                  <Textarea
                    id="experience"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Describe your relevant work experience, achievements, and responsibilities..."
                    rows={4}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="skills">Key Skills</Label>
                  <Textarea
                    id="skills"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="List your key skills, technologies, certifications..."
                    rows={3}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="education">Education</Label>
                  <Input
                    id="education"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder="e.g., BS Computer Science, MBA"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>Writing Tone</Label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {tones.map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                          {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || !jobTitle.trim()}
                  className="w-full btn-primary"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating Resume...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Resume Content
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Output Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="p-6 rounded-xl bg-card border border-border min-h-[500px] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Generated Content</h2>
                {generatedContent && (
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    {copied ? (
                      <Check className="w-4 h-4 mr-2" />
                    ) : (
                      <Copy className="w-4 h-4 mr-2" />
                    )}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                )}
              </div>
              
              {generatedContent ? (
                <div className="flex-1 overflow-auto">
                  <div className="prose prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap text-sm leading-relaxed text-foreground bg-secondary/50 p-4 rounded-lg">
                      {generatedContent}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Your generated resume content will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </ToolLayout>
    </PremiumGate>
  );
};

export default AiResumeBuilder;
