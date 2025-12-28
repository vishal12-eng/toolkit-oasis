import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar, Info } from "lucide-react";

const DomainAgeCalculator = () => {
  const [registrationDate, setRegistrationDate] = useState("");
  const [result, setResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
  } | null>(null);

  const calculateAge = () => {
    const regDate = new Date(registrationDate);
    const today = new Date();
    
    if (isNaN(regDate.getTime())) return;

    const diffTime = Math.abs(today.getTime() - regDate.getTime());
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    let years = today.getFullYear() - regDate.getFullYear();
    let months = today.getMonth() - regDate.getMonth();
    let days = today.getDate() - regDate.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setResult({ years, months, days, totalDays });
  };

  return (
    <ToolLayout
      title="Domain Age Calculator"
      description="Calculate how old a domain is based on its registration date"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["domain", "age", "calculator", "whois", "registration"]}
    >
      <div className="space-y-6">
        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-blue-500">How to find domain registration date:</p>
            <p className="text-muted-foreground mt-1">
              Use a WHOIS lookup service like <a href="https://who.is" target="_blank" rel="noopener" className="text-primary hover:underline">who.is</a> to find the "Creation Date" of any domain.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Domain Registration Date</label>
          <Input
            type="date"
            value={registrationDate}
            onChange={(e) => setRegistrationDate(e.target.value)}
            className="bg-secondary"
          />
        </div>
        
        <Button onClick={calculateAge} className="w-full">
          <Calendar className="w-4 h-4 mr-2" />
          Calculate Domain Age
        </Button>

        {result && (
          <div className="space-y-4">
            <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl text-center">
              <h3 className="text-lg font-medium mb-2">Domain Age</h3>
              <p className="text-3xl font-bold">
                {result.years > 0 && `${result.years} year${result.years !== 1 ? 's' : ''} `}
                {result.months > 0 && `${result.months} month${result.months !== 1 ? 's' : ''} `}
                {result.days} day{result.days !== 1 ? 's' : ''}
              </p>
              <p className="text-muted-foreground mt-2">({result.totalDays.toLocaleString()} total days)</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-secondary rounded-lg text-center">
                <div className="text-2xl font-bold">{result.years}</div>
                <div className="text-sm text-muted-foreground">Years</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg text-center">
                <div className="text-2xl font-bold">{result.months}</div>
                <div className="text-sm text-muted-foreground">Months</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg text-center">
                <div className="text-2xl font-bold">{result.days}</div>
                <div className="text-sm text-muted-foreground">Days</div>
              </div>
            </div>

            <div className="p-4 bg-secondary rounded-lg">
              <h4 className="font-medium mb-2">SEO Impact</h4>
              <p className="text-sm text-muted-foreground">
                {result.years >= 5 
                  ? "Excellent! Older domains typically have more authority and trust with search engines."
                  : result.years >= 2
                  ? "Good domain age. Continue building quality content and backlinks."
                  : "Newer domain. Focus on building quality content and earning backlinks to establish authority."}
              </p>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default DomainAgeCalculator;
