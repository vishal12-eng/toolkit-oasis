import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const UrlParser = () => {
  const [url, setUrl] = useState("");

  const parseUrl = () => {
    try {
      const parsed = new URL(url);
      const params = Array.from(parsed.searchParams.entries());
      
      return {
        protocol: parsed.protocol,
        hostname: parsed.hostname,
        port: parsed.port || "(default)",
        pathname: parsed.pathname,
        search: parsed.search,
        hash: parsed.hash,
        origin: parsed.origin,
        params
      };
    } catch {
      return null;
    }
  };

  const parsed = url ? parseUrl() : null;

  return (
    <>
      <Helmet>
        <title>URL Parser - Parse and Analyze URLs | ToolBox Pro</title>
        <meta name="description" content="Parse and analyze URL components instantly. Free online URL parser tool." />
      </Helmet>
      <ToolLayout
        title="URL Parser"
        description="Parse and analyze URL components"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["url", "parse", "analyze", "query"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="url" className="mb-2 block">Enter URL</Label>
            <Input
              id="url"
              placeholder="https://example.com/path?param=value#hash"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          {parsed ? (
            <div className="space-y-3">
              {[
                { label: "Protocol", value: parsed.protocol },
                { label: "Hostname", value: parsed.hostname },
                { label: "Port", value: parsed.port },
                { label: "Pathname", value: parsed.pathname },
                { label: "Search", value: parsed.search || "(none)" },
                { label: "Hash", value: parsed.hash || "(none)" },
                { label: "Origin", value: parsed.origin },
              ].map((item, i) => (
                <Card key={i}>
                  <CardContent className="p-3 flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    <span className="font-mono text-sm">{item.value}</span>
                  </CardContent>
                </Card>
              ))}

              {parsed.params.length > 0 && (
                <div>
                  <Label className="mb-2 block">Query Parameters</Label>
                  <div className="space-y-2">
                    {parsed.params.map(([key, value], i) => (
                      <Card key={i}>
                        <CardContent className="p-3 flex justify-between items-center">
                          <span className="font-mono text-sm text-primary">{key}</span>
                          <span className="font-mono text-sm">{value}</span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : url ? (
            <div className="text-center text-red-500 p-4">Invalid URL format</div>
          ) : null}
        </div>
      </ToolLayout>
    </>
  );
};

export default UrlParser;
