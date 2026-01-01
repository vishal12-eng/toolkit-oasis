import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

const EmailValidator = () => {
  const [email, setEmail] = useState("");

  const validate = (e: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = regex.test(e);
    const hasAt = e.includes('@');
    const hasDomain = e.split('@')[1]?.includes('.');
    const noSpaces = !e.includes(' ');
    const validLength = e.length >= 5 && e.length <= 254;
    return { isValid, hasAt, hasDomain, noSpaces, validLength };
  };

  const result = email ? validate(email) : null;

  return (
    <>
      <Helmet><title>Email Validator | Free Online Tools</title></Helmet>
      <ToolLayout title="Email Validator" description="Validate email address format" category="Utilities" categoryPath="/category/utilities">
        <div className="space-y-6">
          <div><Label>Enter Email Address</Label><Input type="text" value={email} onChange={e => setEmail(e.target.value)} placeholder="example@domain.com" /></div>
          {result && (
            <>
              <Card className={result.isValid ? "border-green-500" : "border-red-500"}><CardContent className="p-6 text-center">
                {result.isValid ? <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" /> : <XCircle className="h-12 w-12 text-red-500 mx-auto mb-2" />}
                <div className="text-xl font-bold">{result.isValid ? "Valid Email Format" : "Invalid Email Format"}</div>
              </CardContent></Card>
              <Card><CardContent className="p-4 space-y-2">
                <div className="flex items-center gap-2">{result.hasAt ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />}Contains @ symbol</div>
                <div className="flex items-center gap-2">{result.hasDomain ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />}Has valid domain</div>
                <div className="flex items-center gap-2">{result.noSpaces ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />}No spaces</div>
                <div className="flex items-center gap-2">{result.validLength ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />}Valid length</div>
              </CardContent></Card>
            </>
          )}
        </div>
      </ToolLayout>
    </>
  );
};
export default EmailValidator;
