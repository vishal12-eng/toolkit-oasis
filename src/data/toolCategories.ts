import { 
  Type, Image, Search, Code, Calculator, Share2, RefreshCw, Sparkles,
  FileText, Palette, Lock, Clock, Globe, Hash, Link, Zap, Wand2
} from "lucide-react";

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  keywords: string[];
  path: string;
  isPremium?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  toolCount: number;
}

export const categories: Category[] = [
  {
    id: "text",
    name: "Text Tools",
    description: "Word counters, case converters, text manipulation",
    icon: Type,
    color: "from-cyan-500 to-blue-500",
    toolCount: 25
  },
  {
    id: "image",
    name: "Image Tools",
    description: "Image editing, color pickers, converters",
    icon: Image,
    color: "from-pink-500 to-rose-500",
    toolCount: 20
  },
  {
    id: "pdf",
    name: "PDF Tools",
    description: "PDF conversion, merging, compression",
    icon: FileText,
    color: "from-red-500 to-orange-500",
    toolCount: 9
  },
  {
    id: "ai",
    name: "AI Tools",
    description: "AI-powered image and text processing",
    icon: Wand2,
    color: "from-purple-500 to-pink-500",
    toolCount: 17
  },
  {
    id: "seo",
    name: "SEO Tools",
    description: "Meta generators, keyword analysis, site audits",
    icon: Search,
    color: "from-green-500 to-emerald-500",
    toolCount: 25
  },
  {
    id: "developer",
    name: "Developer Tools",
    description: "JSON formatters, encoders, code utilities",
    icon: Code,
    color: "from-violet-500 to-purple-500",
    toolCount: 30
  },
  {
    id: "math",
    name: "Math & Calculators",
    description: "Calculators, converters, math utilities",
    icon: Calculator,
    color: "from-orange-500 to-amber-500",
    toolCount: 25
  },
  {
    id: "social",
    name: "Social Media Tools",
    description: "Hashtag generators, post formatters",
    icon: Share2,
    color: "from-blue-500 to-indigo-500",
    toolCount: 20
  },
  {
    id: "converters",
    name: "Unit Converters",
    description: "Temperature, length, weight, time converters",
    icon: RefreshCw,
    color: "from-teal-500 to-cyan-500",
    toolCount: 30
  },
  {
    id: "generators",
    name: "Generators",
    description: "Password, QR code, UUID generators",
    icon: Sparkles,
    color: "from-fuchsia-500 to-pink-500",
    toolCount: 25
  }
];

