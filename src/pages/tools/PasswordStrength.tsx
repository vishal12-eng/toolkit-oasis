import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle } from "lucide-react";

const PasswordStrength = () => {
  const [password, setPassword] = useState("");

  const checks = [
    { label: "At least 8 characters", test: password.length >= 8 },
    { label: "Contains uppercase", test: /[A-Z]/.test(password) },
    { label: "Contains lowercase", test: /[a-z]/.test(password) },
    { label: "Contains number", test: /\d/.test(password) },
    { label: "Contains special character", test: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
    { label: "At least 12 characters", test: password.length >= 12 },
  ];

  const score = checks.filter(c => c.test).length;
  const strength = score <= 2 ? "Weak" : score <= 4 ? "Medium" : "Strong";
  const color = score <= 2 ? "bg-red-500" : score <= 4 ? "bg-yellow-500" : "bg-green-500";

  return (
    <>
      <Helmet><title>Password Strength Checker | Free Online Tools</title></Helmet>
      <ToolLayout title="Password Strength Checker" description="Check the strength of your password" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div><Label>Enter Password</Label><Input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password to check" /></div>
          {password && (
            <>
              <Card><CardContent className="p-4">
                <div className="flex justify-between mb-2"><span className="font-medium">Strength: {strength}</span><span>{Math.round((score / 6) * 100)}%</span></div>
                <Progress value={(score / 6) * 100} className={color} />
              </CardContent></Card>
              <Card><CardContent className="p-4 space-y-2">
                {checks.map((check, i) => (
                  <div key={i} className="flex items-center gap-2">{check.test ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />}<span className={check.test ? "" : "text-muted-foreground"}>{check.label}</span></div>
                ))}
              </CardContent></Card>
            </>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default PasswordStrength;
