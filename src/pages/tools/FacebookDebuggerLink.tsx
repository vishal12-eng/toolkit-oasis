import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const FacebookDebuggerLink = () => {
  return (
    <>
      <Helmet><title>Facebook Sharing Debugger</title></Helmet>
      <ToolLayout title="Facebook Sharing Debugger" description="Debug and preview how your links appear on Facebook" category="Social Media Tools" categoryPath="/category/social">
        <div className="space-y-6">
          <Card><CardContent className="p-6 text-center">
            <h3 className="text-lg font-semibold mb-2">Facebook Sharing Debugger</h3>
            <p className="text-muted-foreground mb-4">Use Facebook's official tool to debug and preview how your URLs will appear when shared.</p>
            <Button asChild><a href="https://developers.facebook.com/tools/debug/" target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4 mr-2" />Open Facebook Debugger</a></Button>
          </CardContent></Card>
          
          <Card><CardContent className="p-4">
            <h4 className="font-semibold mb-2">What it does:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Shows how your page will look when shared</li>
              <li>• Validates Open Graph meta tags</li>
              <li>• Clears Facebook's cache for your URL</li>
              <li>• Shows any errors or warnings</li>
            </ul>
          </CardContent></Card>
        </div>
      </ToolLayout>
    </>
  );
};
export default FacebookDebuggerLink;
