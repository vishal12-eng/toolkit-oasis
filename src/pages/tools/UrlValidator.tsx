import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, XCircle, Globe } from "lucide-react";

const UrlValidator = () => {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<{ valid: boolean; protocol?: string; hostname?: string; port?: string; pathname?: string; search?: string; hash?: string } | null>(null);

  const validate = () => {
    try {
      const parsed = new URL(url);
      setResult({ valid: true, protocol: parsed.protocol, hostname: parsed.hostname, port: parsed.port || "default", pathname: parsed.pathname, search: parsed.search || "none", hash: parsed.hash || "none" });
    } catch { setResult({ valid: false }); }
  };

  return (
    <ToolLayout title="URL Validator" description="Validate URLs and extract protocol, hostname, port, path, and query parameters" category="Developer Tools" categoryPath="/category/developer" keywords={["url validator", "url checker", "link validator", "url parser"]} faqs={[
      { question: "What makes a URL valid?", answer: "A valid URL must have a protocol (http:// or https://), a hostname (domain name or IP address), and an optional path, query string, and fragment. The URL specification (RFC 3986) defines the exact syntax rules." },
      { question: "Does this check if the URL is reachable?", answer: "No, this tool validates the URL syntax and structure only. It doesn't make network requests to check if the website is actually online or accessible." },
      { question: "What URL components are extracted?", answer: "The tool extracts protocol (http/https), hostname (domain), port number, pathname (route), search parameters (query string), and hash (fragment identifier)." },
      { question: "Can I validate relative URLs?", answer: "This tool validates absolute URLs only (those starting with a protocol). Relative URLs like '/about' or '../images' need a base URL for validation." },
      { question: "What about internationalized domain names?", answer: "The tool supports internationalized domain names (IDN) that use non-ASCII characters. They are automatically converted to Punycode format for validation." }
    ]} howItWorks={[
      { step: 1, title: "Enter a URL", description: "Type or paste any URL including the protocol (http:// or https://) in the input field." },
      { step: 2, title: "Validate", description: "Click Validate to check if the URL follows proper syntax and extract its components." },
      { step: 3, title: "View Components", description: "See a breakdown of the URL's protocol, hostname, port, path, query parameters, and fragment." }
    ]}>
      <div className="space-y-6">
        <div className="flex gap-3">
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/path?query=value#section" className="font-mono" />
          <Button onClick={validate} className="btn-primary whitespace-nowrap"><Globe className="w-4 h-4 mr-2" />Validate</Button>
        </div>
        {result && (
          <div className={`p-6 rounded-xl border-2 ${result.valid ? "border-green-500/30 bg-green-500/5" : "border-destructive/30 bg-destructive/5"}`}>
            <div className="flex items-center gap-3 mb-4">
              {result.valid ? <CheckCircle className="w-6 h-6 text-green-500" /> : <XCircle className="w-6 h-6 text-destructive" />}
              <span className="text-lg font-bold">{result.valid ? "Valid URL" : "Invalid URL"}</span>
            </div>
            {result.valid && (
              <div className="grid sm:grid-cols-2 gap-3">
                {[{ l: "Protocol", v: result.protocol }, { l: "Hostname", v: result.hostname }, { l: "Port", v: result.port }, { l: "Pathname", v: result.pathname }, { l: "Search", v: result.search }, { l: "Hash", v: result.hash }].map(i => (
                  <div key={i.l} className="p-3 rounded-lg bg-secondary/50"><span className="text-xs text-muted-foreground block">{i.l}</span><span className="font-mono text-sm">{i.v}</span></div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default UrlValidator;
