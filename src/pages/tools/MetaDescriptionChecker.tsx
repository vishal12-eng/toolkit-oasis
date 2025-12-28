import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

const MetaDescriptionChecker = () => {
  const [description, setDescription] = useState("");

  const length = description.length;
  const isOptimal = length >= 150 && length <= 160;
  const isTooShort = length < 120 && length > 0;
  const isTooLong = length > 160;
  const isAcceptable = length >= 120 && length < 150;

  const getStatus = () => {
    if (length === 0) return null;
    if (isOptimal) return { icon: CheckCircle, color: "text-green-500", message: "Perfect length!" };
    if (isTooShort) return { icon: XCircle, color: "text-red-500", message: "Too short - expand your description" };
    if (isTooLong) return { icon: AlertCircle, color: "text-yellow-500", message: "May be truncated in search results" };
    if (isAcceptable) return { icon: AlertCircle, color: "text-yellow-500", message: "Good, but could use a few more characters" };
    return null;
  };

  const status = getStatus();

  const getProgressColor = () => {
    if (length === 0) return "bg-muted";
    if (isOptimal) return "bg-green-500";
    if (isTooShort || isTooLong) return "bg-red-500";
    return "bg-yellow-500";
  };

  return (
    <ToolLayout
      title="Meta Description Checker"
      description="Check if your meta description is optimized for SEO and search results"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["meta", "description", "seo", "check", "length"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Enter Your Meta Description</label>
          <Textarea
            placeholder="Enter a compelling description that summarizes your page content and encourages users to click through from search results..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="bg-secondary"
          />
        </div>

        {/* Character Count Progress */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Characters: {length}</span>
            <span className="text-muted-foreground">Optimal: 150-160</span>
          </div>
          <div className="h-3 bg-secondary rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${Math.min((length / 170) * 100, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>0</span>
            <span className="text-green-500">150-160</span>
            <span>170+</span>
          </div>
        </div>

        {status && (
          <div className={`flex items-center gap-3 p-4 rounded-lg ${
            status.color === "text-green-500" ? "bg-green-500/10 border border-green-500/20" :
            status.color === "text-red-500" ? "bg-red-500/10 border border-red-500/20" :
            "bg-yellow-500/10 border border-yellow-500/20"
          }`}>
            <status.icon className={`w-5 h-5 ${status.color}`} />
            <span className={status.color}>{status.message}</span>
          </div>
        )}

        {/* SERP Preview */}
        {description && (
          <div className="space-y-3">
            <h3 className="font-medium">Search Results Preview</h3>
            <div className="p-4 bg-white rounded-lg border">
              <p className="text-blue-600 hover:underline text-lg cursor-pointer">
                Example Page Title | Your Brand
              </p>
              <p className="text-green-700 text-sm">https://example.com/page</p>
              <p className="text-gray-600 text-sm mt-1">
                {description.slice(0, 160)}{description.length > 160 ? "..." : ""}
              </p>
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="p-4 bg-secondary rounded-lg">
          <h4 className="font-medium mb-3">Meta Description Best Practices</h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Keep descriptions between 150-160 characters</li>
            <li>• Include your primary keyword naturally</li>
            <li>• Make each description unique per page</li>
            <li>• Include a call-to-action when appropriate</li>
            <li>• Write for humans first, then optimize for search</li>
            <li>• Accurately describe the page content</li>
          </ul>
        </div>
      </div>
    </ToolLayout>
  );
};

export default MetaDescriptionChecker;
