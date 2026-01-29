import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy, Search } from "lucide-react";

const HTML_ENTITIES = [
  { char: "&", name: "&amp;", code: "&#38;", description: "Ampersand" },
  { char: "<", name: "&lt;", code: "&#60;", description: "Less than" },
  { char: ">", name: "&gt;", code: "&#62;", description: "Greater than" },
  { char: '"', name: "&quot;", code: "&#34;", description: "Double quote" },
  { char: "'", name: "&apos;", code: "&#39;", description: "Single quote" },
  { char: " ", name: "&nbsp;", code: "&#160;", description: "Non-breaking space" },
  { char: "©", name: "&copy;", code: "&#169;", description: "Copyright" },
  { char: "®", name: "&reg;", code: "&#174;", description: "Registered" },
  { char: "™", name: "&trade;", code: "&#8482;", description: "Trademark" },
  { char: "€", name: "&euro;", code: "&#8364;", description: "Euro sign" },
  { char: "£", name: "&pound;", code: "&#163;", description: "Pound sign" },
  { char: "¥", name: "&yen;", code: "&#165;", description: "Yen sign" },
  { char: "¢", name: "&cent;", code: "&#162;", description: "Cent sign" },
  { char: "§", name: "&sect;", code: "&#167;", description: "Section" },
  { char: "¶", name: "&para;", code: "&#182;", description: "Paragraph" },
  { char: "•", name: "&bull;", code: "&#8226;", description: "Bullet" },
  { char: "…", name: "&hellip;", code: "&#8230;", description: "Horizontal ellipsis" },
  { char: "–", name: "&ndash;", code: "&#8211;", description: "En dash" },
  { char: "—", name: "&mdash;", code: "&#8212;", description: "Em dash" },
  { char: "←", name: "&larr;", code: "&#8592;", description: "Left arrow" },
  { char: "→", name: "&rarr;", code: "&#8594;", description: "Right arrow" },
  { char: "↑", name: "&uarr;", code: "&#8593;", description: "Up arrow" },
  { char: "↓", name: "&darr;", code: "&#8595;", description: "Down arrow" },
  { char: "↔", name: "&harr;", code: "&#8596;", description: "Left-right arrow" },
  { char: "×", name: "&times;", code: "&#215;", description: "Multiplication" },
  { char: "÷", name: "&divide;", code: "&#247;", description: "Division" },
  { char: "±", name: "&plusmn;", code: "&#177;", description: "Plus-minus" },
  { char: "≠", name: "&ne;", code: "&#8800;", description: "Not equal" },
  { char: "≤", name: "&le;", code: "&#8804;", description: "Less than or equal" },
  { char: "≥", name: "&ge;", code: "&#8805;", description: "Greater than or equal" },
  { char: "∞", name: "&infin;", code: "&#8734;", description: "Infinity" },
  { char: "°", name: "&deg;", code: "&#176;", description: "Degree" },
  { char: "²", name: "&sup2;", code: "&#178;", description: "Superscript 2" },
  { char: "³", name: "&sup3;", code: "&#179;", description: "Superscript 3" },
  { char: "½", name: "&frac12;", code: "&#189;", description: "Fraction 1/2" },
  { char: "¼", name: "&frac14;", code: "&#188;", description: "Fraction 1/4" },
  { char: "¾", name: "&frac34;", code: "&#190;", description: "Fraction 3/4" },
  { char: "α", name: "&alpha;", code: "&#945;", description: "Alpha" },
  { char: "β", name: "&beta;", code: "&#946;", description: "Beta" },
  { char: "γ", name: "&gamma;", code: "&#947;", description: "Gamma" },
  { char: "δ", name: "&delta;", code: "&#948;", description: "Delta" },
  { char: "π", name: "&pi;", code: "&#960;", description: "Pi" },
  { char: "Σ", name: "&Sigma;", code: "&#931;", description: "Sigma (uppercase)" },
  { char: "Ω", name: "&Omega;", code: "&#937;", description: "Omega" },
  { char: "♠", name: "&spades;", code: "&#9824;", description: "Spade suit" },
  { char: "♥", name: "&hearts;", code: "&#9829;", description: "Heart suit" },
  { char: "♦", name: "&diams;", code: "&#9830;", description: "Diamond suit" },
  { char: "♣", name: "&clubs;", code: "&#9827;", description: "Club suit" },
  { char: "✓", name: "&#10003;", code: "&#10003;", description: "Check mark" },
  { char: "✗", name: "&#10007;", code: "&#10007;", description: "Cross mark" },
];

