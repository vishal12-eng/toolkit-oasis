import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Unlock, Copy, Check, AlertTriangle, Key } from "lucide-react";
import { toast } from "sonner";

const TextEncryption = () => {
  const [plainText, setPlainText] = useState("");
  const [encryptedText, setEncryptedText] = useState("");
  const [password, setPassword] = useState("");
  const [decryptPassword, setDecryptPassword] = useState("");
  const [decryptInput, setDecryptInput] = useState("");
  const [decryptedText, setDecryptedText] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  // Simple XOR encryption with password (for demonstration - NOT cryptographically secure)
  const xorEncrypt = (text: string, key: string): string => {
    if (!key) return "";
    let result = "";
    for (let i = 0; i < text.length; i++) {
      result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return btoa(result); // Base64 encode for safe storage
  };

  const xorDecrypt = (encrypted: string, key: string): string => {
    if (!key) return "";
    try {
      const decoded = atob(encrypted); // Base64 decode
      let result = "";
      for (let i = 0; i < decoded.length; i++) {
        result += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length));
      }
      return result;
    } catch {
      return "";
    }
  };

  // Caesar cipher
  const caesarEncrypt = (text: string, shift: number): string => {
    return text.split('').map(char => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const base = char === char.toUpperCase() ? 65 : 97;
        return String.fromCharCode(((code - base + shift) % 26) + base);
      }
      return char;
    }).join('');
  };

  // ROT13
  const rot13 = (text: string): string => caesarEncrypt(text, 13);

  // Reverse
  const reverse = (text: string): string => text.split('').reverse().join('');

  // Binary
  const toBinary = (text: string): string => {
    return text.split('').map(char => char.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
  };

  const fromBinary = (binary: string): string => {
    return binary.split(' ').map(bin => String.fromCharCode(parseInt(bin, 2))).join('');
  };

  const handleEncrypt = (method: string) => {
    if (!plainText) {
      toast.error("Please enter text to encrypt");
      return;
    }

    let result = "";
    switch (method) {
      case "xor":
        if (!password) {
          toast.error("Please enter a password");
          return;
        }
        result = xorEncrypt(plainText, password);
        break;
      case "rot13":
        result = rot13(plainText);
        break;
      case "reverse":
        result = reverse(plainText);
        break;
      case "binary":
        result = toBinary(plainText);
        break;
      case "base64":
        result = btoa(plainText);
        break;
    }
    setEncryptedText(result);
    toast.success("Text encrypted!");
  };

  const handleDecrypt = (method: string) => {
    if (!decryptInput) {
      toast.error("Please enter text to decrypt");
      return;
    }
    setError("");

    let result = "";
    try {
      switch (method) {
        case "xor":
          if (!decryptPassword) {
            toast.error("Please enter the password");
            return;
          }
          result = xorDecrypt(decryptInput, decryptPassword);
          break;
        case "rot13":
          result = rot13(decryptInput);
          break;
        case "reverse":
          result = reverse(decryptInput);
          break;
        case "binary":
          result = fromBinary(decryptInput);
          break;
        case "base64":
          result = atob(decryptInput);
          break;
      }
      setDecryptedText(result);
      toast.success("Text decrypted!");
    } catch (e) {
      setError("Failed to decrypt. Check your input and password.");
      toast.error("Decryption failed");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Text Encryption Tool - Encrypt & Decrypt Text | Toolnix</title>
        <meta name="description" content="Encrypt and decrypt text using various methods including XOR, ROT13, Base64, and more. Free online text encryption tool for privacy." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/tools/text-encryption" />
      </Helmet>
      <ToolLayout
        title="Text Encryption Tool"
        description="Encrypt and decrypt text using various encoding methods for privacy and fun"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["text encryption", "encrypt", "decrypt", "cipher", "encoding"]}
      >
        <div className="space-y-6">
          {/* Warning */}
          <Card className="bg-amber-500/10 border-amber-500/30">
            <CardContent className="p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
              <div className="text-sm">
                <strong className="text-amber-500">Note:</strong> These are simple encoding methods for educational purposes and casual use. 
                For sensitive data, use proper cryptographic libraries and tools.
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="encrypt" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="encrypt" className="flex items-center gap-2">
                <Lock className="w-4 h-4" /> Encrypt
              </TabsTrigger>
              <TabsTrigger value="decrypt" className="flex items-center gap-2">
                <Unlock className="w-4 h-4" /> Decrypt
              </TabsTrigger>
            </TabsList>

            {/* Encrypt Tab */}
            <TabsContent value="encrypt" className="space-y-4">
              <div>
                <Label htmlFor="plaintext" className="mb-2 block">Text to Encrypt</Label>
                <Textarea
                  id="plaintext"
                  value={plainText}
                  onChange={(e) => setPlainText(e.target.value)}
                  placeholder="Enter your secret message here..."
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="password" className="mb-2 block flex items-center gap-2">
                  <Key className="w-4 h-4" /> Password (for XOR encryption)
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password..."
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                <Button onClick={() => handleEncrypt("xor")} className="w-full">
                  XOR + Password
                </Button>
                <Button onClick={() => handleEncrypt("rot13")} variant="outline" className="w-full">
                  ROT13
                </Button>
                <Button onClick={() => handleEncrypt("reverse")} variant="outline" className="w-full">
                  Reverse
                </Button>
                <Button onClick={() => handleEncrypt("binary")} variant="outline" className="w-full">
                  Binary
                </Button>
                <Button onClick={() => handleEncrypt("base64")} variant="outline" className="w-full">
                  Base64
                </Button>
              </div>

              {encryptedText && (
                <Card className="bg-muted/30">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <Label className="text-sm font-medium">Encrypted Result</Label>
                      <Button size="sm" variant="ghost" onClick={() => copyToClipboard(encryptedText)}>
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                    <pre className="text-sm bg-background p-3 rounded-lg overflow-x-auto break-all whitespace-pre-wrap">
                      {encryptedText}
                    </pre>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Decrypt Tab */}
            <TabsContent value="decrypt" className="space-y-4">
              <div>
                <Label htmlFor="decryptinput" className="mb-2 block">Encrypted Text</Label>
                <Textarea
                  id="decryptinput"
                  value={decryptInput}
                  onChange={(e) => setDecryptInput(e.target.value)}
                  placeholder="Paste encrypted text here..."
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="decryptpassword" className="mb-2 block flex items-center gap-2">
                  <Key className="w-4 h-4" /> Password (for XOR decryption)
                </Label>
                <Input
                  id="decryptpassword"
                  type="password"
                  value={decryptPassword}
                  onChange={(e) => setDecryptPassword(e.target.value)}
                  placeholder="Enter password..."
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                <Button onClick={() => handleDecrypt("xor")} className="w-full">
                  XOR + Password
                </Button>
                <Button onClick={() => handleDecrypt("rot13")} variant="outline" className="w-full">
                  ROT13
                </Button>
                <Button onClick={() => handleDecrypt("reverse")} variant="outline" className="w-full">
                  Reverse
                </Button>
                <Button onClick={() => handleDecrypt("binary")} variant="outline" className="w-full">
                  Binary
                </Button>
                <Button onClick={() => handleDecrypt("base64")} variant="outline" className="w-full">
                  Base64
                </Button>
              </div>

              {error && (
                <div className="text-sm text-red-500">{error}</div>
              )}

              {decryptedText && !error && (
                <Card className="bg-green-500/10 border-green-500/30">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <Label className="text-sm font-medium text-green-500">Decrypted Result</Label>
                      <Button size="sm" variant="ghost" onClick={() => copyToClipboard(decryptedText)}>
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                    <pre className="text-sm bg-background p-3 rounded-lg overflow-x-auto break-all whitespace-pre-wrap">
                      {decryptedText}
                    </pre>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>

          {/* Methods Explanation */}
          <Card className="bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">📚 Encryption Methods Explained</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <strong className="text-foreground">XOR + Password:</strong>
                  <p>Uses password-based XOR operation. Same password needed to decrypt.</p>
                </div>
                <div>
                  <strong className="text-foreground">ROT13:</strong>
                  <p>Rotates letters by 13 positions. Apply twice to get original text.</p>
                </div>
                <div>
                  <strong className="text-foreground">Reverse:</strong>
                  <p>Simply reverses the text. Apply twice to restore.</p>
                </div>
                <div>
                  <strong className="text-foreground">Binary:</strong>
                  <p>Converts text to binary representation (0s and 1s).</p>
                </div>
                <div className="md:col-span-2">
                  <strong className="text-foreground">Base64:</strong>
                  <p>Standard encoding for binary-to-text. Widely used in web development.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ToolLayout>
    </>
  );
};

export default TextEncryption;
