import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Shield } from "lucide-react";
import { toast } from "sonner";

const HmacGenerator = () => {
  const [message, setMessage] = useState("");
  const [key, setKey] = useState("");
  const [results, setResults] = useState<{ sha256: string; sha1: string } | null>(null);

  const generate = async () => {
    if (!message || !key) { toast.error("Enter both message and key"); return; }
    const enc = new TextEncoder();
    const importKey = async (algo: string) => await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: algo }, false, ["sign"]);
    const sign = async (algo: string) => { const k = await importKey(algo); const sig = await crypto.subtle.sign("HMAC", k, enc.encode(message)); return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, "0")).join(""); };
    setResults({ sha256: await sign("SHA-256"), sha1: await sign("SHA-1") });
  };

  return (
    <ToolLayout title="HMAC Generator" description="Generate HMAC signatures using SHA-256 and SHA-1 for API authentication" category="Developer Tools" categoryPath="/category/developer" keywords={["hmac generator", "hmac sha256", "api signature", "authentication"]} faqs={[
      { question: "What is HMAC?", answer: "HMAC (Hash-based Message Authentication Code) is a mechanism for calculating a message authentication code using a cryptographic hash function combined with a secret key. It verifies both data integrity and authenticity." },
      { question: "When should I use HMAC?", answer: "HMAC is used for API authentication (e.g., AWS, Stripe webhooks), message integrity verification, digital signatures, and secure token generation. It's the standard for webhook payload verification." },
      { question: "Which HMAC algorithm should I use?", answer: "HMAC-SHA256 is the most widely recommended and used. It provides excellent security and performance. HMAC-SHA1 is still used by some legacy systems but SHA256 should be preferred." },
      { question: "Is this processed securely?", answer: "Yes, all HMAC computation happens in your browser using the Web Crypto API. Your secret key and message never leave your device or get sent to any server." },
      { question: "How do I verify a webhook with HMAC?", answer: "Compute the HMAC of the webhook payload using your secret key, then compare it with the signature header sent by the service. If they match, the webhook is authentic and unmodified." }
    ]} howItWorks={[
      { step: 1, title: "Enter Message", description: "Type or paste the message you want to sign. For webhooks, this is usually the raw request body." },
      { step: 2, title: "Enter Secret Key", description: "Provide the secret key used for HMAC signing. Keep this confidential and never share it publicly." },
      { step: 3, title: "Generate & Copy", description: "Click Generate to compute HMAC signatures in SHA-256 and SHA-1. Copy the result for API authentication." }
    ]}>
      <div className="space-y-4">
        <div className="space-y-2"><label className="text-sm font-medium">Message</label><Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Enter message to sign" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Secret Key</label><Input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Enter secret key" /></div>
        <Button onClick={generate} className="btn-primary w-full"><Shield className="w-4 h-4 mr-2" />Generate HMAC</Button>
        {results && (
          <div className="space-y-3">
            {[{ label: "HMAC-SHA256", val: results.sha256 }, { label: "HMAC-SHA1", val: results.sha1 }].map(r => (
              <div key={r.label} className="p-4 rounded-xl bg-secondary/50 border border-border/50">
                <div className="flex items-center justify-between mb-1"><span className="text-xs text-muted-foreground font-medium">{r.label}</span><Button variant="ghost" size="icon" onClick={() => { navigator.clipboard.writeText(r.val); toast.success("Copied!"); }}><Copy className="w-4 h-4" /></Button></div>
                <span className="font-mono text-xs break-all">{r.val}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default HmacGenerator;
