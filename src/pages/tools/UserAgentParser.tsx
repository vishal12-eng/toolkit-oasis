import { useState, useEffect } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { toast } from "sonner";

interface UAInfo {
  browser: string;
  version: string;
  os: string;
  osVersion: string;
  device: string;
  isMobile: boolean;
  isTablet: boolean;
}

const UserAgentParser = () => {
  const [userAgent, setUserAgent] = useState("");
  const [parsed, setParsed] = useState<UAInfo | null>(null);

  useEffect(() => {
    setUserAgent(navigator.userAgent);
  }, []);

  const parseUA = () => {
    if (!userAgent) {
      toast.error("Please enter a User-Agent string");
      return;
    }

    const ua = userAgent.toLowerCase();
    
    let browser = "Unknown";
    let version = "";
    
    if (ua.includes("chrome") && !ua.includes("edg")) {
      browser = "Chrome";
      version = userAgent.match(/Chrome\/(\d+)/)?.[1] || "";
    } else if (ua.includes("firefox")) {
      browser = "Firefox";
      version = userAgent.match(/Firefox\/(\d+)/)?.[1] || "";
    } else if (ua.includes("safari") && !ua.includes("chrome")) {
      browser = "Safari";
      version = userAgent.match(/Version\/(\d+)/)?.[1] || "";
    } else if (ua.includes("edg")) {
      browser = "Edge";
      version = userAgent.match(/Edg\/(\d+)/)?.[1] || "";
    }

    let os = "Unknown";
    let osVersion = "";
    
    if (ua.includes("windows")) {
      os = "Windows";
      osVersion = ua.includes("windows nt 10") ? "10/11" : ua.includes("windows nt 6.3") ? "8.1" : "";
    } else if (ua.includes("mac os")) {
      os = "macOS";
      osVersion = userAgent.match(/Mac OS X (\d+[._]\d+)/)?.[1]?.replace("_", ".") || "";
    } else if (ua.includes("linux")) {
      os = "Linux";
    } else if (ua.includes("android")) {
      os = "Android";
      osVersion = userAgent.match(/Android (\d+)/)?.[1] || "";
    } else if (ua.includes("iphone") || ua.includes("ipad")) {
      os = "iOS";
      osVersion = userAgent.match(/OS (\d+)/)?.[1] || "";
    }

    const isMobile = ua.includes("mobile") || ua.includes("android");
    const isTablet = ua.includes("tablet") || ua.includes("ipad");
    const device = isTablet ? "Tablet" : isMobile ? "Mobile" : "Desktop";

    setParsed({ browser, version, os, osVersion, device, isMobile, isTablet });
    toast.success("User-Agent parsed!");
  };

  return (
    <ToolLayout
      title="User-Agent Parser"
      description="Parse and analyze browser User-Agent strings"
      category="Developer Tools"
      categoryPath="/category/developer"
      keywords={["user agent parser", "browser detection", "device detection", "ua parser"]}
      faqs={[
        { question: "What is a User-Agent?", answer: "A string sent by browsers identifying the browser, OS, and device." },
        { question: "Why parse User-Agents?", answer: "To detect browser capabilities, serve appropriate content, or analyze traffic." }
      ]}
      howItWorks={[
        { step: 1, title: "Get User-Agent", description: "Your current UA is auto-detected, or paste one" },
        { step: 2, title: "Parse", description: "Extract browser, OS, and device info" },
        { step: 3, title: "Analyze", description: "View structured UA data" }
      ]}
    >
      <div className="space-y-6">
        <div>
          <Label>User-Agent String</Label>
          <Textarea
            placeholder="Paste User-Agent string..."
            value={userAgent}
            onChange={(e) => setUserAgent(e.target.value)}
            className="min-h-[80px] mt-2 font-mono text-sm"
          />
        </div>

        <Button onClick={parseUA}>Parse User-Agent</Button>

        {parsed && (
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                {parsed.device === "Mobile" ? <Smartphone className="w-6 h-6" /> : 
                 parsed.device === "Tablet" ? <Tablet className="w-6 h-6" /> : 
                 <Monitor className="w-6 h-6" />}
                <span className="font-semibold text-lg">{parsed.device}</span>
              </div>
              <div className="space-y-2 text-sm">
                <p><span className="text-muted-foreground">Browser:</span> {parsed.browser} {parsed.version}</p>
                <p><span className="text-muted-foreground">OS:</span> {parsed.os} {parsed.osVersion}</p>
              </div>
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg">
              <h4 className="font-semibold mb-3">Flags</h4>
              <div className="space-y-2 text-sm">
                <p>Mobile: {parsed.isMobile ? "✅ Yes" : "❌ No"}</p>
                <p>Tablet: {parsed.isTablet ? "✅ Yes" : "❌ No"}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default UserAgentParser;
