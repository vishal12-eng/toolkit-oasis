import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Calculator, Heart } from "lucide-react";
import { toast } from "sonner";

const DueDateCalculator = () => {
  const [lmpDate, setLmpDate] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [result, setResult] = useState<{
    dueDate: string;
    conception: string;
    firstTrimester: string;
    secondTrimester: string;
    thirdTrimester: string;
    weeksPregnant: number;
    daysRemaining: number;
  } | null>(null);

  const calculate = () => {
    if (!lmpDate) {
      toast.error("Please enter the last menstrual period date");
      return;
    }

    const lmp = new Date(lmpDate);
    const cycle = parseInt(cycleLength);
    const ovulationAdjust = cycle - 14;

    // Naegele's rule: LMP + 280 days (40 weeks) adjusted for cycle length
    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280 + (ovulationAdjust - 14));

    const conception = new Date(lmp);
    conception.setDate(conception.getDate() + ovulationAdjust);

    const firstTrimesterEnd = new Date(lmp);
    firstTrimesterEnd.setDate(firstTrimesterEnd.getDate() + 84); // 12 weeks

    const secondTrimesterEnd = new Date(lmp);
    secondTrimesterEnd.setDate(secondTrimesterEnd.getDate() + 189); // 27 weeks

    const today = new Date();
    const daysSinceLmp = Math.floor((today.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24));
    const weeksPregnant = Math.floor(daysSinceLmp / 7);
    const daysRemaining = Math.floor((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    setResult({
      dueDate: dueDate.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
      conception: conception.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      firstTrimester: firstTrimesterEnd.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      secondTrimester: secondTrimesterEnd.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      thirdTrimester: dueDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      weeksPregnant: Math.max(0, weeksPregnant),
      daysRemaining: Math.max(0, daysRemaining)
    });

    toast.success("Due date calculated!");
  };

  const faqItems = [
    {
      question: "How accurate is this due date calculator?",
      answer: "This calculator uses Naegele's rule, which is the standard method used by healthcare providers. However, only about 5% of babies are born on their exact due date. Most babies arrive within 2 weeks before or after."
    },
    {
      question: "What is LMP?",
      answer: "LMP stands for Last Menstrual Period. It's the first day of your most recent period before becoming pregnant. This date is used as the starting point for calculating pregnancy dates."
    },
    {
      question: "Why does cycle length matter?",
      answer: "The standard 28-day cycle assumes ovulation on day 14. If your cycle is longer or shorter, the calculator adjusts the due date accordingly, as ovulation typically occurs 14 days before your next period."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Enter LMP date", description: "Input the first day of your last menstrual period" },
    { step: 2, title: "Set cycle length", description: "Select your average menstrual cycle length" },
    { step: 3, title: "Calculate", description: "Get your estimated due date and pregnancy milestones" }
  ];

  return (
    <ToolLayout
      title="Due Date Calculator"
      description="Calculate your pregnancy due date based on your last menstrual period"
      category="math"
      categoryPath="/category/math"
      keywords={["due date", "pregnancy calculator", "baby due date", "conception date", "trimester"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="lmp">First Day of Last Period (LMP)</Label>
            <Input
              id="lmp"
              type="date"
              value={lmpDate}
              onChange={(e) => setLmpDate(e.target.value)}
              className="bg-background/50 border-border/50 mt-2"
            />
          </div>
          <div>
            <Label htmlFor="cycle">Average Cycle Length</Label>
            <Select value={cycleLength} onValueChange={setCycleLength}>
              <SelectTrigger className="bg-background/50 border-border/50 mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35].map((days) => (
                  <SelectItem key={days} value={days.toString()}>
                    {days} days {days === 28 ? "(average)" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button onClick={calculate} className="w-full">
          <Calculator className="mr-2 h-4 w-4" />
          Calculate Due Date
        </Button>

        {result && (
          <div className="space-y-4">
            <div className="p-6 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-xl border border-pink-500/30 text-center">
              <Heart className="h-8 w-8 mx-auto mb-2 text-pink-500" />
              <p className="text-sm text-muted-foreground">Estimated Due Date</p>
              <p className="text-2xl font-bold text-pink-400">{result.dueDate}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {result.daysRemaining > 0 
                  ? `${result.daysRemaining} days remaining • ${result.weeksPregnant} weeks pregnant`
                  : "Due date has passed"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-secondary/50 rounded-lg">
                <Calendar className="h-5 w-5 mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">Estimated Conception</p>
                <p className="font-medium">{result.conception}</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">First Trimester Ends</p>
                <p className="font-medium">{result.firstTrimester}</p>
                <p className="text-xs text-muted-foreground">Week 12</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Second Trimester Ends</p>
                <p className="font-medium">{result.secondTrimester}</p>
                <p className="text-xs text-muted-foreground">Week 27</p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Third Trimester / Due Date</p>
                <p className="font-medium">{result.thirdTrimester}</p>
                <p className="text-xs text-muted-foreground">Week 40</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default DueDateCalculator;
