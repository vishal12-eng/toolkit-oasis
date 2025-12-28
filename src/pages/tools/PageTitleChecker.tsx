import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

const PageTitleChecker = () => {
  const [title, setTitle] = useState("");

  const length = title.length;
  const isOptimal = length >= 50 && length <= 60;
  const isTooShort = length < 30 && length > 0;
  const isTooLong = length > 60;
  const isAcceptable = length >= 30 && length < 50;

  const getStatus = () => {
    if (length === 0) return null;
    if (isOptimal) return { icon: CheckCircle, color: "text-green-500", message: "Perfect length!" };
    if (isTooShort) return { icon: XCircle, color: "text-red-500", message: "Too short - add more descriptive text" };
    if (isTooLong) return { icon: AlertCircle, color: "text-yellow-500", message: "May be truncated in search results" };
    if (isAcceptable) return { icon: AlertCircle, color: "text-yellow-500", message: "Consider adding a few more characters" };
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
      title="Page Title Checker"
      description="Check if your page title is optimized for SEO and search results display"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["title", "seo", "check", "length", "optimize"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Enter Your Page Title</label>
          <Input
            placeholder="Your Page Title | Brand Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-secondary text-lg"
          />
        </div>

        {/* Character Count Progress */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Characters: {length}</span>
            <span className="text-muted-foreground">Optimal: 50-60</span>
          </div>
          <div className="h-3 bg-secondary rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${Math.min((length / 70) * 100, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>0</span>
            <span className="text-green-500">50-60</span>
            <span>70+</span>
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
        {title && (
          <div className="space-y-3">
            <h3 className="font-medium">Search Results Preview</h3>
            <div className="p-4 bg-white rounded-lg border">
              <p className="text-blue-600 hover:underline text-lg truncate cursor-pointer">
                {title.slice(0, 60)}{title.length > 60 ? "..." : ""}
              </p>
              <p className="text-green-700 text-sm">https://example.com/page</p>
              <p className="text-gray-600 text-sm mt-1">
                This is a sample meta description that would appear under your title in search results...
              </p>
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="p-4 bg-secondary rounded-lg">
          <h4 className="font-medium mb-3">Title Tag Best Practices</h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Keep titles between 50-60 characters for optimal display</li>
            <li>• Include your primary keyword near the beginning</li>
            <li>• Make each page title unique</li>
            <li>• Consider adding your brand name at the end</li>
            <li>• Make it compelling to encourage clicks</li>
          </ul>
        </div>
      </div>
    </ToolLayout>
  );
};

export default PageTitleChecker;