export const tools: Tool[] = [
  // Text Tools
  { id: "word-counter", name: "Word Counter", description: "Count words, characters, sentences and paragraphs", category: "text", keywords: ["word", "count", "character", "text"], path: "/tools/word-counter" },
  { id: "character-counter", name: "Character Counter", description: "Count characters with and without spaces", category: "text", keywords: ["character", "count", "letters"], path: "/tools/character-counter" },
  { id: "case-converter", name: "Case Converter", description: "Convert text to uppercase, lowercase, title case", category: "text", keywords: ["case", "uppercase", "lowercase", "convert"], path: "/tools/case-converter" },
  { id: "text-reverser", name: "Text Reverser", description: "Reverse text characters or words", category: "text", keywords: ["reverse", "text", "backwards"], path: "/tools/text-reverser" },
  { id: "lorem-ipsum", name: "Lorem Ipsum Generator", description: "Generate placeholder text for designs", category: "text", keywords: ["lorem", "ipsum", "placeholder", "dummy"], path: "/tools/lorem-ipsum" },
  { id: "text-to-slug", name: "Text to Slug", description: "Convert text to URL-friendly slugs", category: "text", keywords: ["slug", "url", "seo", "convert"], path: "/tools/text-to-slug" },
  { id: "remove-duplicates", name: "Remove Duplicate Lines", description: "Remove duplicate lines from text", category: "text", keywords: ["duplicate", "remove", "lines", "unique"], path: "/tools/remove-duplicates" },
  { id: "sort-lines", name: "Sort Lines", description: "Sort lines alphabetically or numerically", category: "text", keywords: ["sort", "lines", "alphabetical", "order"], path: "/tools/sort-lines" },
  { id: "text-diff", name: "Text Diff Checker", description: "Compare two texts and find differences", category: "text", keywords: ["diff", "compare", "difference", "text"], path: "/tools/text-diff" },
  { id: "strip-html", name: "Strip HTML Tags", description: "Remove HTML tags from text", category: "text", keywords: ["html", "strip", "remove", "tags"], path: "/tools/strip-html" },
  { id: "add-line-numbers", name: "Add Line Numbers", description: "Add line numbers to text", category: "text", keywords: ["line", "numbers", "add", "text"], path: "/tools/add-line-numbers" },
  { id: "text-to-binary", name: "Text to Binary", description: "Convert text to binary code", category: "text", keywords: ["binary", "convert", "text", "code"], path: "/tools/text-to-binary" },
  { id: "binary-to-text", name: "Binary to Text", description: "Convert binary code to text", category: "text", keywords: ["binary", "text", "decode", "convert"], path: "/tools/binary-to-text" },
  { id: "text-to-hex", name: "Text to Hex", description: "Convert text to hexadecimal", category: "text", keywords: ["hex", "hexadecimal", "convert", "text"], path: "/tools/text-to-hex" },
  { id: "hex-to-text", name: "Hex to Text", description: "Convert hexadecimal to text", category: "text", keywords: ["hex", "text", "decode", "convert"], path: "/tools/hex-to-text" },
  { id: "morse-encoder", name: "Morse Code Encoder", description: "Encode text to Morse code", category: "text", keywords: ["morse", "code", "encode", "dots"], path: "/tools/morse-encoder" },
  { id: "morse-decoder", name: "Morse Code Decoder", description: "Decode Morse code to text", category: "text", keywords: ["morse", "decode", "text", "dots"], path: "/tools/morse-decoder" },
  { id: "pig-latin", name: "Pig Latin Converter", description: "Convert text to Pig Latin", category: "text", keywords: ["pig", "latin", "fun", "convert"], path: "/tools/pig-latin" },
  { id: "fancy-text", name: "Fancy Text Generator", description: "Generate fancy unicode text styles", category: "text", keywords: ["fancy", "unicode", "text", "fonts"], path: "/tools/fancy-text" },
  { id: "invisible-text", name: "Invisible Text Generator", description: "Generate invisible unicode characters", category: "text", keywords: ["invisible", "hidden", "text", "empty"], path: "/tools/invisible-text" },
  { id: "text-repeat", name: "Text Repeater", description: "Repeat text multiple times", category: "text", keywords: ["repeat", "text", "multiply", "copy"], path: "/tools/text-repeat" },
  { id: "word-frequency", name: "Word Frequency Counter", description: "Count word frequency in text", category: "text", keywords: ["word", "frequency", "count", "analysis"], path: "/tools/word-frequency" },
  { id: "extract-emails", name: "Email Extractor", description: "Extract email addresses from text", category: "text", keywords: ["email", "extract", "find", "text"], path: "/tools/extract-emails" },
  { id: "extract-urls", name: "URL Extractor", description: "Extract URLs from text", category: "text", keywords: ["url", "link", "extract", "find"], path: "/tools/extract-urls" },
  { id: "text-stats", name: "Text Statistics", description: "Get detailed statistics about text", category: "text", keywords: ["statistics", "text", "analysis", "info"], path: "/tools/text-stats" },

  // Image Tools
  { id: "color-picker", name: "Color Picker", description: "Pick and convert colors between formats", category: "image", keywords: ["color", "picker", "hex", "rgb"], path: "/tools/color-picker" },
  { id: "image-to-base64", name: "Image to Base64", description: "Convert images to Base64 encoding", category: "image", keywords: ["image", "base64", "encode", "convert"], path: "/tools/image-to-base64" },
  { id: "gradient-generator", name: "CSS Gradient Generator", description: "Create beautiful CSS gradients", category: "image", keywords: ["gradient", "css", "colors", "background"], path: "/tools/gradient-generator" },
  { id: "color-palette", name: "Color Palette Generator", description: "Generate color palettes from a base color", category: "image", keywords: ["palette", "colors", "scheme", "design"], path: "/tools/color-palette" },
  { id: "color-contrast", name: "Color Contrast Checker", description: "Check color contrast for accessibility", category: "image", keywords: ["contrast", "accessibility", "wcag", "color"], path: "/tools/color-contrast" },
  { id: "hex-to-rgb", name: "HEX to RGB Converter", description: "Convert HEX colors to RGB", category: "image", keywords: ["hex", "rgb", "color", "convert"], path: "/tools/hex-to-rgb" },
  { id: "rgb-to-hex", name: "RGB to HEX Converter", description: "Convert RGB colors to HEX", category: "image", keywords: ["rgb", "hex", "color", "convert"], path: "/tools/rgb-to-hex" },
  { id: "hsl-converter", name: "HSL Converter", description: "Convert between HSL and other formats", category: "image", keywords: ["hsl", "color", "convert", "hue"], path: "/tools/hsl-converter" },
  { id: "placeholder-image", name: "Placeholder Image Generator", description: "Generate placeholder images", category: "image", keywords: ["placeholder", "image", "dummy", "generate"], path: "/tools/placeholder-image" },
  { id: "svg-to-css", name: "SVG to CSS Background", description: "Convert SVG to CSS background", category: "image", keywords: ["svg", "css", "background", "convert"], path: "/tools/svg-to-css" },
  { id: "blur-generator", name: "Blur Hash Generator", description: "Generate blur hash for images", category: "image", keywords: ["blur", "hash", "image", "placeholder"], path: "/tools/blur-generator" },
  { id: "color-shades", name: "Color Shades Generator", description: "Generate shades of a color", category: "image", keywords: ["shades", "tints", "color", "generate"], path: "/tools/color-shades" },
  { id: "favicon-generator", name: "Favicon Generator", description: "Generate favicons for websites", category: "image", keywords: ["favicon", "icon", "website", "generate"], path: "/tools/favicon-generator" },
  { id: "image-compressor", name: "Image Compressor", description: "Compress images for web", category: "image", keywords: ["compress", "image", "optimize", "size"], path: "/tools/image-compressor" },
  { id: "image-resizer", name: "Image Resizer", description: "Resize images to specific dimensions", category: "image", keywords: ["resize", "image", "dimensions", "scale"], path: "/tools/image-resizer" },
  { id: "image-cropper", name: "Image Cropper", description: "Crop images to specific areas", category: "image", keywords: ["crop", "image", "cut", "trim"], path: "/tools/image-cropper" },
  { id: "image-flipper", name: "Image Flipper", description: "Flip images horizontally or vertically", category: "image", keywords: ["flip", "image", "mirror", "rotate"], path: "/tools/image-flipper" },
  { id: "image-rotator", name: "Image Rotator", description: "Rotate images by degrees", category: "image", keywords: ["rotate", "image", "angle", "turn"], path: "/tools/image-rotator" },
  { id: "png-to-jpg", name: "PNG to JPG Converter", description: "Convert PNG images to JPG", category: "image", keywords: ["png", "jpg", "convert", "image"], path: "/tools/png-to-jpg" },
  { id: "jpg-to-png", name: "JPG to PNG Converter", description: "Convert JPG images to PNG", category: "image", keywords: ["jpg", "png", "convert", "image"], path: "/tools/jpg-to-png" },
  { id: "watermark-remover", name: "Watermark Remover", description: "Remove watermarks from images using content-aware fill", category: "image", keywords: ["watermark", "remove", "erase", "image", "editor"], path: "/tools/watermark-remover" },
  { id: "background-remover", name: "Background Remover", description: "Remove backgrounds from images automatically", category: "image", keywords: ["background", "remove", "transparent", "cutout", "image"], path: "/tools/background-remover" },
  { id: "image-colorizer", name: "Image Colorizer", description: "Add color to black and white photos", category: "image", keywords: ["colorize", "black white", "color", "photo", "vintage"], path: "/tools/image-colorizer" },

  // New AI Tools
  { id: "ai-blog-writer", name: "AI Blog Writer", description: "Generate SEO-optimized blog articles", category: "ai", keywords: ["ai", "blog", "writer", "article"], path: "/tools/ai-blog-writer", isPremium: true },
  { id: "ai-caption-generator", name: "AI Caption Generator", description: "Generate social media captions", category: "ai", keywords: ["ai", "caption", "instagram", "tiktok"], path: "/tools/ai-caption-generator", isPremium: true },
  { id: "ai-headline-generator", name: "AI Headline Generator", description: "Create click-worthy headlines", category: "ai", keywords: ["ai", "headline", "title", "blog"], path: "/tools/ai-headline-generator", isPremium: true },
  { id: "ai-slogan-generator", name: "AI Slogan Generator", description: "Generate brand slogans", category: "ai", keywords: ["ai", "slogan", "tagline", "brand"], path: "/tools/ai-slogan-generator", isPremium: true },
  { id: "ai-meta-description", name: "AI Meta Description", description: "Generate SEO meta descriptions", category: "ai", keywords: ["ai", "meta", "seo", "description"], path: "/tools/ai-meta-description", isPremium: true },
  { id: "ai-tweet-writer", name: "AI Tweet Writer", description: "Generate viral tweets", category: "ai", keywords: ["ai", "tweet", "twitter", "x"], path: "/tools/ai-tweet-writer", isPremium: true },
  { id: "ai-ad-copy", name: "AI Ad Copy Generator", description: "Create high-converting ads", category: "ai", keywords: ["ai", "ad", "copy", "marketing"], path: "/tools/ai-ad-copy", isPremium: true },
  { id: "ai-business-name", name: "AI Business Name Generator", description: "Generate business names", category: "ai", keywords: ["ai", "business", "name", "startup"], path: "/tools/ai-business-name", isPremium: true },
  { id: "ai-review-writer", name: "AI Review Writer", description: "Generate product reviews", category: "ai", keywords: ["ai", "review", "product", "amazon"], path: "/tools/ai-review-writer", isPremium: true },
  { id: "ai-video-script", name: "AI Video Script Generator", description: "Create video scripts", category: "ai", keywords: ["ai", "video", "script", "youtube"], path: "/tools/ai-video-script", isPremium: true },
  { id: "ai-linkedin-post", name: "AI LinkedIn Post Generator", description: "Generate LinkedIn posts", category: "ai", keywords: ["ai", "linkedin", "post", "professional"], path: "/tools/ai-linkedin-post", isPremium: true },
  { id: "ai-question-answer", name: "AI Question & Answer", description: "Get instant AI answers", category: "ai", keywords: ["ai", "question", "answer", "help"], path: "/tools/ai-question-answer", isPremium: true },
  { id: "ai-domain-generator", name: "AI Domain Generator", description: "Generate domain names", category: "ai", keywords: ["ai", "domain", "website", "name"], path: "/tools/ai-domain-generator", isPremium: true },
  { id: "ai-outline-generator", name: "AI Outline Generator", description: "Create content outlines", category: "ai", keywords: ["ai", "outline", "structure", "content"], path: "/tools/ai-outline-generator", isPremium: true },
  { id: "ai-book-summary", name: "AI Book Summary", description: "Get book summaries", category: "ai", keywords: ["ai", "book", "summary", "reading"], path: "/tools/ai-book-summary", isPremium: true },
  { id: "ai-plagiarism-checker", name: "AI Plagiarism Checker", description: "Check content originality", category: "ai", keywords: ["ai", "plagiarism", "check", "original"], path: "/tools/ai-plagiarism-checker", isPremium: true },

  { id: "meta-tag-generator", name: "Meta Tag Generator", description: "Generate SEO-friendly meta tags", category: "seo", keywords: ["meta", "tags", "seo", "html"], path: "/tools/meta-tag-generator" },
  { id: "keyword-density", name: "Keyword Density Checker", description: "Check keyword density in content", category: "seo", keywords: ["keyword", "density", "seo", "analysis"], path: "/tools/keyword-density" },
  { id: "robots-txt-generator", name: "Robots.txt Generator", description: "Generate robots.txt files", category: "seo", keywords: ["robots", "txt", "seo", "crawl"], path: "/tools/robots-txt-generator" },
  { id: "sitemap-generator", name: "Sitemap Generator", description: "Generate XML sitemaps", category: "seo", keywords: ["sitemap", "xml", "seo", "index"], path: "/tools/sitemap-generator" },
  { id: "open-graph-generator", name: "Open Graph Generator", description: "Generate Open Graph meta tags", category: "seo", keywords: ["open", "graph", "social", "meta"], path: "/tools/open-graph-generator" },
  { id: "twitter-card-generator", name: "Twitter Card Generator", description: "Generate Twitter Card meta tags", category: "seo", keywords: ["twitter", "card", "social", "meta"], path: "/tools/twitter-card-generator" },
  { id: "schema-generator", name: "Schema Markup Generator", description: "Generate JSON-LD schema markup", category: "seo", keywords: ["schema", "json-ld", "structured", "data"], path: "/tools/schema-generator" },
  { id: "page-title-checker", name: "Page Title Checker", description: "Check page title length and format", category: "seo", keywords: ["title", "length", "seo", "check"], path: "/tools/page-title-checker" },
  { id: "meta-description-checker", name: "Meta Description Checker", description: "Check meta description length", category: "seo", keywords: ["meta", "description", "length", "seo"], path: "/tools/meta-description-checker" },
  { id: "canonical-tag-generator", name: "Canonical Tag Generator", description: "Generate canonical link tags", category: "seo", keywords: ["canonical", "tag", "seo", "duplicate"], path: "/tools/canonical-tag-generator" },
  { id: "hreflang-generator", name: "Hreflang Generator", description: "Generate hreflang tags for international SEO", category: "seo", keywords: ["hreflang", "international", "seo", "language"], path: "/tools/hreflang-generator" },
  { id: "htaccess-redirect", name: "HTAccess Redirect Generator", description: "Generate .htaccess redirect rules", category: "seo", keywords: ["htaccess", "redirect", "301", "seo"], path: "/tools/htaccess-redirect" },
  { id: "anchor-text-analyzer", name: "Anchor Text Analyzer", description: "Analyze anchor text distribution", category: "seo", keywords: ["anchor", "text", "links", "seo"], path: "/tools/anchor-text-analyzer" },
  { id: "serp-preview", name: "SERP Preview Tool", description: "Preview how pages appear in search results", category: "seo", keywords: ["serp", "preview", "google", "search"], path: "/tools/serp-preview" },
  { id: "heading-checker", name: "Heading Structure Checker", description: "Check heading hierarchy (H1-H6)", category: "seo", keywords: ["heading", "h1", "structure", "seo"], path: "/tools/heading-checker" },
  { id: "readability-checker", name: "Readability Checker", description: "Check content readability score", category: "seo", keywords: ["readability", "flesch", "score", "content"], path: "/tools/readability-checker" },
  { id: "keyword-extractor", name: "Keyword Extractor", description: "Extract keywords from content", category: "seo", keywords: ["keyword", "extract", "content", "seo"], path: "/tools/keyword-extractor" },
  { id: "alt-tag-checker", name: "Alt Tag Checker", description: "Check image alt tags", category: "seo", keywords: ["alt", "image", "tag", "accessibility"], path: "/tools/alt-tag-checker" },
  { id: "backlink-checker", name: "Backlink Generator Preview", description: "Preview potential backlink HTML", category: "seo", keywords: ["backlink", "link", "html", "seo"], path: "/tools/backlink-checker" },
  { id: "domain-age-calculator", name: "Domain Age Calculator", description: "Calculate domain registration age", category: "seo", keywords: ["domain", "age", "whois", "calculator"], path: "/tools/domain-age-calculator" },
  { id: "google-index-checker", name: "Google Index Checker Link", description: "Quick link to check Google indexing", category: "seo", keywords: ["google", "index", "search", "check"], path: "/tools/google-index-checker" },
  { id: "mobile-friendly-test", name: "Mobile-Friendly Test Link", description: "Link to Google Mobile-Friendly Test", category: "seo", keywords: ["mobile", "friendly", "responsive", "test"], path: "/tools/mobile-friendly-test" },
  { id: "page-speed-link", name: "PageSpeed Insights Link", description: "Link to Google PageSpeed Insights", category: "seo", keywords: ["pagespeed", "performance", "speed", "test"], path: "/tools/page-speed-link" },
  { id: "xml-validator", name: "XML Sitemap Validator", description: "Validate XML sitemap structure", category: "seo", keywords: ["xml", "sitemap", "validate", "seo"], path: "/tools/xml-validator" },
  { id: "seo-content-analyzer", name: "SEO Content Analyzer", description: "Analyze content for SEO optimization", category: "seo", keywords: ["seo", "content", "analysis", "optimize"], path: "/tools/seo-content-analyzer" },

  // Developer Tools
  { id: "json-formatter", name: "JSON Formatter", description: "Format and validate JSON data", category: "developer", keywords: ["json", "format", "validate", "pretty"], path: "/tools/json-formatter" },
  { id: "base64-encode", name: "Base64 Encoder", description: "Encode text to Base64", category: "developer", keywords: ["base64", "encode", "text", "convert"], path: "/tools/base64-encode" },
  { id: "base64-decode", name: "Base64 Decoder", description: "Decode Base64 to text", category: "developer", keywords: ["base64", "decode", "text", "convert"], path: "/tools/base64-decode" },
  { id: "url-encode", name: "URL Encoder", description: "Encode URLs for web use", category: "developer", keywords: ["url", "encode", "percent", "web"], path: "/tools/url-encode" },
  { id: "url-decode", name: "URL Decoder", description: "Decode URL-encoded strings", category: "developer", keywords: ["url", "decode", "percent", "web"], path: "/tools/url-decode" },
  { id: "html-encode", name: "HTML Entity Encoder", description: "Encode special characters to HTML entities", category: "developer", keywords: ["html", "entity", "encode", "escape"], path: "/tools/html-encode" },
  { id: "html-decode", name: "HTML Entity Decoder", description: "Decode HTML entities to characters", category: "developer", keywords: ["html", "entity", "decode", "unescape"], path: "/tools/html-decode" },
  { id: "css-minifier", name: "CSS Minifier", description: "Minify CSS code", category: "developer", keywords: ["css", "minify", "compress", "optimize"], path: "/tools/css-minifier" },
  { id: "css-beautifier", name: "CSS Beautifier", description: "Format and beautify CSS code", category: "developer", keywords: ["css", "beautify", "format", "pretty"], path: "/tools/css-beautifier" },
  { id: "js-minifier", name: "JavaScript Minifier", description: "Minify JavaScript code", category: "developer", keywords: ["javascript", "minify", "compress", "optimize"], path: "/tools/js-minifier" },
  { id: "js-beautifier", name: "JavaScript Beautifier", description: "Format and beautify JavaScript code", category: "developer", keywords: ["javascript", "beautify", "format", "pretty"], path: "/tools/js-beautifier" },
  { id: "html-minifier", name: "HTML Minifier", description: "Minify HTML code", category: "developer", keywords: ["html", "minify", "compress", "optimize"], path: "/tools/html-minifier" },
  { id: "html-beautifier", name: "HTML Beautifier", description: "Format and beautify HTML code", category: "developer", keywords: ["html", "beautify", "format", "pretty"], path: "/tools/html-beautifier" },
  { id: "sql-formatter", name: "SQL Formatter", description: "Format SQL queries", category: "developer", keywords: ["sql", "format", "query", "database"], path: "/tools/sql-formatter" },
  { id: "xml-formatter", name: "XML Formatter", description: "Format and validate XML", category: "developer", keywords: ["xml", "format", "validate", "pretty"], path: "/tools/xml-formatter" },
  { id: "json-to-xml", name: "JSON to XML Converter", description: "Convert JSON to XML format", category: "developer", keywords: ["json", "xml", "convert", "data"], path: "/tools/json-to-xml" },
  { id: "xml-to-json", name: "XML to JSON Converter", description: "Convert XML to JSON format", category: "developer", keywords: ["xml", "json", "convert", "data"], path: "/tools/xml-to-json" },
  { id: "json-to-csv", name: "JSON to CSV Converter", description: "Convert JSON to CSV format", category: "developer", keywords: ["json", "csv", "convert", "data"], path: "/tools/json-to-csv" },
  { id: "csv-to-json", name: "CSV to JSON Converter", description: "Convert CSV to JSON format", category: "developer", keywords: ["csv", "json", "convert", "data"], path: "/tools/csv-to-json" },
  { id: "yaml-to-json", name: "YAML to JSON Converter", description: "Convert YAML to JSON format", category: "developer", keywords: ["yaml", "json", "convert", "config"], path: "/tools/yaml-to-json" },
  { id: "json-to-yaml", name: "JSON to YAML Converter", description: "Convert JSON to YAML format", category: "developer", keywords: ["json", "yaml", "convert", "config"], path: "/tools/json-to-yaml" },
  { id: "markdown-to-html", name: "Markdown to HTML", description: "Convert Markdown to HTML", category: "developer", keywords: ["markdown", "html", "convert", "docs"], path: "/tools/markdown-to-html" },
  { id: "html-to-markdown", name: "HTML to Markdown", description: "Convert HTML to Markdown", category: "developer", keywords: ["html", "markdown", "convert", "docs"], path: "/tools/html-to-markdown" },
  { id: "regex-tester", name: "Regex Tester", description: "Test and debug regular expressions", category: "developer", keywords: ["regex", "regular", "expression", "test"], path: "/tools/regex-tester" },
  { id: "cron-parser", name: "Cron Expression Parser", description: "Parse and explain cron expressions", category: "developer", keywords: ["cron", "schedule", "parse", "time"], path: "/tools/cron-parser" },
  { id: "hash-generator", name: "Hash Generator", description: "Generate MD5, SHA hashes", category: "developer", keywords: ["hash", "md5", "sha", "generate"], path: "/tools/hash-generator" },
  { id: "jwt-decoder", name: "JWT Decoder", description: "Decode JWT tokens", category: "developer", keywords: ["jwt", "token", "decode", "auth"], path: "/tools/jwt-decoder" },
  { id: "unix-timestamp", name: "Unix Timestamp Converter", description: "Convert Unix timestamps", category: "developer", keywords: ["unix", "timestamp", "date", "convert"], path: "/tools/unix-timestamp" },
  { id: "ip-lookup", name: "IP Address Lookup", description: "Get information about IP addresses", category: "developer", keywords: ["ip", "address", "lookup", "geolocation"], path: "/tools/ip-lookup" },
  { id: "http-status-codes", name: "HTTP Status Codes", description: "Reference for HTTP status codes", category: "developer", keywords: ["http", "status", "codes", "reference"], path: "/tools/http-status-codes" },

  // Math & Calculators
  { id: "percentage-calculator", name: "Percentage Calculator", description: "Calculate percentages easily", category: "math", keywords: ["percentage", "percent", "calculate", "math"], path: "/tools/percentage-calculator" },
  { id: "scientific-calculator", name: "Scientific Calculator", description: "Advanced scientific calculator", category: "math", keywords: ["calculator", "scientific", "math", "compute"], path: "/tools/scientific-calculator" },
  { id: "age-calculator", name: "Age Calculator", description: "Calculate age from birth date", category: "math", keywords: ["age", "birthday", "calculate", "date"], path: "/tools/age-calculator" },
  { id: "bmi-calculator", name: "BMI Calculator", description: "Calculate Body Mass Index", category: "math", keywords: ["bmi", "body", "mass", "health"], path: "/tools/bmi-calculator" },
  { id: "loan-calculator", name: "Loan Calculator", description: "Calculate loan payments and interest", category: "math", keywords: ["loan", "interest", "payment", "finance"], path: "/tools/loan-calculator" },
  { id: "tip-calculator", name: "Tip Calculator", description: "Calculate tips and split bills", category: "math", keywords: ["tip", "bill", "split", "restaurant"], path: "/tools/tip-calculator" },
  { id: "discount-calculator", name: "Discount Calculator", description: "Calculate discounts and sale prices", category: "math", keywords: ["discount", "sale", "price", "savings"], path: "/tools/discount-calculator" },
  { id: "gpa-calculator", name: "GPA Calculator", description: "Calculate Grade Point Average", category: "math", keywords: ["gpa", "grade", "school", "calculate"], path: "/tools/gpa-calculator" },
  { id: "compound-interest", name: "Compound Interest Calculator", description: "Calculate compound interest", category: "math", keywords: ["compound", "interest", "investment", "finance"], path: "/tools/compound-interest" },
  { id: "fraction-calculator", name: "Fraction Calculator", description: "Add, subtract, multiply fractions", category: "math", keywords: ["fraction", "math", "calculate", "divide"], path: "/tools/fraction-calculator" },
  { id: "ratio-calculator", name: "Ratio Calculator", description: "Calculate and simplify ratios", category: "math", keywords: ["ratio", "proportion", "calculate", "math"], path: "/tools/ratio-calculator" },
  { id: "number-base-converter", name: "Number Base Converter", description: "Convert between number bases", category: "math", keywords: ["base", "binary", "hex", "convert"], path: "/tools/number-base-converter" },
  { id: "roman-numeral", name: "Roman Numeral Converter", description: "Convert to/from Roman numerals", category: "math", keywords: ["roman", "numeral", "convert", "number"], path: "/tools/roman-numeral" },
  { id: "factorial-calculator", name: "Factorial Calculator", description: "Calculate factorial of numbers", category: "math", keywords: ["factorial", "math", "calculate", "number"], path: "/tools/factorial-calculator" },
  { id: "prime-checker", name: "Prime Number Checker", description: "Check if a number is prime", category: "math", keywords: ["prime", "number", "check", "math"], path: "/tools/prime-checker" },
  { id: "lcm-calculator", name: "LCM Calculator", description: "Calculate Least Common Multiple", category: "math", keywords: ["lcm", "multiple", "calculate", "math"], path: "/tools/lcm-calculator" },
  { id: "gcd-calculator", name: "GCD Calculator", description: "Calculate Greatest Common Divisor", category: "math", keywords: ["gcd", "divisor", "calculate", "math"], path: "/tools/gcd-calculator" },
  { id: "average-calculator", name: "Average Calculator", description: "Calculate mean, median, mode", category: "math", keywords: ["average", "mean", "median", "mode"], path: "/tools/average-calculator" },
  { id: "random-number", name: "Random Number Generator", description: "Generate random numbers", category: "math", keywords: ["random", "number", "generate", "math"], path: "/tools/random-number" },
  { id: "square-root", name: "Square Root Calculator", description: "Calculate square roots", category: "math", keywords: ["square", "root", "calculate", "math"], path: "/tools/square-root" },
  { id: "power-calculator", name: "Power Calculator", description: "Calculate powers and exponents", category: "math", keywords: ["power", "exponent", "calculate", "math"], path: "/tools/power-calculator" },
  { id: "log-calculator", name: "Logarithm Calculator", description: "Calculate logarithms", category: "math", keywords: ["logarithm", "log", "calculate", "math"], path: "/tools/log-calculator" },
  { id: "pythagorean", name: "Pythagorean Theorem Calculator", description: "Calculate using Pythagorean theorem", category: "math", keywords: ["pythagorean", "triangle", "calculate", "geometry"], path: "/tools/pythagorean" },
  { id: "circle-calculator", name: "Circle Calculator", description: "Calculate circle area, circumference", category: "math", keywords: ["circle", "area", "circumference", "geometry"], path: "/tools/circle-calculator" },
  { id: "triangle-calculator", name: "Triangle Calculator", description: "Calculate triangle properties", category: "math", keywords: ["triangle", "area", "calculate", "geometry"], path: "/tools/triangle-calculator" },
  { id: "salary-to-hourly", name: "Salary to Hourly Calculator", description: "Convert salary to hourly rate", category: "math", keywords: ["salary", "hourly", "wage", "convert"], path: "/tools/salary-to-hourly" },
  { id: "mortgage-calculator", name: "Mortgage Calculator", description: "Calculate mortgage payments", category: "math", keywords: ["mortgage", "loan", "house", "payment"], path: "/tools/mortgage-calculator" },
  { id: "retirement-calculator", name: "Retirement Calculator", description: "Plan your retirement savings", category: "math", keywords: ["retirement", "savings", "pension", "401k"], path: "/tools/retirement-calculator" },
  { id: "investment-calculator", name: "Investment Calculator", description: "Calculate investment growth", category: "math", keywords: ["investment", "compound", "interest", "growth"], path: "/tools/investment-calculator" },
  { id: "tax-calculator", name: "Tax Calculator", description: "Estimate income tax", category: "math", keywords: ["tax", "income", "deductions", "estimate"], path: "/tools/tax-calculator" },
  { id: "vat-calculator", name: "VAT Calculator", description: "Add or remove VAT", category: "math", keywords: ["vat", "tax", "gst", "sales"], path: "/tools/vat-calculator" },
  { id: "margin-calculator", name: "Profit Margin Calculator", description: "Calculate profit margins", category: "math", keywords: ["margin", "profit", "markup", "business"], path: "/tools/margin-calculator" },
  { id: "inflation-calculator", name: "Inflation Calculator", description: "Calculate inflation impact", category: "math", keywords: ["inflation", "purchasing", "power", "money"], path: "/tools/inflation-calculator" },
  { id: "unit-price-calculator", name: "Unit Price Calculator", description: "Compare unit prices", category: "math", keywords: ["unit", "price", "compare", "shopping"], path: "/tools/unit-price-calculator" },
  { id: "fuel-cost-calculator", name: "Fuel Cost Calculator", description: "Calculate trip fuel costs", category: "math", keywords: ["fuel", "gas", "trip", "cost"], path: "/tools/fuel-cost-calculator" },

  // Social Media Tools
  { id: "hashtag-generator", name: "Hashtag Generator", description: "Generate relevant hashtags for posts", category: "social", keywords: ["hashtag", "instagram", "twitter", "social"], path: "/tools/hashtag-generator" },
  { id: "twitter-counter", name: "Twitter Character Counter", description: "Count characters for tweets", category: "social", keywords: ["twitter", "character", "count", "tweet"], path: "/tools/twitter-counter" },
  { id: "instagram-fonts", name: "Instagram Fonts Generator", description: "Generate fancy fonts for Instagram", category: "social", keywords: ["instagram", "fonts", "fancy", "bio"], path: "/tools/instagram-fonts" },
  { id: "youtube-thumbnail", name: "YouTube Thumbnail Downloader", description: "Download YouTube thumbnails", category: "social", keywords: ["youtube", "thumbnail", "download", "video"], path: "/tools/youtube-thumbnail" },
  { id: "social-share-links", name: "Social Share Link Generator", description: "Generate social sharing links", category: "social", keywords: ["share", "social", "links", "facebook"], path: "/tools/social-share-links" },
  { id: "emoji-picker", name: "Emoji Picker", description: "Search and copy emojis", category: "social", keywords: ["emoji", "emoticon", "pick", "copy"], path: "/tools/emoji-picker" },
  { id: "discord-timestamp", name: "Discord Timestamp Generator", description: "Generate Discord timestamps", category: "social", keywords: ["discord", "timestamp", "time", "format"], path: "/tools/discord-timestamp" },
  { id: "linkedin-post-formatter", name: "LinkedIn Post Formatter", description: "Format posts for LinkedIn", category: "social", keywords: ["linkedin", "post", "format", "professional"], path: "/tools/linkedin-post-formatter" },
  { id: "facebook-debugger", name: "Facebook Debugger Link", description: "Link to Facebook Sharing Debugger", category: "social", keywords: ["facebook", "debug", "share", "og"], path: "/tools/facebook-debugger-link" },
  { id: "twitter-intent", name: "Twitter Intent Generator", description: "Generate Twitter intent URLs", category: "social", keywords: ["twitter", "intent", "tweet", "share"], path: "/tools/twitter-intent" },
  { id: "reddit-post-formatter", name: "Reddit Post Formatter", description: "Format posts for Reddit", category: "social", keywords: ["reddit", "post", "format", "markdown"], path: "/tools/reddit-post-formatter" },
  { id: "tiktok-caption", name: "TikTok Caption Generator", description: "Generate captions for TikTok", category: "social", keywords: ["tiktok", "caption", "video", "social"], path: "/tools/tiktok-caption" },
  { id: "bio-generator", name: "Social Media Bio Generator", description: "Generate bios for social profiles", category: "social", keywords: ["bio", "profile", "social", "generate"], path: "/tools/bio-generator" },
  { id: "social-image-sizes", name: "Social Image Size Guide", description: "Reference for social media image sizes", category: "social", keywords: ["image", "size", "dimensions", "social"], path: "/tools/social-image-sizes" },
  { id: "post-scheduler", name: "Best Post Time Calculator", description: "Find best times to post", category: "social", keywords: ["post", "time", "schedule", "engagement"], path: "/tools/post-scheduler" },
  { id: "engagement-rate", name: "Engagement Rate Calculator", description: "Calculate social media engagement rate", category: "social", keywords: ["engagement", "rate", "calculate", "social"], path: "/tools/engagement-rate" },
  { id: "follower-growth", name: "Follower Growth Calculator", description: "Calculate follower growth rate", category: "social", keywords: ["follower", "growth", "rate", "social"], path: "/tools/follower-growth" },
  { id: "username-generator", name: "Username Generator", description: "Generate unique usernames", category: "social", keywords: ["username", "generate", "unique", "handle"], path: "/tools/username-generator" },
  { id: "caption-case", name: "Caption Case Converter", description: "Convert text to caption case", category: "social", keywords: ["caption", "case", "convert", "text"], path: "/tools/caption-case" },
  { id: "thread-formatter", name: "Twitter Thread Formatter", description: "Format long posts into threads", category: "social", keywords: ["thread", "twitter", "format", "split"], path: "/tools/thread-formatter" },

  // Unit Converters
  { id: "temperature-converter", name: "Temperature Converter", description: "Convert between Celsius, Fahrenheit, Kelvin", category: "converters", keywords: ["temperature", "celsius", "fahrenheit", "kelvin"], path: "/tools/temperature-converter" },
  { id: "length-converter", name: "Length Converter", description: "Convert between length units", category: "converters", keywords: ["length", "meters", "feet", "inches"], path: "/tools/length-converter" },
  { id: "weight-converter", name: "Weight Converter", description: "Convert between weight units", category: "converters", keywords: ["weight", "kg", "pounds", "ounces"], path: "/tools/weight-converter" },
  { id: "volume-converter", name: "Volume Converter", description: "Convert between volume units", category: "converters", keywords: ["volume", "liters", "gallons", "cups"], path: "/tools/volume-converter" },
  { id: "area-converter", name: "Area Converter", description: "Convert between area units", category: "converters", keywords: ["area", "square", "meters", "feet"], path: "/tools/area-converter" },
  { id: "speed-converter", name: "Speed Converter", description: "Convert between speed units", category: "converters", keywords: ["speed", "mph", "kmh", "velocity"], path: "/tools/speed-converter" },
  { id: "time-converter", name: "Time Converter", description: "Convert between time units", category: "converters", keywords: ["time", "hours", "minutes", "seconds"], path: "/tools/time-converter" },
  { id: "data-storage", name: "Data Storage Converter", description: "Convert between bytes, KB, MB, GB", category: "converters", keywords: ["data", "bytes", "gigabytes", "storage"], path: "/tools/data-storage" },
  { id: "pressure-converter", name: "Pressure Converter", description: "Convert between pressure units", category: "converters", keywords: ["pressure", "psi", "bar", "pascal"], path: "/tools/pressure-converter" },
  { id: "energy-converter", name: "Energy Converter", description: "Convert between energy units", category: "converters", keywords: ["energy", "joules", "calories", "watts"], path: "/tools/energy-converter" },
  { id: "angle-converter", name: "Angle Converter", description: "Convert between angle units", category: "converters", keywords: ["angle", "degrees", "radians", "gradian"], path: "/tools/angle-converter" },
  { id: "fuel-economy", name: "Fuel Economy Converter", description: "Convert MPG to L/100km", category: "converters", keywords: ["fuel", "mpg", "economy", "mileage"], path: "/tools/fuel-economy" },
  { id: "timezone-converter", name: "Timezone Converter", description: "Convert times between timezones", category: "converters", keywords: ["timezone", "time", "convert", "utc"], path: "/tools/timezone-converter" },
  { id: "currency-converter", name: "Currency Converter", description: "Convert between currencies", category: "converters", keywords: ["currency", "money", "exchange", "rate"], path: "/tools/currency-converter" },
  { id: "cooking-converter", name: "Cooking Units Converter", description: "Convert cooking measurements", category: "converters", keywords: ["cooking", "cups", "tablespoon", "recipe"], path: "/tools/cooking-converter" },
  { id: "shoe-size", name: "Shoe Size Converter", description: "Convert shoe sizes between regions", category: "converters", keywords: ["shoe", "size", "us", "eu"], path: "/tools/shoe-size" },
  { id: "clothing-size", name: "Clothing Size Converter", description: "Convert clothing sizes between regions", category: "converters", keywords: ["clothing", "size", "us", "eu"], path: "/tools/clothing-size" },
  { id: "paper-size", name: "Paper Size Converter", description: "Convert paper sizes A4, Letter, etc", category: "converters", keywords: ["paper", "size", "a4", "letter"], path: "/tools/paper-size" },
  { id: "resolution-converter", name: "Screen Resolution Converter", description: "Calculate screen resolutions and PPI", category: "converters", keywords: ["resolution", "ppi", "screen", "pixels"], path: "/tools/resolution-converter" },
  { id: "aspect-ratio", name: "Aspect Ratio Calculator", description: "Calculate aspect ratios", category: "converters", keywords: ["aspect", "ratio", "video", "image"], path: "/tools/aspect-ratio" },
  { id: "frequency-converter", name: "Frequency Converter", description: "Convert between frequency units", category: "converters", keywords: ["frequency", "hertz", "hz", "mhz"], path: "/tools/frequency-converter" },
  { id: "power-converter", name: "Power Converter", description: "Convert between power units", category: "converters", keywords: ["power", "watts", "horsepower", "kw"], path: "/tools/power-converter" },
  { id: "force-converter", name: "Force Converter", description: "Convert between force units", category: "converters", keywords: ["force", "newton", "pound", "dyne"], path: "/tools/force-converter" },
  { id: "density-converter", name: "Density Converter", description: "Convert between density units", category: "converters", keywords: ["density", "kg/m3", "lb/ft3", "convert"], path: "/tools/density-converter" },
  { id: "torque-converter", name: "Torque Converter", description: "Convert between torque units", category: "converters", keywords: ["torque", "nm", "lb-ft", "convert"], path: "/tools/torque-converter" },
  { id: "number-words", name: "Number to Words Converter", description: "Convert numbers to words", category: "converters", keywords: ["number", "words", "convert", "spell"], path: "/tools/number-words" },
  { id: "words-number", name: "Words to Number Converter", description: "Convert words to numbers", category: "converters", keywords: ["words", "number", "convert", "parse"], path: "/tools/words-number" },
  { id: "date-converter", name: "Date Format Converter", description: "Convert between date formats", category: "converters", keywords: ["date", "format", "convert", "time"], path: "/tools/date-converter" },
  { id: "color-converter", name: "Color Code Converter", description: "Convert between color formats", category: "converters", keywords: ["color", "hex", "rgb", "hsl"], path: "/tools/color-converter" },
  { id: "text-to-speech", name: "Text to Speech Link", description: "Convert text to speech", category: "converters", keywords: ["text", "speech", "audio", "tts"], path: "/tools/text-to-speech" },

  // Generators
  { id: "password-generator", name: "Password Generator", description: "Generate secure passwords", category: "generators", keywords: ["password", "generate", "secure", "random"], path: "/tools/password-generator" },
  { id: "qr-generator", name: "QR Code Generator", description: "Generate QR codes for any content", category: "generators", keywords: ["qr", "code", "generate", "scan"], path: "/tools/qr-generator" },
  { id: "uuid-generator", name: "UUID Generator", description: "Generate unique UUIDs", category: "generators", keywords: ["uuid", "guid", "unique", "id"], path: "/tools/uuid-generator" },
  { id: "barcode-generator", name: "Barcode Generator", description: "Generate barcodes", category: "generators", keywords: ["barcode", "generate", "product", "scan"], path: "/tools/barcode-generator" },
  { id: "credit-card-generator", name: "Test Credit Card Generator", description: "Generate test credit card numbers", category: "generators", keywords: ["credit", "card", "test", "fake"], path: "/tools/credit-card-generator" },
  { id: "fake-name", name: "Fake Name Generator", description: "Generate fake names for testing", category: "generators", keywords: ["fake", "name", "test", "random"], path: "/tools/fake-name" },
  { id: "fake-address", name: "Fake Address Generator", description: "Generate fake addresses for testing", category: "generators", keywords: ["fake", "address", "test", "random"], path: "/tools/fake-address" },
  { id: "fake-email", name: "Fake Email Generator", description: "Generate fake email addresses", category: "generators", keywords: ["fake", "email", "test", "random"], path: "/tools/fake-email" },
  { id: "fake-phone", name: "Fake Phone Generator", description: "Generate fake phone numbers", category: "generators", keywords: ["fake", "phone", "test", "random"], path: "/tools/fake-phone" },
  { id: "slug-generator", name: "URL Slug Generator", description: "Generate URL-friendly slugs", category: "generators", keywords: ["slug", "url", "generate", "seo"], path: "/tools/slug-generator" },
  { id: "api-key-generator", name: "API Key Generator", description: "Generate random API keys", category: "generators", keywords: ["api", "key", "generate", "token"], path: "/tools/api-key-generator" },
  { id: "license-key", name: "License Key Generator", description: "Generate software license keys", category: "generators", keywords: ["license", "key", "software", "generate"], path: "/tools/license-key" },
  { id: "placeholder-text", name: "Placeholder Text Generator", description: "Generate various placeholder texts", category: "generators", keywords: ["placeholder", "text", "lorem", "hipster"], path: "/tools/placeholder-text" },
  { id: "random-string", name: "Random String Generator", description: "Generate random strings", category: "generators", keywords: ["random", "string", "generate", "characters"], path: "/tools/random-string" },
  { id: "htpasswd-generator", name: "HTPasswd Generator", description: "Generate .htpasswd entries", category: "generators", keywords: ["htpasswd", "password", "apache", "auth"], path: "/tools/htpasswd-generator" },
  { id: "ssh-key", name: "SSH Key Generator Link", description: "Link to SSH key generation guide", category: "generators", keywords: ["ssh", "key", "generate", "git"], path: "/tools/ssh-key" },
  { id: "ssl-csr", name: "SSL CSR Generator Link", description: "Link to CSR generation guide", category: "generators", keywords: ["ssl", "csr", "certificate", "https"], path: "/tools/ssl-csr" },
  { id: "random-word", name: "Random Word Generator", description: "Generate random words", category: "generators", keywords: ["random", "word", "generate", "text"], path: "/tools/random-word" },
  { id: "random-sentence", name: "Random Sentence Generator", description: "Generate random sentences", category: "generators", keywords: ["random", "sentence", "generate", "text"], path: "/tools/random-sentence" },
  { id: "random-paragraph", name: "Random Paragraph Generator", description: "Generate random paragraphs", category: "generators", keywords: ["random", "paragraph", "generate", "text"], path: "/tools/random-paragraph" },
  { id: "random-color", name: "Random Color Generator", description: "Generate random colors", category: "generators", keywords: ["random", "color", "generate", "palette"], path: "/tools/random-color" },
  { id: "random-date", name: "Random Date Generator", description: "Generate random dates", category: "generators", keywords: ["random", "date", "generate", "time"], path: "/tools/random-date" },
  { id: "random-time", name: "Random Time Generator", description: "Generate random times", category: "generators", keywords: ["random", "time", "generate", "clock"], path: "/tools/random-time" },
  { id: "random-emoji", name: "Random Emoji Generator", description: "Generate random emojis", category: "generators", keywords: ["random", "emoji", "generate", "fun"], path: "/tools/random-emoji" },
  { id: "dice-roller", name: "Dice Roller", description: "Roll virtual dice", category: "generators", keywords: ["dice", "roll", "random", "game"], path: "/tools/dice-roller" },

  // PDF Tools
  { id: "pdf-to-image", name: "PDF to Image", description: "Convert PDF pages to images", category: "pdf", keywords: ["pdf", "image", "convert", "export"], path: "/tools/pdf-to-image" },
  { id: "merge-pdf", name: "Merge PDF", description: "Combine multiple PDF files into one", category: "pdf", keywords: ["pdf", "merge", "combine", "join"], path: "/tools/merge-pdf" },
  { id: "compress-pdf", name: "Compress PDF", description: "Reduce PDF file size", category: "pdf", keywords: ["pdf", "compress", "reduce", "size"], path: "/tools/compress-pdf" },
  { id: "split-pdf", name: "Split PDF", description: "Extract specific pages from PDF documents", category: "pdf", keywords: ["pdf", "split", "extract", "pages"], path: "/tools/split-pdf" },
  { id: "rotate-pdf", name: "Rotate PDF", description: "Rotate PDF pages by any degree", category: "pdf", keywords: ["pdf", "rotate", "turn", "pages"], path: "/tools/rotate-pdf" },
  { id: "pdf-to-word", name: "PDF to Word", description: "Convert PDF to editable Word documents", category: "pdf", keywords: ["pdf", "word", "docx", "convert"], path: "/tools/pdf-to-word" },
  { id: "word-to-pdf", name: "Word to PDF", description: "Convert Word documents to PDF", category: "pdf", keywords: ["word", "pdf", "docx", "convert"], path: "/tools/word-to-pdf" },
  { id: "protect-pdf", name: "Protect PDF", description: "Add password protection to PDF files", category: "pdf", keywords: ["pdf", "protect", "password", "encrypt"], path: "/tools/protect-pdf" },
  { id: "unlock-pdf", name: "Unlock PDF", description: "Remove password from PDF files", category: "pdf", keywords: ["pdf", "unlock", "decrypt", "password"], path: "/tools/unlock-pdf" },

  // AI Tools (Premium)
  { id: "watermark-remover-ai", name: "AI Watermark Remover", description: "Remove watermarks using AI content-aware fill", category: "ai", keywords: ["ai", "watermark", "remove", "image"], path: "/tools/watermark-remover", isPremium: true },
  { id: "background-remover-ai", name: "AI Background Remover", description: "Remove backgrounds automatically with AI", category: "ai", keywords: ["ai", "background", "remove", "transparent"], path: "/tools/background-remover", isPremium: true },
  { id: "image-colorizer-ai", name: "AI Image Colorizer", description: "Add color to black and white photos with AI", category: "ai", keywords: ["ai", "colorize", "black white", "color"], path: "/tools/image-colorizer", isPremium: true },
  { id: "ai-text-generator", name: "AI Text Generator", description: "Generate text content using AI", category: "ai", keywords: ["ai", "text", "generate", "content"], path: "/tools/ai-text-generator", isPremium: true },
  { id: "ai-image-enhancer", name: "AI Image Enhancer", description: "Enhance image quality with AI", category: "ai", keywords: ["ai", "image", "enhance", "quality"], path: "/tools/ai-image-enhancer", isPremium: true },
  { id: "ai-smart-crop", name: "AI Smart Crop", description: "Intelligently crop images with AI", category: "ai", keywords: ["ai", "crop", "smart", "image"], path: "/tools/ai-smart-crop", isPremium: true },
  { id: "ai-logo-maker", name: "AI Logo Maker", description: "Create professional logos with AI", category: "ai", keywords: ["ai", "logo", "design", "brand"], path: "/tools/ai-logo-maker", isPremium: true },
  { id: "ai-resume-builder", name: "AI Resume Builder", description: "Build professional resumes with AI", category: "ai", keywords: ["ai", "resume", "cv", "career"], path: "/tools/ai-resume-builder", isPremium: true },
  { id: "ai-code-explainer", name: "AI Code Explainer", description: "Explain code in plain language", category: "ai", keywords: ["ai", "code", "explain", "programming"], path: "/tools/ai-code-explainer", isPremium: true },
  { id: "ai-grammar-checker", name: "AI Grammar Checker", description: "Check and fix grammar with AI", category: "ai", keywords: ["ai", "grammar", "spelling", "writing"], path: "/tools/ai-grammar-checker", isPremium: true },
  { id: "ai-paraphraser", name: "AI Paraphraser", description: "Rewrite text in different ways", category: "ai", keywords: ["ai", "paraphrase", "rewrite", "text"], path: "/tools/ai-paraphraser", isPremium: true },
  { id: "ai-summarizer", name: "AI Summarizer", description: "Summarize long texts automatically", category: "ai", keywords: ["ai", "summarize", "summary", "text"], path: "/tools/ai-summarizer", isPremium: true },
  { id: "ai-translator", name: "AI Translator", description: "Translate text between languages", category: "ai", keywords: ["ai", "translate", "language", "multilingual"], path: "/tools/ai-translator", isPremium: true },
  { id: "ai-email-writer", name: "AI Email Writer", description: "Generate professional emails with AI", category: "ai", keywords: ["ai", "email", "write", "business"], path: "/tools/ai-email-writer", isPremium: true },
  { id: "ai-story-writer", name: "AI Story Writer", description: "Generate creative stories with AI", category: "ai", keywords: ["ai", "story", "creative", "writing"], path: "/tools/ai-story-writer", isPremium: true },
  { id: "ai-hashtag-generator", name: "AI Hashtag Generator", description: "Generate relevant hashtags with AI", category: "ai", keywords: ["ai", "hashtag", "social", "instagram"], path: "/tools/ai-hashtag-generator", isPremium: true },
  { id: "ai-product-description", name: "AI Product Description", description: "Generate product descriptions with AI", category: "ai", keywords: ["ai", "product", "description", "ecommerce"], path: "/tools/ai-product-description", isPremium: true },

  // New Utility Tools
  { id: "savings-goal-calculator", name: "Savings Goal Calculator", description: "Plan savings and calculate time to reach financial goals", category: "math", keywords: ["savings", "goal", "financial", "planning"], path: "/tools/savings-goal-calculator" },
  { id: "bill-splitter", name: "Bill Splitter", description: "Split bills and tips fairly among friends", category: "math", keywords: ["bill", "split", "tip", "restaurant"], path: "/tools/bill-splitter" },
  { id: "random-quote", name: "Random Quote Generator", description: "Get inspired with motivational quotes", category: "generators", keywords: ["quote", "motivation", "inspiration", "random"], path: "/tools/random-quote" },
  { id: "color-blindness-simulator", name: "Color Blindness Simulator", description: "Test designs for color accessibility", category: "image", keywords: ["color", "blindness", "accessibility", "a11y"], path: "/tools/color-blindness-simulator" },
  { id: "text-encryption", name: "Text Encryption Tool", description: "Encrypt and decrypt text using various methods", category: "developer", keywords: ["encrypt", "decrypt", "cipher", "security"], path: "/tools/text-encryption" },

  // New Tools - Phase 2
  { id: "profit-margin-calc", name: "Profit Margin Calculator", description: "Calculate gross profit, margin percentage, and markup", category: "math", keywords: ["profit margin", "markup", "gross profit", "business"], path: "/tools/profit-margin-calc" },
  { id: "text-case-stats", name: "Text Case Statistics", description: "Analyze text case distribution and character types", category: "text", keywords: ["text case", "character analysis", "uppercase", "lowercase"], path: "/tools/text-case-stats" },
  { id: "html-entity-ref", name: "HTML Entity Reference", description: "Searchable reference for HTML entities and character codes", category: "developer", keywords: ["html entities", "character codes", "symbols", "special characters"], path: "/tools/html-entity-ref" },
  { id: "color-extractor", name: "Color Palette Extractor", description: "Extract dominant colors from any image", category: "image", keywords: ["color extractor", "color palette", "image colors", "design"], path: "/tools/color-extractor" },
  { id: "currency-history", name: "Currency Exchange History", description: "View historical exchange rates between currencies", category: "converters", keywords: ["currency history", "exchange rate", "forex", "historical rates"], path: "/tools/currency-history" },
  { id: "focus-timer", name: "Pomodoro Focus Timer", description: "Boost productivity with timed focus sessions and breaks", category: "generators", keywords: ["pomodoro", "focus timer", "productivity", "time management"], path: "/tools/focus-timer" },
  { id: "lorem-picsum-image", name: "Lorem Picsum Image Generator", description: "Generate random placeholder images for mockups", category: "image", keywords: ["placeholder image", "lorem picsum", "random image", "mockup"], path: "/tools/lorem-picsum-image" },

  // New Tools - Phase 3
  { id: "date-formatter", name: "Date Formatter", description: "Convert dates between ISO, Unix, and regional formats", category: "converters", keywords: ["date formatter", "date converter", "unix timestamp", "iso 8601"], path: "/tools/date-formatter" },
  { id: "bmr-calculator", name: "BMR Calculator", description: "Calculate Basal Metabolic Rate and daily calorie needs", category: "math", keywords: ["bmr calculator", "basal metabolic rate", "tdee", "calories"], path: "/tools/bmr-calculator" },
  { id: "json-diff", name: "JSON Diff Checker", description: "Compare two JSON objects and find differences", category: "developer", keywords: ["json diff", "json compare", "json difference", "compare json"], path: "/tools/json-diff" },
  { id: "reading-time", name: "Reading Time Calculator", description: "Calculate reading and speaking time for your content", category: "text", keywords: ["reading time", "word count", "speaking time", "content length"], path: "/tools/reading-time" },
  { id: "color-mixer", name: "Color Mixer", description: "Mix multiple colors together with adjustable weights", category: "image", keywords: ["color mixer", "blend colors", "mix colors", "color blending"], path: "/tools/color-mixer" },
  
  // New Tools Phase 4
  { id: "color-wheel", name: "Color Wheel Generator", description: "Create color harmonies using the color wheel", category: "image", keywords: ["color wheel", "harmony", "complementary", "triadic"], path: "/tools/color-wheel" },
  { id: "typing-speed-test", name: "Typing Speed Test", description: "Test your typing speed and accuracy", category: "generators", keywords: ["typing", "wpm", "speed", "test"], path: "/tools/typing-speed-test" },
  { id: "ip-subnet-calculator", name: "IP Subnet Calculator", description: "Calculate subnet details from IP and CIDR", category: "developer", keywords: ["subnet", "ip", "cidr", "network"], path: "/tools/ip-subnet-calculator" },
  { id: "css-box-shadow", name: "CSS Box Shadow Generator", description: "Create CSS box shadows visually", category: "developer", keywords: ["box shadow", "css", "shadow", "generator"], path: "/tools/css-box-shadow" },
  { id: "screenshot-mockup", name: "Screenshot Mockup Generator", description: "Create device mockups for screenshots", category: "image", keywords: ["mockup", "screenshot", "device", "frame"], path: "/tools/screenshot-mockup" },
  { id: "text-to-speech", name: "Text to Speech", description: "Convert text to spoken audio", category: "text", keywords: ["tts", "speech", "voice", "audio"], path: "/tools/text-to-speech" },
  
  // New Tools Phase 5
  { id: "emoji-frequency", name: "Emoji Frequency Counter", description: "Analyze emoji usage in text with frequency statistics", category: "text", keywords: ["emoji counter", "emoji frequency", "emoji analyzer", "text analysis"], path: "/tools/emoji-frequency" },
  { id: "whitespace-cleaner", name: "Whitespace Cleaner", description: "Remove extra spaces, blank lines, and normalize whitespace", category: "text", keywords: ["whitespace cleaner", "remove spaces", "trim text", "clean text"], path: "/tools/whitespace-cleaner" },
  { id: "markdown-table", name: "Markdown Table Generator", description: "Create formatted Markdown tables visually", category: "developer", keywords: ["markdown table", "table generator", "github markdown", "readme table"], path: "/tools/markdown-table" },
  { id: "regex-cheatsheet", name: "Regex Cheatsheet", description: "Quick reference guide for regular expression patterns", category: "developer", keywords: ["regex cheatsheet", "regular expressions", "regex patterns", "regex reference"], path: "/tools/regex-cheatsheet" },
  { id: "qr-reader", name: "QR Code Reader", description: "Upload and decode QR code images to extract data", category: "generators", keywords: ["qr code reader", "qr scanner", "decode qr", "qr decoder"], path: "/tools/qr-reader" },
  
  // New Tools Phase 6
  { id: "char-limit-truncator", name: "Character Limit Truncator", description: "Truncate text to fit character limits for social media", category: "text", keywords: ["truncate", "character limit", "shorten text", "twitter limit"], path: "/tools/char-limit-truncator" },
  { id: "due-date-calculator", name: "Due Date Calculator", description: "Calculate pregnancy due date from last period", category: "math", keywords: ["due date", "pregnancy calculator", "baby due date", "conception"], path: "/tools/due-date-calculator" },
  { id: "hex-color-blender", name: "Hex Color Blender", description: "Blend two colors and generate smooth transitions", category: "image", keywords: ["color blend", "gradient colors", "color mixer", "hex colors"], path: "/tools/hex-color-blender" },
  { id: "json-path-finder", name: "JSON Path Finder", description: "Find and extract paths to any value in JSON data", category: "developer", keywords: ["json path", "json query", "data extraction", "api testing"], path: "/tools/json-path-finder" },
  { id: "website-carbon", name: "Website Carbon Estimator", description: "Estimate the carbon footprint of your website", category: "seo", keywords: ["carbon footprint", "green web", "sustainability", "eco-friendly"], path: "/tools/website-carbon" },
  
  // New Tools Phase 7
  { id: "text-wrapper", name: "Text Wrapper", description: "Wrap long text at a specified line width", category: "text", keywords: ["text wrapper", "line wrap", "word wrap", "text formatting"], path: "/tools/text-wrapper" },
  { id: "text-unwrapper", name: "Text Unwrapper", description: "Remove line breaks and join text into paragraphs", category: "text", keywords: ["text unwrapper", "remove line breaks", "join lines"], path: "/tools/text-unwrapper" },
  { id: "nato-alphabet", name: "NATO Alphabet Converter", description: "Convert text to NATO phonetic alphabet", category: "text", keywords: ["nato alphabet", "phonetic alphabet", "spelling alphabet"], path: "/tools/nato-alphabet" },
  { id: "text-to-ascii", name: "Text to ASCII Converter", description: "Convert text to ASCII codes and vice versa", category: "text", keywords: ["ascii converter", "text to ascii", "character codes"], path: "/tools/text-to-ascii" },
  { id: "number-formatter", name: "Number Formatter", description: "Format numbers with locale-specific formatting", category: "math", keywords: ["number formatter", "thousands separator", "format numbers"], path: "/tools/number-formatter" },
  { id: "byte-counter", name: "Byte Counter", description: "Count bytes and character encoding sizes", category: "developer", keywords: ["byte counter", "utf-8 size", "character encoding"], path: "/tools/byte-counter" },
  { id: "string-length", name: "String Length Calculator", description: "Calculate string length with detailed analysis", category: "developer", keywords: ["string length", "character count", "grapheme count"], path: "/tools/string-length" },
  { id: "epoch-converter", name: "Epoch Converter", description: "Convert between Unix epoch and dates", category: "developer", keywords: ["epoch converter", "unix timestamp", "timestamp converter"], path: "/tools/epoch-converter" },
  { id: "user-agent-parser", name: "User-Agent Parser", description: "Parse and analyze browser User-Agent strings", category: "developer", keywords: ["user agent parser", "browser detection", "device detection"], path: "/tools/user-agent-parser" },
  { id: "crontab-generator", name: "Crontab Generator", description: "Generate cron expressions for scheduled tasks", category: "developer", keywords: ["crontab generator", "cron expression", "cron job"], path: "/tools/crontab-generator" },
  { id: "html-preview", name: "HTML Preview", description: "Write HTML and see live preview instantly", category: "developer", keywords: ["html preview", "html editor", "live preview"], path: "/tools/html-preview" },
  { id: "json-minifier", name: "JSON Minifier", description: "Compress JSON by removing whitespace", category: "developer", keywords: ["json minifier", "compress json", "minify json"], path: "/tools/json-minifier" },
  { id: "csv-viewer", name: "CSV Viewer", description: "View and explore CSV data in a table", category: "developer", keywords: ["csv viewer", "csv parser", "data viewer"], path: "/tools/csv-viewer" },
  { id: "height-converter", name: "Height Converter", description: "Convert between feet/inches and centimeters", category: "converters", keywords: ["height converter", "feet to cm", "cm to feet"], path: "/tools/height-converter" },
  { id: "birthday-countdown", name: "Birthday Countdown", description: "Count down to your next birthday", category: "generators", keywords: ["birthday countdown", "days until birthday", "age calculator"], path: "/tools/birthday-countdown" },
  { id: "sleep-calculator", name: "Sleep Calculator", description: "Calculate optimal sleep and wake times", category: "generators", keywords: ["sleep calculator", "sleep cycles", "bedtime calculator"], path: "/tools/sleep-calculator" },
  { id: "water-intake", name: "Water Intake Calculator", description: "Calculate daily water intake needs", category: "math", keywords: ["water intake", "hydration calculator", "daily water"], path: "/tools/water-intake" },
  { id: "calorie-counter", name: "Calorie Calculator", description: "Calculate daily calorie needs for your goals", category: "math", keywords: ["calorie calculator", "tdee calculator", "bmr calculator"], path: "/tools/calorie-counter" },
  { id: "grade-calculator", name: "Grade Calculator", description: "Calculate weighted grades and final scores", category: "math", keywords: ["grade calculator", "weighted grades", "final grade"], path: "/tools/grade-calculator" },
  { id: "paycheck-calculator", name: "Paycheck Calculator", description: "Calculate take-home pay after taxes", category: "math", keywords: ["paycheck calculator", "take home pay", "net pay"], path: "/tools/paycheck-calculator" },
  { id: "url-shortener", name: "URL Shortener", description: "Generate short URL codes for links", category: "developer", keywords: ["url shortener", "short link", "link shortener"], path: "/tools/url-shortener" },
  { id: "metric-imperial", name: "Metric to Imperial Converter", description: "Convert between metric and imperial units", category: "converters", keywords: ["metric to imperial", "unit converter", "measurement converter"], path: "/tools/metric-imperial" },

  // New Tools Phase 8
  { id: "iban-validator", name: "IBAN Validator", description: "Validate International Bank Account Numbers", category: "math", keywords: ["iban", "bank account", "validate", "banking"], path: "/tools/iban-validator" },
  { id: "electricity-calculator", name: "Electricity Cost Calculator", description: "Calculate electricity consumption and costs", category: "math", keywords: ["electricity", "power", "cost", "kwh"], path: "/tools/electricity-calculator" },
  { id: "carbon-footprint", name: "Carbon Footprint Calculator", description: "Estimate your annual carbon footprint", category: "math", keywords: ["carbon", "footprint", "co2", "environment"], path: "/tools/carbon-footprint" },
  { id: "body-fat-calculator", name: "Body Fat Calculator", description: "Estimate body fat percentage using Navy method", category: "math", keywords: ["body fat", "fitness", "navy method", "health"], path: "/tools/body-fat-calculator" },
  { id: "macro-calculator", name: "Macro Calculator", description: "Calculate protein, carb, and fat targets", category: "math", keywords: ["macros", "protein", "diet", "nutrition"], path: "/tools/macro-calculator" },
  { id: "markup-calculator", name: "Markup Calculator", description: "Calculate markup percentage and profit margin", category: "math", keywords: ["markup", "margin", "profit", "pricing"], path: "/tools/markup-calculator" },
  { id: "screen-resolution-test", name: "Screen Resolution Test", description: "Check your screen resolution and display details", category: "developer", keywords: ["screen", "resolution", "viewport", "display"], path: "/tools/screen-resolution-test" },
  { id: "timestamp-generator", name: "Timestamp Generator", description: "Generate live timestamps in multiple formats", category: "developer", keywords: ["timestamp", "unix", "iso", "date"], path: "/tools/timestamp-generator" },
  { id: "json-schema-generator", name: "JSON Schema Generator", description: "Generate JSON Schema from sample data", category: "developer", keywords: ["json schema", "validation", "api", "schema"], path: "/tools/json-schema-generator" },
  { id: "hmac-generator", name: "HMAC Generator", description: "Generate HMAC signatures for API auth", category: "developer", keywords: ["hmac", "sha256", "api", "signature"], path: "/tools/hmac-generator" },
  { id: "url-validator", name: "URL Validator", description: "Validate URLs and extract components", category: "developer", keywords: ["url", "validate", "parse", "check"], path: "/tools/url-validator" },
  { id: "html-table-generator", name: "HTML Table Generator", description: "Create HTML tables visually", category: "developer", keywords: ["html", "table", "generator", "code"], path: "/tools/html-table-generator" },
  { id: "csv-to-table", name: "CSV to Table Converter", description: "Convert CSV data into formatted tables", category: "developer", keywords: ["csv", "table", "converter", "markdown"], path: "/tools/csv-to-table" },
  { id: "env-generator", name: "ENV File Generator", description: "Create .env configuration files", category: "developer", keywords: ["env", "dotenv", "config", "variables"], path: "/tools/env-generator" },
  { id: "tailwind-converter", name: "Tailwind CSS Converter", description: "Convert pixels to Tailwind classes", category: "developer", keywords: ["tailwind", "px", "rem", "spacing"], path: "/tools/tailwind-converter" },
  { id: "css-gradient-text", name: "CSS Gradient Text Generator", description: "Create gradient text effects with CSS", category: "image", keywords: ["gradient", "text", "css", "effect"], path: "/tools/css-gradient-text" },
  { id: "color-name-finder", name: "Color Name Finder", description: "Search CSS named colors and hex values", category: "image", keywords: ["color", "name", "css", "hex"], path: "/tools/color-name-finder" },
  { id: "color-opacity", name: "Color Opacity Generator", description: "Generate RGBA and HEX8 colors with opacity", category: "image", keywords: ["rgba", "opacity", "alpha", "transparent"], path: "/tools/color-opacity" },
  { id: "text-sorter", name: "Advanced Text Sorter", description: "Sort text lines by multiple methods", category: "text", keywords: ["sort", "text", "alphabetical", "shuffle"], path: "/tools/text-sorter" },
  { id: "find-replace", name: "Find & Replace", description: "Search and replace text with options", category: "text", keywords: ["find", "replace", "search", "text"], path: "/tools/find-replace" },
  { id: "lorem-ipsum-paragraph", name: "Hipster Lorem Ipsum", description: "Generate creative placeholder text", category: "generators", keywords: ["lorem", "ipsum", "placeholder", "text"], path: "/tools/lorem-ipsum-paragraph" },
  { id: "love-calculator", name: "Love Calculator", description: "Calculate love compatibility for fun", category: "generators", keywords: ["love", "calculator", "fun", "compatibility"], path: "/tools/love-calculator" },
];

export const getToolsByCategory = (categoryId: string): Tool[] => {
  return tools.filter(tool => tool.category === categoryId);
};

export const getPremiumTools = (): Tool[] => {
  return tools.filter(tool => tool.isPremium);
};

export const getFreeTools = (): Tool[] => {
  return tools.filter(tool => !tool.isPremium);
};

export const searchTools = (query: string): Tool[] => {
  const lowerQuery = query.toLowerCase();
  return tools.filter(tool => 
    tool.name.toLowerCase().includes(lowerQuery) ||
    tool.description.toLowerCase().includes(lowerQuery) ||
    tool.keywords.some(keyword => keyword.includes(lowerQuery))
  );
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(cat => cat.id === id);
};

export const getToolById = (id: string): Tool | undefined => {
  return tools.find(tool => tool.id === id);
};
