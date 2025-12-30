import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const BioGenerator = () => {
  const [name, setName] = useState("");
  const [profession, setProfession] = useState("");
  const [interest, setInterest] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [generatedBio, setGeneratedBio] = useState("");

  const templates = {
    instagram: [
      `✨ ${name || "[Name]"} | ${profession || "[Profession]"}\n🎯 ${interest || "[Interest]"} enthusiast\n📍 Making dreams happen\n👇 Link below`,
      `${profession || "[Profession]"} by day ☀️\n${interest || "[Interest]"} lover by night 🌙\n✨ Living my best life\n📩 DM for collabs`,
      `Hey, I'm ${name || "[Name]"} 👋\n💼 ${profession || "[Profession]"}\n❤️ ${interest || "[Interest]"}\n🌟 Let's connect!`,
    ],
    twitter: [
      `${profession || "[Profession]"} | ${interest || "[Interest]"} enthusiast | Building cool things | Thoughts are my own`,
      `🚀 ${profession || "[Profession]"} • ${interest || "[Interest]"} • Creating • Learning • Sharing`,
      `${name || "[Name]"} • ${profession || "[Profession]"} • Into ${interest || "[Interest]"} • Here for the memes`,
    ],
    linkedin: [
      `${profession || "[Profession]"} with a passion for ${interest || "[Interest]"}. Helping businesses grow and innovate.`,
      `Experienced ${profession || "[Profession]"} | ${interest || "[Interest]"} Advocate | Open to new opportunities`,
      `${profession || "[Profession]"} | ${interest || "[Interest]"} Expert | Let's connect and collaborate!`,
    ],
  };

  const generateBio = () => {
    const platformTemplates = templates[platform as keyof typeof templates];
    const randomTemplate = platformTemplates[Math.floor(Math.random() * platformTemplates.length)];
    setGeneratedBio(randomTemplate);
    toast.success("Bio generated!");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedBio);
    toast.success("Bio copied!");
  };

  return (
    <>
      <Helmet>
        <title>Social Media Bio Generator - Create Profile Bios</title>
        <meta name="description" content="Generate creative bios for Instagram, Twitter, LinkedIn, and more. Stand out with a unique profile bio." />
      </Helmet>
      <ToolLayout
        title="Social Media Bio Generator"
        description="Create engaging bios for your social profiles"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div className="grid gap-4">
            <div>
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="profession">Profession/Role</Label>
              <Input
                id="profession"
                placeholder="Software Developer"
                value={profession}
                onChange={(e) => setProfession(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="interest">Main Interest/Hobby</Label>
              <Input
                id="interest"
                placeholder="Photography"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="platform">Platform</Label>
              <Select value={platform} onValueChange={setPlatform}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="twitter">Twitter/X</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={generateBio}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Generate Bio
          </Button>

          {generatedBio && (
            <Card>
              <CardContent className="p-4">
                <Label className="mb-2 block">Generated Bio</Label>
                <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded mb-4">
                  {generatedBio}
                </pre>
                <Button onClick={copyToClipboard} size="sm">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Bio
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default BioGenerator;
