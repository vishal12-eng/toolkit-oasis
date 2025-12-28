import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface ImageResult {
  src: string;
  alt: string | null;
  status: 'good' | 'missing' | 'empty';
}

const AltTagChecker = () => {
  const [html, setHtml] = useState("");
  const [results, setResults] = useState<ImageResult[]>([]);
  const [analyzed, setAnalyzed] = useState(false);

  const analyzeHTML = () => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const images = doc.querySelectorAll('img');
    
    const imageResults: ImageResult[] = [];
    images.forEach(img => {
      const src = img.getAttribute('src') || 'unknown';
      const alt = img.getAttribute('alt');
      
      let status: 'good' | 'missing' | 'empty';
      if (alt === null) {
        status = 'missing';
      } else if (alt.trim() === '') {
        status = 'empty';
      } else {
        status = 'good';
      }
      
      imageResults.push({ src, alt, status });
    });
    
    setResults(imageResults);
    setAnalyzed(true);
  };

  const stats = {
    total: results.length,
    good: results.filter(r => r.status === 'good').length,
    missing: results.filter(r => r.status === 'missing').length,
    empty: results.filter(r => r.status === 'empty').length,
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'missing': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'empty': return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  return (
    <ToolLayout
      title="Alt Tag Checker"
      description="Analyze HTML to check if images have proper alt attributes for accessibility and SEO"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["alt", "tag", "image", "accessibility", "seo", "checker"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Paste HTML Code</label>
          <Textarea
            placeholder="Paste your HTML code here to analyze image alt tags..."
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            rows={8}
            className="bg-secondary font-mono text-sm"
          />
        </div>
        
        <Button onClick={analyzeHTML} className="w-full">
          Analyze Alt Tags
        </Button>

        {analyzed && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-secondary rounded-lg text-center">
                <div className="text-2xl font-bold">{stats.total}</div>
                <div className="text-sm text-muted-foreground">Total Images</div>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-500">{stats.good}</div>
                <div className="text-sm text-muted-foreground">With Alt</div>
              </div>
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-center">
                <div className="text-2xl font-bold text-red-500">{stats.missing}</div>
                <div className="text-sm text-muted-foreground">Missing Alt</div>
              </div>
              <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-center">
                <div className="text-2xl font-bold text-yellow-500">{stats.empty}</div>
                <div className="text-sm text-muted-foreground">Empty Alt</div>
              </div>
            </div>

            {results.length > 0 ? (
              <div className="space-y-3">
                <h3 className="font-semibold">Image Details</h3>
                {results.map((result, i) => (
                  <div key={i} className="p-4 bg-secondary rounded-lg flex items-start gap-3">
                    {getStatusIcon(result.status)}
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-sm truncate">{result.src}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {result.status === 'good' && `Alt: "${result.alt}"`}
                        {result.status === 'missing' && "Alt attribute is missing"}
                        {result.status === 'empty' && "Alt attribute is empty"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground">No images found in the HTML</p>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default AltTagChecker;
