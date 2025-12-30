import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";

const FakeEmail = () => {
  const [emails, setEmails] = useState<string[]>([]);
  const domains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "protonmail.com", "mail.com", "example.com"];
  const firstNames = ["john", "jane", "alex", "emma", "mike", "sarah", "david", "lisa", "chris", "anna"];
  const lastNames = ["smith", "johnson", "williams", "brown", "jones", "davis", "miller", "wilson", "moore", "taylor"];

  const generate = () => {
    const newEmails = Array.from({ length: 10 }, () => {
      const first = firstNames[Math.floor(Math.random() * firstNames.length)];
      const last = lastNames[Math.floor(Math.random() * lastNames.length)];
      const domain = domains[Math.floor(Math.random() * domains.length)];
      const num = Math.floor(Math.random() * 100);
      const formats = [`${first}.${last}${num}@${domain}`, `${first}${last}${num}@${domain}`, `${first}_${last}@${domain}`, `${first[0]}${last}${num}@${domain}`];
      return formats[Math.floor(Math.random() * formats.length)];
    });
    setEmails(newEmails);
  };

  return (
    <>
      <Helmet><title>Fake Email Generator</title></Helmet>
      <ToolLayout title="Fake Email Generator" description="Generate fake email addresses for testing" category="Generators" categoryPath="/category/generators">
        <div className="space-y-6">
          <Button onClick={generate}><RefreshCw className="h-4 w-4 mr-2" />Generate Emails</Button>
          {emails.length > 0 && (
            <Card><CardContent className="p-4">
              <div className="grid sm:grid-cols-2 gap-2">
                {emails.map((email, i) => (
                  <div key={i} className="flex items-center justify-between bg-muted p-2 rounded text-sm cursor-pointer hover:bg-muted/80" onClick={() => { navigator.clipboard.writeText(email); toast.success("Copied!"); }}>
                    <span>{email}</span><Copy className="h-3 w-3 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </CardContent></Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default FakeEmail;
