import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const UsernameGenerator = () => {
  const [baseName, setBaseName] = useState("");
  const [usernames, setUsernames] = useState<string[]>([]);

  const prefixes = ["the", "its", "just", "real", "official", "hey", "im", "only"];
  const suffixes = ["_", "x", "official", "real", "hq", "co", "io", "dev"];
  const numbers = ["1", "2", "99", "00", "01", "007", "123", "420", "69"];

  const generateUsernames = () => {
    if (!baseName) {
      toast.error("Please enter a base name");
      return;
    }

    const generated: string[] = [];
    const base = baseName.toLowerCase().replace(/\s/g, "");

    // With prefixes
    prefixes.forEach(p => {
      generated.push(`${p}${base}`);
      generated.push(`${p}_${base}`);
    });

    // With suffixes
    suffixes.forEach(s => {
      generated.push(`${base}${s}`);
      generated.push(`${base}_${s}`);
    });

    // With numbers
    numbers.forEach(n => {
      generated.push(`${base}${n}`);
      generated.push(`${base}_${n}`);
    });

    // Shuffle and take 20 unique
    const shuffled = [...new Set(generated)].sort(() => Math.random() - 0.5).slice(0, 20);
    setUsernames(shuffled);
    toast.success("Usernames generated!");
  };

  const copyUsername = (username: string) => {
    navigator.clipboard.writeText(username);
    toast.success("Copied!");
  };

  return (
    <>
      <Helmet>
        <title>Username Generator - Create Unique Usernames</title>
        <meta name="description" content="Generate unique and creative usernames for social media, gaming, and more." />
      </Helmet>
      <ToolLayout
        title="Username Generator"
        description="Create unique usernames for any platform"
        category="Social Media Tools"
        categoryPath="/category/social"
      >
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="base">Base Name</Label>
              <Input
                id="base"
                placeholder="Enter your name or keyword"
                value={baseName}
                onChange={(e) => setBaseName(e.target.value)}
              />
            </div>
            <div className="self-end">
              <Button onClick={generateUsernames}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate
              </Button>
            </div>
          </div>

          {usernames.length > 0 && (
            <Card>
              <CardContent className="p-4">
                <Label className="mb-4 block">Generated Usernames</Label>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {usernames.map((username, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-muted p-2 rounded cursor-pointer hover:bg-muted/80"
                      onClick={() => copyUsername(username)}
                    >
                      <span className="font-mono text-sm">{username}</span>
                      <Copy className="h-3 w-3 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default UsernameGenerator;
