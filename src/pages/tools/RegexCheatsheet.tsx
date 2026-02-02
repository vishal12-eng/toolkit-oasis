import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Search, BookOpen } from "lucide-react";
import { toast } from "sonner";

interface RegexPattern {
  name: string;
  pattern: string;
  description: string;
  example: string;
  category: string;
}

const patterns: RegexPattern[] = [
  // Character Classes
  { name: "Any character", pattern: ".", description: "Matches any single character except newline", example: "c.t matches cat, cot, cut", category: "Character Classes" },
  { name: "Digit", pattern: "\\d", description: "Matches any digit (0-9)", example: "\\d+ matches 123", category: "Character Classes" },
  { name: "Non-digit", pattern: "\\D", description: "Matches any non-digit character", example: "\\D+ matches abc", category: "Character Classes" },
  { name: "Word character", pattern: "\\w", description: "Matches word characters (a-z, A-Z, 0-9, _)", example: "\\w+ matches hello_123", category: "Character Classes" },
  { name: "Non-word", pattern: "\\W", description: "Matches non-word characters", example: "\\W matches @, #, !", category: "Character Classes" },
  { name: "Whitespace", pattern: "\\s", description: "Matches whitespace (space, tab, newline)", example: "\\s+ matches spaces", category: "Character Classes" },
  { name: "Non-whitespace", pattern: "\\S", description: "Matches non-whitespace", example: "\\S+ matches words", category: "Character Classes" },
  
  // Quantifiers
  { name: "Zero or more", pattern: "*", description: "Matches 0 or more of the preceding element", example: "go*gle matches gogle, google, gooogle", category: "Quantifiers" },
  { name: "One or more", pattern: "+", description: "Matches 1 or more of the preceding element", example: "go+gle matches gogle, google (not ggle)", category: "Quantifiers" },
  { name: "Zero or one", pattern: "?", description: "Matches 0 or 1 of the preceding element", example: "colou?r matches color, colour", category: "Quantifiers" },
  { name: "Exactly n", pattern: "{n}", description: "Matches exactly n occurrences", example: "\\d{3} matches 123", category: "Quantifiers" },
  { name: "n or more", pattern: "{n,}", description: "Matches n or more occurrences", example: "\\d{2,} matches 12, 123, 1234", category: "Quantifiers" },
  { name: "Between n and m", pattern: "{n,m}", description: "Matches between n and m occurrences", example: "\\d{2,4} matches 12, 123, 1234", category: "Quantifiers" },
  
  // Anchors
  { name: "Start of string", pattern: "^", description: "Matches the start of the string", example: "^Hello matches Hello at start", category: "Anchors" },
  { name: "End of string", pattern: "$", description: "Matches the end of the string", example: "world$ matches world at end", category: "Anchors" },
  { name: "Word boundary", pattern: "\\b", description: "Matches a word boundary", example: "\\bword\\b matches whole word", category: "Anchors" },
  { name: "Non-word boundary", pattern: "\\B", description: "Matches a non-word boundary", example: "\\Bing matches within string", category: "Anchors" },
  
  // Groups
  { name: "Capturing group", pattern: "(abc)", description: "Groups and captures the match", example: "(\\d+)-(\\d+) captures both parts", category: "Groups" },
  { name: "Non-capturing group", pattern: "(?:abc)", description: "Groups without capturing", example: "(?:Mr|Ms). Smith", category: "Groups" },
  { name: "Named group", pattern: "(?<name>abc)", description: "Groups with a name", example: "(?<year>\\d{4})", category: "Groups" },
  { name: "Alternation", pattern: "a|b", description: "Matches a or b", example: "cat|dog matches cat or dog", category: "Groups" },
  
  // Common Patterns
  { name: "Email", pattern: "[\\w.-]+@[\\w.-]+\\.\\w+", description: "Matches email addresses", example: "user@example.com", category: "Common Patterns" },
  { name: "URL", pattern: "https?://[\\w.-]+(?:/[\\w.-]*)*", description: "Matches URLs", example: "https://example.com/path", category: "Common Patterns" },
  { name: "Phone (US)", pattern: "\\(?\\d{3}\\)?[-. ]?\\d{3}[-. ]?\\d{4}", description: "Matches US phone numbers", example: "(555) 123-4567", category: "Common Patterns" },
  { name: "IP Address", pattern: "\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}", description: "Matches IPv4 addresses", example: "192.168.1.1", category: "Common Patterns" },
  { name: "Date (YYYY-MM-DD)", pattern: "\\d{4}-\\d{2}-\\d{2}", description: "Matches ISO dates", example: "2024-01-15", category: "Common Patterns" },
  { name: "Hex Color", pattern: "#[0-9A-Fa-f]{6}", description: "Matches hex color codes", example: "#FF5733", category: "Common Patterns" },
  { name: "Username", pattern: "[a-zA-Z][a-zA-Z0-9_]{2,15}", description: "Matches usernames (3-16 chars)", example: "user_name123", category: "Common Patterns" },
  { name: "Strong Password", pattern: "(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}", description: "At least 8 chars with mixed case and number", example: "Password123", category: "Common Patterns" }
];

const RegexCheatsheet = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(patterns.map(p => p.category)))];

  const filteredPatterns = patterns.filter(p => {
    const matchesSearch = search === "" || 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.pattern.includes(search);
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const copyPattern = (pattern: string) => {
    navigator.clipboard.writeText(pattern);
    toast.success("Pattern copied to clipboard!");
  };

  const faqItems = [
    {
      question: "What is regex?",
      answer: "Regular expressions (regex) are patterns used to match character combinations in strings. They're essential for text search, validation, and manipulation in programming."
    },
    {
      question: "How do I use these patterns?",
      answer: "Click on any pattern to copy it, then use it in your programming language's regex functions like JavaScript's test(), match(), or replace() methods."
    },
    {
      question: "Are these patterns case-sensitive?",
      answer: "By default yes, but you can add the 'i' flag (e.g., /pattern/i) to make them case-insensitive in most programming languages."
    }
  ];

  const howItWorks = [
    { step: 1, title: "Browse", description: "Browse patterns by category or search" },
    { step: 2, title: "Copy", description: "Click a pattern to copy it to clipboard" },
    { step: 3, title: "Use", description: "Use the pattern in your code or regex tester" },
    { step: 4, title: "Reference", description: "Reference examples to understand usage" }
  ];

  return (
    <ToolLayout
      title="Regex Cheatsheet"
      description="Quick reference guide for regular expression patterns and syntax"
      category="developer"
      categoryPath="/category/developer"
      keywords={["regex cheatsheet", "regular expressions", "regex patterns", "regex reference", "regex examples"]}
      faqs={faqItems}
      howItWorks={howItWorks}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search patterns..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          {filteredPatterns.map((pattern, index) => (
            <div
              key={index}
              onClick={() => copyPattern(pattern.pattern)}
              className="p-4 rounded-lg bg-card border border-border/50 hover:border-primary/50 cursor-pointer transition-colors group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{pattern.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">
                      {pattern.category}
                    </span>
                  </div>
                  <code className="text-primary font-mono text-sm bg-primary/10 px-2 py-0.5 rounded">
                    {pattern.pattern}
                  </code>
                  <p className="text-sm text-muted-foreground mt-2">{pattern.description}</p>
                  <p className="text-xs text-muted-foreground mt-1 italic">
                    Example: {pattern.example}
                  </p>
                </div>
                <Copy className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>

        {filteredPatterns.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No patterns found matching your search</p>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default RegexCheatsheet;
