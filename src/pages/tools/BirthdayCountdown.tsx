import { useState, useEffect } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Cake } from "lucide-react";

const BirthdayCountdown = () => {
  const [birthday, setBirthday] = useState("");
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [age, setAge] = useState(0);

  useEffect(() => {
    if (!birthday) return;

    const updateCountdown = () => {
      const now = new Date();
      const bday = new Date(birthday);
      
      // Calculate age
      let ageDiff = now.getFullYear() - bday.getFullYear();
      if (now.getMonth() < bday.getMonth() || 
          (now.getMonth() === bday.getMonth() && now.getDate() < bday.getDate())) {
        ageDiff--;
      }
      setAge(ageDiff);

      // Next birthday
      const nextBday = new Date(now.getFullYear(), bday.getMonth(), bday.getDate());
      if (nextBday <= now) {
        nextBday.setFullYear(nextBday.getFullYear() + 1);
      }

      const diff = nextBday.getTime() - now.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [birthday]);

  return (
    <ToolLayout
      title="Birthday Countdown"
      description="Count down the days until your next birthday"
      category="Generators"
      categoryPath="/category/generators"
      keywords={["birthday countdown", "days until birthday", "birthday timer", "age calculator"]}
      faqs={[
        { question: "Does it update in real-time?", answer: "Yes, the countdown updates every second." },
        { question: "Can I share the countdown?", answer: "You can take a screenshot or share the page URL." }
      ]}
      howItWorks={[
        { step: 1, title: "Enter Birthday", description: "Select your birth date" },
        { step: 2, title: "View Countdown", description: "See days until your next birthday" },
        { step: 3, title: "Track Age", description: "View your current age" }
      ]}
    >
      <div className="space-y-8">
        <div className="max-w-md mx-auto">
          <Label>Your Birthday</Label>
          <Input
            type="date"
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            className="mt-2"
          />
        </div>

        {birthday && (
          <>
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <Cake className="w-12 h-12 mx-auto mb-4 text-primary" />
              <p className="text-lg text-muted-foreground mb-2">You are currently</p>
              <p className="text-5xl font-bold">{age} years old</p>
            </div>

            <div>
              <h3 className="text-center text-lg font-semibold mb-4">Next Birthday In</h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="p-4 bg-secondary/50 rounded-lg text-center">
                  <p className="text-4xl font-bold text-primary">{countdown.days}</p>
                  <p className="text-sm text-muted-foreground">Days</p>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg text-center">
                  <p className="text-4xl font-bold text-primary">{countdown.hours}</p>
                  <p className="text-sm text-muted-foreground">Hours</p>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg text-center">
                  <p className="text-4xl font-bold text-primary">{countdown.minutes}</p>
                  <p className="text-sm text-muted-foreground">Minutes</p>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg text-center">
                  <p className="text-4xl font-bold text-primary">{countdown.seconds}</p>
                  <p className="text-sm text-muted-foreground">Seconds</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </ToolLayout>
  );
};

export default BirthdayCountdown;
