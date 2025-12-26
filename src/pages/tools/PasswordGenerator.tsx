import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, Check, RefreshCw, Shield, Eye, EyeOff } from "lucide-react";

const PasswordGenerator = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(true);

  const generatePassword = () => {
    let charset = "";
    if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) charset += "0123456789";
    if (includeSymbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!charset) {
      toast.error("Please select at least one character type");
      return;
    }

    let result = "";
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    
    for (let i = 0; i < length; i++) {
      result += charset[array[i] % charset.length];
    }

    setPassword(result);
    toast.success("Password generated!");
  };

  const handleCopy = async () => {
    if (!password) {
      toast.error("Generate a password first");
      return;
    }
    await navigator.clipboard.writeText(password);
    setCopied(true);
    toast.success("Password copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const getStrength = () => {
    if (!password) return { label: "None", color: "bg-muted", score: 0 };
    
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return { label: "Weak", color: "bg-red-500", score };
    if (score <= 4) return { label: "Fair", color: "bg-yellow-500", score };
    if (score <= 5) return { label: "Good", color: "bg-blue-500", score };
    return { label: "Strong", color: "bg-green-500", score };
  };

  const strength = getStrength();

  return (
    <>
      <Helmet>
        <title>Password Generator - Create Strong Passwords | ToolHub</title>
        <meta name="description" content="Generate strong, secure passwords online for free. Customize length and character types. Create uncrackable passwords instantly." />
        <meta name="keywords" content="password generator, strong password, secure password, random password, password creator" />
      </Helmet>
      <ToolLayout
        title="Password Generator"
        description="Generate secure, random passwords"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["password", "secure", "random", "generator"]}
      >
        <div className="space-y-6">
          {/* Generated Password */}
          <div className="relative">
            <div className="flex items-center gap-2 p-4 bg-secondary/50 rounded-lg font-mono text-lg break-all">
              <Shield className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="flex-1">
                {password ? (showPassword ? password : "•".repeat(password.length)) : "Click generate to create a password"}
              </span>
              {password && (
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-2 rounded hover:bg-card transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded hover:bg-card transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Strength Meter */}
          {password && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Password Strength</span>
                <span className="text-sm font-medium">{strength.label}</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${strength.color}`}
                  style={{ width: `${(strength.score / 7) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Options */}
          <div className="space-y-4">
            {/* Length Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Password Length</label>
                <span className="text-sm text-primary font-medium">{length}</span>
              </div>
              <input
                type="range"
                min={4}
                max={64}
                value={length}
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>4</span>
                <span>64</span>
              </div>
            </div>

            {/* Character Options */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Uppercase (A-Z)", state: includeUppercase, setter: setIncludeUppercase },
                { label: "Lowercase (a-z)", state: includeLowercase, setter: setIncludeLowercase },
                { label: "Numbers (0-9)", state: includeNumbers, setter: setIncludeNumbers },
                { label: "Symbols (!@#$)", state: includeSymbols, setter: setIncludeSymbols }
              ].map(option => (
                <label key={option.label} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg cursor-pointer hover:bg-secondary/70 transition-colors">
                  <input
                    type="checkbox"
                    checked={option.state}
                    onChange={(e) => option.setter(e.target.checked)}
                    className="w-4 h-4 rounded accent-primary"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button onClick={generatePassword} className="btn-primary w-full py-4 text-lg">
            <RefreshCw className="w-5 h-5" />
            Generate Password
          </button>
        </div>
      </ToolLayout>
    </>
  );
};

export default PasswordGenerator;
