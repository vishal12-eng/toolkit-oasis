import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const HttpStatusCodes = () => {
  const codes = [
    { range: "1xx Informational", items: [{ code: "100", name: "Continue" }, { code: "101", name: "Switching Protocols" }] },
    { range: "2xx Success", items: [{ code: "200", name: "OK" }, { code: "201", name: "Created" }, { code: "204", name: "No Content" }] },
    { range: "3xx Redirection", items: [{ code: "301", name: "Moved Permanently" }, { code: "302", name: "Found" }, { code: "304", name: "Not Modified" }, { code: "307", name: "Temporary Redirect" }, { code: "308", name: "Permanent Redirect" }] },
    { range: "4xx Client Errors", items: [{ code: "400", name: "Bad Request" }, { code: "401", name: "Unauthorized" }, { code: "403", name: "Forbidden" }, { code: "404", name: "Not Found" }, { code: "405", name: "Method Not Allowed" }, { code: "429", name: "Too Many Requests" }] },
    { range: "5xx Server Errors", items: [{ code: "500", name: "Internal Server Error" }, { code: "502", name: "Bad Gateway" }, { code: "503", name: "Service Unavailable" }, { code: "504", name: "Gateway Timeout" }] },
  ];

  return (
    <>
      <Helmet><title>HTTP Status Codes Reference</title></Helmet>
      <ToolLayout title="HTTP Status Codes" description="Reference for common HTTP status codes" category="Developer Tools" categoryPath="/category/developer">
        <div className="space-y-4">
          {codes.map(group => (
            <Card key={group.range}>
              <CardHeader className="pb-2"><CardTitle className="text-lg">{group.range}</CardTitle></CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {group.items.map(item => (
                    <div key={item.code} className="flex items-center gap-2 bg-muted p-2 rounded">
                      <span className="font-mono font-bold">{item.code}</span>
                      <span className="text-sm text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ToolLayout>
    </>
  );
};
export default HttpStatusCodes;
