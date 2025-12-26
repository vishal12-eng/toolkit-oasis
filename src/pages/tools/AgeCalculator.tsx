import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState("");

  const age = useMemo(() => {
    if (!birthDate) return null;
    
    const birth = new Date(birthDate);
    const today = new Date();
    
    if (birth > today) return null;

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays, totalWeeks, totalMonths, totalHours, totalMinutes, daysToNextBirthday };
  }, [birthDate]);

  return (
    <>
      <Helmet>
        <title>Age Calculator - Calculate Your Exact Age | ToolBox Pro</title>
        <meta name="description" content="Calculate your exact age in years, months, days, hours, and minutes. Find days until your next birthday." />
      </Helmet>
      <ToolLayout
        title="Age Calculator"
        description="Calculate age from birth date"
        category="Math & Calculators"
        categoryPath="/category/math"
        keywords={["age", "birthday", "calculate", "date"]}
      >
        <div className="space-y-6">
          <div>
            <Label htmlFor="birthdate" className="mb-2 block">Birth Date</Label>
            <Input
              id="birthdate"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="max-w-xs"
            />
          </div>

          {age && (
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl text-center">
                <p className="text-5xl font-bold mb-2">
                  {age.years} <span className="text-2xl text-muted-foreground">years</span>
                </p>
                <p className="text-xl text-muted-foreground">
                  {age.months} months and {age.days} days
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: "Total Months", value: age.totalMonths.toLocaleString() },
                  { label: "Total Weeks", value: age.totalWeeks.toLocaleString() },
                  { label: "Total Days", value: age.totalDays.toLocaleString() },
                  { label: "Total Hours", value: age.totalHours.toLocaleString() },
                  { label: "Total Minutes", value: age.totalMinutes.toLocaleString() },
                  { label: "Days to Birthday", value: age.daysToNextBirthday.toString() },
                ].map(item => (
                  <div key={item.label} className="p-4 bg-secondary rounded-lg text-center">
                    <p className="text-2xl font-bold">{item.value}</p>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default AgeCalculator;
