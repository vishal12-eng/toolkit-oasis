import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Network, Copy } from "lucide-react";

const IpSubnetCalculator = () => {
  const [ip, setIp] = useState("192.168.1.0");
  const [cidr, setCidr] = useState("24");
  const [results, setResults] = useState<Record<string, string> | null>(null);

  const ipToLong = (ip: string): number => {
    const parts = ip.split(".").map(Number);
    return ((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + parts[3];
  };

  const longToIp = (long: number): string => {
    return [(long >>> 24) & 255, (long >>> 16) & 255, (long >>> 8) & 255, long & 255].join(".");
  };

  const calculate = () => {
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(ip)) {
      toast.error("Invalid IP address format");
      return;
    }

    const cidrNum = parseInt(cidr);
    if (isNaN(cidrNum) || cidrNum < 0 || cidrNum > 32) {
      toast.error("CIDR must be between 0 and 32");
      return;
    }

    const ipLong = ipToLong(ip);
    const mask = cidrNum === 0 ? 0 : (~0 << (32 - cidrNum)) >>> 0;
    const network = (ipLong & mask) >>> 0;
    const broadcast = (network | ~mask) >>> 0;
    const firstHost = cidrNum >= 31 ? network : network + 1;
    const lastHost = cidrNum >= 31 ? broadcast : broadcast - 1;
    const totalHosts = cidrNum >= 31 ? Math.pow(2, 32 - cidrNum) : Math.pow(2, 32 - cidrNum) - 2;

    setResults({
      "Network Address": longToIp(network),
      "Broadcast Address": longToIp(broadcast),
      "Subnet Mask": longToIp(mask),
      "First Usable Host": longToIp(firstHost),
      "Last Usable Host": longToIp(lastHost),
      "Total Usable Hosts": totalHosts.toLocaleString(),
      "CIDR Notation": `/${cidrNum}`,
      "Wildcard Mask": longToIp(~mask >>> 0),
      "IP Class": ip.startsWith("10.") || ip.startsWith("172.") || ip.startsWith("192.168.") ? "Private" : "Public",
    });
  };

  const copyResults = () => {
    if (results) {
      const text = Object.entries(results).map(([k, v]) => `${k}: ${v}`).join("\n");
      navigator.clipboard.writeText(text);
      toast.success("Results copied!");
    }
  };

  return (
    <>
      <Helmet>
        <title>IP Subnet Calculator - CIDR Calculator | Toolnix</title>
        <meta name="description" content="Calculate IP subnets, network addresses, and broadcast addresses. Free online CIDR calculator for network administrators." />
        <meta name="keywords" content="subnet calculator, CIDR calculator, IP address, network calculator, subnet mask" />
      </Helmet>
      <ToolLayout
        title="IP Subnet Calculator"
        description="Calculate subnet details from IP address and CIDR"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["subnet", "cidr", "ip", "network", "calculator"]}
      >
        <div className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ip" className="mb-2 block">IP Address</Label>
                  <Input
                    id="ip"
                    value={ip}
                    onChange={(e) => setIp(e.target.value)}
                    placeholder="192.168.1.0"
                  />
                </div>
                <div>
                  <Label htmlFor="cidr" className="mb-2 block">CIDR Prefix (0-32)</Label>
                  <Input
                    id="cidr"
                    type="number"
                    min={0}
                    max={32}
                    value={cidr}
                    onChange={(e) => setCidr(e.target.value)}
                    placeholder="24"
                  />
                </div>
              </div>
              <Button onClick={calculate} className="w-full">
                <Network className="h-4 w-4 mr-2" />
                Calculate Subnet
              </Button>
            </CardContent>
          </Card>

          {results && (
            <Card className="border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Subnet Details</h3>
                  <Button variant="outline" size="sm" onClick={copyResults}>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy All
                  </Button>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {Object.entries(results).map(([key, value]) => (
                    <div key={key} className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                      <span className="text-muted-foreground text-sm">{key}</span>
                      <span className="font-mono font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Reference */}
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Common Subnets</h3>
              <div className="grid sm:grid-cols-3 gap-2 text-sm">
                {[
                  { cidr: "/8", mask: "255.0.0.0", hosts: "16M" },
                  { cidr: "/16", mask: "255.255.0.0", hosts: "65K" },
                  { cidr: "/24", mask: "255.255.255.0", hosts: "254" },
                  { cidr: "/25", mask: "255.255.255.128", hosts: "126" },
                  { cidr: "/26", mask: "255.255.255.192", hosts: "62" },
                  { cidr: "/27", mask: "255.255.255.224", hosts: "30" },
                ].map((s) => (
                  <button
                    key={s.cidr}
                    onClick={() => setCidr(s.cidr.replace("/", ""))}
                    className="p-2 bg-secondary/30 rounded hover:bg-secondary/50 text-left"
                  >
                    <span className="font-mono font-medium">{s.cidr}</span>
                    <span className="text-muted-foreground ml-2">{s.hosts} hosts</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default IpSubnetCalculator;
