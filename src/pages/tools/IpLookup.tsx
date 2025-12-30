import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Search, Globe, Info } from "lucide-react";

interface IpInfo {
  ip: string;
  type: string;
  isPrivate: boolean;
  isLoopback: boolean;
  class: string;
  binaryOctets: string[];
}

const IpLookup = () => {
  const [ip, setIp] = useState("");
  const [info, setInfo] = useState<IpInfo | null>(null);

  const isValidIp = (ip: string): boolean => {
    const parts = ip.split(".");
    if (parts.length !== 4) return false;
    return parts.every((part) => {
      const num = parseInt(part, 10);
      return !isNaN(num) && num >= 0 && num <= 255 && part === num.toString();
    });
  };

  const isPrivateIp = (ip: string): boolean => {
    const parts = ip.split(".").map(Number);
    // 10.0.0.0 - 10.255.255.255
    if (parts[0] === 10) return true;
    // 172.16.0.0 - 172.31.255.255
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    // 192.168.0.0 - 192.168.255.255
    if (parts[0] === 192 && parts[1] === 168) return true;
    return false;
  };

  const getIpClass = (ip: string): string => {
    const firstOctet = parseInt(ip.split(".")[0], 10);
    if (firstOctet >= 1 && firstOctet <= 126) return "A";
    if (firstOctet >= 128 && firstOctet <= 191) return "B";
    if (firstOctet >= 192 && firstOctet <= 223) return "C";
    if (firstOctet >= 224 && firstOctet <= 239) return "D (Multicast)";
    if (firstOctet >= 240 && firstOctet <= 255) return "E (Reserved)";
    return "Unknown";
  };

  const toBinary = (ip: string): string[] => {
    return ip.split(".").map((octet) => 
      parseInt(octet, 10).toString(2).padStart(8, "0")
    );
  };

  const lookup = () => {
    if (!isValidIp(ip)) {
      toast.error("Please enter a valid IPv4 address");
      return;
    }

    setInfo({
      ip,
      type: "IPv4",
      isPrivate: isPrivateIp(ip),
      isLoopback: ip.startsWith("127."),
      class: getIpClass(ip),
      binaryOctets: toBinary(ip)
    });
  };

  return (
    <>
      <Helmet>
        <title>IP Address Lookup - IP Information Tool | ToolBox Pro</title>
        <meta name="description" content="Get information about IP addresses. Check if IP is private, public, its class, and binary representation." />
      </Helmet>
      <ToolLayout
        title="IP Address Lookup"
        description="Get information about IP addresses"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["ip", "address", "lookup", "geolocation"]}
      >
        <div className="space-y-6">
          <div>
            <Label className="mb-2 block">IP Address</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., 192.168.1.1"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
              />
              <Button onClick={lookup}>
                <Search className="h-4 w-4 mr-2" />Lookup
              </Button>
            </div>
          </div>

          {info && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    {info.ip}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Type</Label>
                      <p className="font-medium">{info.type}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Class</Label>
                      <p className="font-medium">Class {info.class}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Private</Label>
                      <p className="font-medium">{info.isPrivate ? "Yes" : "No"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Loopback</Label>
                      <p className="font-medium">{info.isLoopback ? "Yes" : "No"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Binary Representation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="font-mono text-sm bg-muted p-3 rounded">
                    {info.binaryOctets.join(".")}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <Card className="bg-muted/50">
            <CardContent className="p-4 flex items-start gap-2">
              <Info className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                This tool provides basic IP address information. For geolocation data and more detailed information, 
                use an external IP geolocation API service.
              </p>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default IpLookup;