const HtmlEntityRef = () => {
  const [search, setSearch] = useState("");

  const filteredEntities = useMemo(() => {
    if (!search.trim()) return HTML_ENTITIES;
    const query = search.toLowerCase();
    return HTML_ENTITIES.filter(
      (e) =>
        e.char.includes(search) ||
        e.name.toLowerCase().includes(query) ||
        e.code.toLowerCase().includes(query) ||
        e.description.toLowerCase().includes(query)
    );
  }, [search]);

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success(`Copied: ${value}`);
  };

  const faqs = [
    { question: "What are HTML entities?", answer: "HTML entities are special codes used to display reserved characters (like < and >) and special symbols in HTML. They start with & and end with ;" },
    { question: "When should I use HTML entities?", answer: "Use entities when displaying characters that have special meaning in HTML (like < > &), or when showing symbols not available on your keyboard." },
    { question: "What's the difference between named and numeric entities?", answer: "Named entities use words (like &amp;) while numeric entities use numbers (like &#38;). Both display the same character." },
    { question: "Do I need to use &nbsp; for spaces?", answer: "Only for non-breaking spaces. Regular spaces work in HTML, but multiple spaces collapse into one. Use &nbsp; to preserve multiple spaces or prevent line breaks." },
  ];

  const howItWorks = [
    { step: 1, title: "Browse or Search", description: "Search for entities by name, character, or description." },
    { step: 2, title: "Find Your Entity", description: "See the character, named entity, and numeric code." },
    { step: 3, title: "Copy & Use", description: "Click to copy the entity code for use in your HTML." },
  ];

  return (
    <>
      <Helmet>
        <title>HTML Entity Reference - Complete Entity List | Toolnix</title>
        <meta name="description" content="Complete HTML entity reference. Find and copy HTML entities, character codes, and symbols for web development." />
      </Helmet>
      <ToolLayout
        title="HTML Entity Reference"
        description="Searchable reference for HTML entities and character codes"
        category="Developer Tools"
        categoryPath="/category/developer"
        keywords={["html entities", "character codes", "html symbols", "special characters", "entity reference"]}
        faqs={faqs}
        howItWorks={howItWorks}
      >
        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search entities (e.g., 'arrow', 'copyright', '©')"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="text-sm text-muted-foreground">
            Showing {filteredEntities.length} of {HTML_ENTITIES.length} entities
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <div className="grid grid-cols-12 gap-2 p-3 bg-secondary/50 font-medium text-sm border-b border-border">
              <div className="col-span-1 text-center">Char</div>
              <div className="col-span-3">Entity</div>
              <div className="col-span-3">Code</div>
              <div className="col-span-4">Description</div>
              <div className="col-span-1"></div>
            </div>
            <div className="max-h-[500px] overflow-y-auto">
              {filteredEntities.map((entity, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 gap-2 p-3 items-center border-b border-border/50 hover:bg-secondary/30 transition-colors"
                >
                  <div className="col-span-1 text-center text-xl">{entity.char}</div>
                  <div className="col-span-3 font-mono text-sm text-primary">{entity.name}</div>
                  <div className="col-span-3 font-mono text-sm text-muted-foreground">{entity.code}</div>
                  <div className="col-span-4 text-sm text-muted-foreground">{entity.description}</div>
                  <div className="col-span-1 flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleCopy(entity.name)}
                      title="Copy entity"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {filteredEntities.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No entities found matching "{search}"
            </div>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default HtmlEntityRef;
