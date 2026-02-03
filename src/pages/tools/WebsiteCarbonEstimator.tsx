import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Leaf, Globe, Zap, Server } from "lucide-react";
import { toast } from "sonner";

const WebsiteCarbonEstimator = () => {
  const [pageSize, setPageSize] = useState("");
  const [monthlyVisits, setMonthlyVisits] = useState("");
  const [result, setResult] = useState<{
    perVisit: number;
    monthly: number;
    yearly: number;
    trees: number;
    grade: string;
    gradeColor: string;
    tips: string[];
  } | null>(null);

  const calculate = () => {
    const size = parseFloat(pageSize);
    const visits = parseInt(monthlyVisits);

    if (isNaN(size) || size <= 0) {
      toast.error("Please enter a valid page size in KB");
      return;
    }
    if (isNaN(visits) || visits <= 0) {
      toast.error("Please enter valid monthly visits");
      return;
    }

    // Carbon calculation based on website carbon methodology
    // Average: 0.5g CO2 per page view for 1MB page
    const sizeMB = size / 1024;
    const co2PerVisit = sizeMB * 0.5; // grams of CO2
    const monthlyEmissions = co2PerVisit * visits;
    const yearlyEmissions = monthlyEmissions * 12;
    
    // One tree absorbs about 10kg (10000g) of CO2 per year
    const treesNeeded = yearlyEmissions / 10000;

    // Grading based on per-visit emissions
    let grade = "A+";
    let gradeColor = "text-green-500";
    const tips: string[] = [];

    if (co2PerVisit < 0.2) {
      grade = "A+";
      gradeColor = "text-green-500";
      tips.push("Excellent! Your page is very eco-friendly.");
    } else if (co2PerVisit < 0.5) {
      grade = "A";
      gradeColor = "text-green-400";
      tips.push("Great job! Your page is cleaner than most.");
    } else if (co2PerVisit < 0.8) {
      grade = "B";
      gradeColor = "text-yellow-500";
      tips.push("Good, but there's room for improvement.");
      tips.push("Consider optimizing images with modern formats like WebP.");
    } else if (co2PerVisit < 1.2) {
      grade = "C";
      gradeColor = "text-orange-500";
      tips.push("Average performance - optimization recommended.");
      tips.push("Compress images and minify CSS/JS files.");
      tips.push("Consider lazy loading for below-fold content.");
    } else if (co2PerVisit < 2) {
      grade = "D";
      gradeColor = "text-red-400";
      tips.push("Below average - significant improvements needed.");
      tips.push("Reduce image sizes and remove unused code.");
      tips.push("Use a CDN and enable caching.");
      tips.push("Consider server-side rendering for faster loads.");
    } else {
      grade = "F";
      gradeColor = "text-red-600";
      tips.push("High carbon footprint - urgent optimization needed.");
      tips.push("Audit and remove unnecessary resources.");
      tips.push("Compress all assets and optimize delivery.");
      tips.push("Consider green web hosting providers.");
    }

    setResult({
      perVisit: co2PerVisit,
      monthly: monthlyEmissions,
      yearly: yearlyEmissions,
      trees: treesNeeded,
      grade,
      gradeColor,
      tips
    });

    toast.success("Carbon footprint calculated!");
  };

  const faqItems = [
    {
      question: "How is website carbon calculated?",
      answer: "Website carbon is estimated based on data transfer (page size), which requires energy for servers, networks, and user devices. The calculation uses industry-standard methodology considering electricity usage and carbon intensity of power grids."
    },
    {
      question: "Why does website carbon matter?",
      answer: "The internet accounts for about 3.7% of global carbon emissions, similar to the airline industry. Optimizing websites reduces energy consumption, improves user experience, and helps combat climate change."
    },
    {
      question: "How can I reduce my website's carbon footprint?",
      answer: "Key strategies include: optimizing images, using modern formats like WebP, minifying code, enabling caching, using a CDN, choosing green hosting, and removing unused resources."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Enter page size", description: "Input your webpage size in KB (check DevTools Network tab)" },
    { step: 2, title: "Add monthly visits", description: "Estimate your monthly page views" },
    { step: 3, title: "Calculate", description: "Get your carbon footprint estimate and grade" },
    { step: 4, title: "Optimize", description: "Follow recommendations to reduce emissions" }
  ];

  return (
    <ToolLayout
      title="Website Carbon Estimator"
      description="Estimate the carbon footprint of your website based on page size and traffic"
      category="seo"
      categoryPath="/category/seo"
      keywords={["carbon footprint", "green web", "sustainability", "eco-friendly", "website optimization"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="size">Page Size (KB)</Label>
            <Input
              id="size"
              type="number"
              value={pageSize}
              onChange={(e) => setPageSize(e.target.value)}
              placeholder="e.g., 500"
              className="bg-background/50 border-border/50 mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Check DevTools → Network → transferred size
            </p>
          </div>
          <div>
            <Label htmlFor="visits">Monthly Page Views</Label>
            <Input
              id="visits"
              type="number"
              value={monthlyVisits}
              onChange={(e) => setMonthlyVisits(e.target.value)}
              placeholder="e.g., 10000"
              className="bg-background/50 border-border/50 mt-2"
            />
          </div>
        </div>

        <Button onClick={calculate} className="w-full">
          <Leaf className="mr-2 h-4 w-4" />
          Calculate Carbon Footprint
        </Button>

        {result && (
          <div className="space-y-4">
            <div className="p-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl border border-green-500/30 text-center">
              <span className={`text-6xl font-bold ${result.gradeColor}`}>
                {result.grade}
              </span>
              <p className="text-sm text-muted-foreground mt-2">Carbon Rating</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-secondary/50 rounded-lg text-center">
                <Zap className="h-5 w-5 mx-auto mb-2 text-yellow-500" />
                <p className="text-lg font-bold">{result.perVisit.toFixed(2)}g</p>
                <p className="text-xs text-muted-foreground">CO₂ per visit</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg text-center">
                <Globe className="h-5 w-5 mx-auto mb-2 text-blue-500" />
                <p className="text-lg font-bold">{(result.monthly / 1000).toFixed(2)}kg</p>
                <p className="text-xs text-muted-foreground">CO₂ monthly</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg text-center">
                <Server className="h-5 w-5 mx-auto mb-2 text-purple-500" />
                <p className="text-lg font-bold">{(result.yearly / 1000).toFixed(2)}kg</p>
                <p className="text-xs text-muted-foreground">CO₂ yearly</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg text-center">
                <Leaf className="h-5 w-5 mx-auto mb-2 text-green-500" />
                <p className="text-lg font-bold">{result.trees.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Trees to offset/year</p>
              </div>
            </div>

            <div className="p-4 bg-secondary/50 rounded-lg">
              <h3 className="font-semibold mb-2">Recommendations</h3>
              <ul className="space-y-2">
                {result.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Leaf className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default WebsiteCarbonEstimator;
