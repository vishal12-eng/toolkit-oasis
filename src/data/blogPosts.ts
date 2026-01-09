export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  image?: string;
}

export const blogPosts: BlogPost[] = [
  // Text Tools Tutorials
  {
    id: "1",
    slug: "how-to-count-words-characters-online-free",
    title: "How to Count Words and Characters Online for Free",
    excerpt: "Learn how to quickly count words, characters, sentences, and paragraphs in your text using our free word counter tool. Perfect for writers, students, and SEO professionals.",
    content: `
## Why Word Count Matters

Whether you're writing an essay, blog post, or social media caption, knowing your word count is essential. Many platforms have strict character limits, and academic papers often require specific word counts.

### Common Word Count Requirements:
- **Twitter/X Posts**: 280 characters
- **Meta Descriptions**: 150-160 characters
- **College Essays**: 500-1000 words
- **Blog Posts**: 1500-2500 words for SEO

## How to Use Our Word Counter

1. **Paste Your Text**: Simply copy and paste your text into the input field
2. **Get Instant Results**: See word count, character count (with/without spaces), sentences, and paragraphs
3. **Track Reading Time**: Estimate how long it takes to read your content

### Pro Tips for Writers:
- Aim for 15-20 words per sentence for readability
- Keep paragraphs under 150 words
- Use our tool to check keyword density for SEO

## Why Choose Toolnix Word Counter?

✅ **No signup required** - Start counting immediately
✅ **100% free** - No hidden fees or premium features
✅ **Privacy-focused** - Your text never leaves your browser
✅ **Works offline** - Once loaded, works without internet
    `,
    category: "text",
    author: "Toolnix Team",
    publishedAt: "2024-12-15",
    readTime: "3 min read",
    tags: ["word counter", "character counter", "writing tools", "free online tools"]
  },
  {
    id: "2",
    slug: "ultimate-guide-case-converter-text-transformation",
    title: "Ultimate Guide to Case Conversion: Transform Text Instantly",
    excerpt: "Master text case conversion with our comprehensive guide. Learn to convert text to uppercase, lowercase, title case, and sentence case with one click.",
    content: `
## Understanding Text Cases

Different text cases serve different purposes in writing and design. Here's when to use each:

### Types of Text Cases:

1. **UPPERCASE**: Used for headlines, acronyms, and emphasis
2. **lowercase**: Casual writing, URLs, programming variables
3. **Title Case**: Headings, book titles, proper nouns
4. **Sentence case**: Standard paragraphs and descriptions
5. **camelCase**: Programming and coding conventions
6. **kebab-case**: URL slugs and file names

## How to Convert Text Case Online

Our free case converter handles all transformations instantly:

1. Paste your text in the input area
2. Click the desired case button
3. Copy the converted result

### Common Use Cases:

- **SEO Professionals**: Create consistent meta titles
- **Developers**: Convert variable names between conventions
- **Writers**: Fix accidental caps lock text
- **Designers**: Format text for mockups

## Why Toolnix Case Converter?

- Handles special characters correctly
- Preserves formatting where needed
- Works with any language
- No character limits
    `,
    category: "text",
    author: "Toolnix Team",
    publishedAt: "2024-12-10",
    readTime: "4 min read",
    tags: ["case converter", "text tools", "uppercase", "lowercase", "title case"]
  },

  // Developer Tools Tutorials
  {
    id: "3",
    slug: "json-formatter-beautify-validate-json-online",
    title: "JSON Formatter: How to Beautify and Validate JSON Online",
    excerpt: "Learn to format, beautify, and validate JSON data with our free online tool. Perfect for developers working with APIs, config files, and data structures.",
    content: `
## What is JSON?

JSON (JavaScript Object Notation) is the most popular data format for web APIs and configuration files. Properly formatted JSON is easier to read, debug, and maintain.

### Common JSON Issues:

- Minified JSON is hard to read
- Missing commas or brackets cause errors
- Incorrect data types break applications

## How to Format JSON Online

1. **Paste Your JSON**: Copy raw or minified JSON into the editor
2. **Click Format**: Instantly beautify with proper indentation
3. **Validate**: Check for syntax errors with detailed messages
4. **Copy or Download**: Export your formatted JSON

### JSON Formatting Best Practices:

\`\`\`json
{
  "name": "Toolnix",
  "version": "1.0.0",
  "features": [
    "200+ free tools",
    "No signup required",
    "Privacy focused"
  ]
}
\`\`\`

## Advanced Features:

- **Minify JSON**: Compress for production use
- **Sort Keys**: Alphabetize object properties
- **Convert**: Transform JSON to CSV, XML, or YAML
- **Validate Schema**: Check against JSON Schema

## Why Developers Love Our Tool

✅ Syntax highlighting for easy reading
✅ Error line detection
✅ Tree view for nested objects
✅ Works with large files (up to 10MB)
    `,
    category: "developer",
    author: "Toolnix Team",
    publishedAt: "2024-12-12",
    readTime: "5 min read",
    tags: ["json formatter", "json validator", "developer tools", "api development"]
  },
  {
    id: "4",
    slug: "base64-encoding-decoding-complete-guide",
    title: "Base64 Encoding and Decoding: Complete Developer Guide",
    excerpt: "Everything you need to know about Base64 encoding. Learn when to use it, how it works, and encode/decode data instantly with our free online tool.",
    content: `
## What is Base64 Encoding?

Base64 is a binary-to-text encoding scheme that converts binary data into ASCII characters. It's commonly used for:

- **Email attachments**: MIME encoding
- **Data URLs**: Embedding images in CSS/HTML
- **API authentication**: Basic Auth headers
- **JSON payloads**: Binary data in text format

### How Base64 Works:

Base64 converts every 3 bytes of binary data into 4 ASCII characters, using a set of 64 characters (A-Z, a-z, 0-9, +, /).

## Encode and Decode Base64 Online

### To Encode:
1. Enter your text or upload a file
2. Click "Encode"
3. Copy the Base64 string

### To Decode:
1. Paste the Base64 string
2. Click "Decode"
3. View or download the result

## Common Use Cases:

### Embedding Images in HTML:
\`\`\`html
<img src="data:image/png;base64,iVBORw0KGgo..." />
\`\`\`

### API Authentication:
\`\`\`javascript
const auth = btoa(username + ':' + password);
headers['Authorization'] = 'Basic ' + auth;
\`\`\`

## Why Use Our Base64 Tool?

- Handles text and binary files
- No file size limits
- Instant encoding/decoding
- Supports URL-safe Base64
    `,
    category: "developer",
    author: "Toolnix Team",
    publishedAt: "2024-12-08",
    readTime: "4 min read",
    tags: ["base64", "encoding", "decoding", "developer tools"]
  },

  // Image Tools
  {
    id: "5",
    slug: "color-picker-hex-rgb-hsl-converter",
    title: "Color Picker Tool: Convert Between HEX, RGB, and HSL",
    excerpt: "Pick perfect colors for your designs and convert between HEX, RGB, HSL, and CMYK formats. Free online color picker with accessibility checking.",
    content: `
## Understanding Color Formats

Different design tools and platforms use different color formats. Here's a quick overview:

### Color Format Comparison:

| Format | Example | Best For |
|--------|---------|----------|
| HEX | #FF5733 | Web CSS, HTML |
| RGB | rgb(255,87,51) | CSS, Photoshop |
| HSL | hsl(11,100%,60%) | CSS adjustments |
| CMYK | C:0 M:66 Y:80 K:0 | Print design |

## How to Use Our Color Picker

1. **Pick a Color**: Use the color wheel or enter a value
2. **See All Formats**: View HEX, RGB, HSL, and HSV values
3. **Check Contrast**: Test against backgrounds for accessibility
4. **Copy Values**: One-click copy for any format

### Accessibility Tips:

- Text needs 4.5:1 contrast ratio (WCAG AA)
- Large text needs 3:1 minimum
- Our tool shows WCAG compliance instantly

## Color Palette Generation

From any base color, generate:
- **Complementary colors**: Opposite on the color wheel
- **Analogous colors**: Adjacent on the wheel
- **Triadic colors**: Evenly spaced (120° apart)
- **Shades and tints**: Darker and lighter versions

## Pro Designer Tips

- Use HSL for easy adjustments (change saturation/lightness)
- Save color codes in a design system
- Test colors in both light and dark modes
    `,
    category: "image",
    author: "Toolnix Team",
    publishedAt: "2024-12-05",
    readTime: "4 min read",
    tags: ["color picker", "hex to rgb", "color converter", "design tools"]
  },

  // SEO Tools
  {
    id: "6",
    slug: "meta-tag-generator-seo-guide",
    title: "Meta Tag Generator: Complete SEO Meta Tags Guide",
    excerpt: "Create perfect meta tags for SEO. Learn about title tags, meta descriptions, Open Graph, and Twitter Cards to boost your search rankings.",
    content: `
## Why Meta Tags Matter for SEO

Meta tags tell search engines and social platforms what your page is about. Well-optimized meta tags can:

- Increase click-through rates from search results
- Improve social media sharing appearance
- Help search engines understand your content

### Essential Meta Tags:

1. **Title Tag**: 50-60 characters, includes main keyword
2. **Meta Description**: 150-160 characters, compelling summary
3. **Open Graph Tags**: Control Facebook/LinkedIn previews
4. **Twitter Cards**: Optimize Twitter post appearance

## How to Generate Meta Tags

1. Enter your page title (under 60 characters)
2. Write a compelling description (under 160 characters)
3. Add your page URL and image
4. Copy the generated HTML code

### Example Output:

\`\`\`html
<title>Best Online Tools for Developers | Toolnix</title>
<meta name="description" content="Access 200+ free developer tools...">
<meta property="og:title" content="Best Online Tools for Developers">
<meta property="og:description" content="Access 200+ free...">
<meta property="og:image" content="https://toolnix.com/og-image.png">
\`\`\`

## SEO Best Practices:

✅ Include primary keyword in title tag
✅ Write unique descriptions for each page
✅ Use compelling CTAs in meta descriptions
✅ Add high-quality OG images (1200x630px)
✅ Keep URLs clean and descriptive
    `,
    category: "seo",
    author: "Toolnix Team",
    publishedAt: "2024-12-01",
    readTime: "5 min read",
    tags: ["meta tags", "seo tools", "open graph", "twitter cards"]
  },

  // Math & Calculators
  {
    id: "7",
    slug: "percentage-calculator-how-to-calculate-percentages",
    title: "Percentage Calculator: How to Calculate Percentages Easily",
    excerpt: "Learn how to calculate percentages, discounts, tips, and more with our free online percentage calculator. Step-by-step examples included.",
    content: `
## Common Percentage Calculations

Percentages are everywhere - discounts, tips, grades, interest rates. Here are the most common calculations:

### Types of Percentage Problems:

1. **What is X% of Y?** (e.g., 20% of 150 = 30)
2. **X is what % of Y?** (e.g., 30 is 20% of 150)
3. **Percentage increase/decrease** (e.g., from 100 to 120 = 20% increase)

## How to Use Our Calculator

### Calculate Discount:
Original Price: $100
Discount: 25%
**Final Price: $75**

### Calculate Tip:
Bill: $50
Tip: 18%
**Tip Amount: $9**

### Calculate Grade:
Score: 85/100
**Percentage: 85%**

## Percentage Formulas:

\`\`\`
Percentage = (Part / Whole) × 100
Part = (Percentage / 100) × Whole
Whole = Part / (Percentage / 100)
\`\`\`

## Real-World Examples:

- **Shopping**: Calculate sale prices and savings
- **Finance**: Interest rates and investment returns
- **Health**: Body fat percentage, weight loss goals
- **School**: Test scores and GPA calculations
    `,
    category: "math",
    author: "Toolnix Team",
    publishedAt: "2024-11-28",
    readTime: "3 min read",
    tags: ["percentage calculator", "math tools", "discount calculator"]
  },

  // Generators
  {
    id: "8",
    slug: "password-generator-create-strong-secure-passwords",
    title: "Password Generator: Create Strong, Secure Passwords",
    excerpt: "Generate unbreakable passwords with our free password generator. Learn password security best practices and protect your online accounts.",
    content: `
## Why Strong Passwords Matter

Weak passwords are the #1 cause of data breaches. Here's what makes a password strong:

### Password Strength Factors:

- **Length**: Minimum 12 characters (16+ recommended)
- **Complexity**: Mix of uppercase, lowercase, numbers, symbols
- **Uniqueness**: Different password for each account
- **Randomness**: No dictionary words or patterns

## How to Generate Secure Passwords

1. Choose password length (12-128 characters)
2. Select character types to include
3. Click "Generate"
4. Copy and store securely

### Example Strong Password:
\`K9#mP2$xLqR7@nWz\`

## Password Security Best Practices:

✅ Use a unique password for every account
✅ Store passwords in a password manager
✅ Enable two-factor authentication (2FA)
✅ Change passwords if a service is breached
✅ Never share passwords via email or text

## Common Password Mistakes:

❌ Using personal information (birthdays, names)
❌ Simple patterns (123456, qwerty)
❌ Short passwords (under 12 characters)
❌ Reusing passwords across sites
❌ Writing passwords on sticky notes

## Password Strength Checker

Our tool also checks existing password strength:
- **Weak**: < 8 characters, common patterns
- **Fair**: 8-11 characters, some complexity
- **Strong**: 12+ characters, good mix
- **Very Strong**: 16+ characters, all character types
    `,
    category: "generators",
    author: "Toolnix Team",
    publishedAt: "2024-11-25",
    readTime: "4 min read",
    tags: ["password generator", "security", "strong passwords", "online safety"]
  },

  // Unit Converters
  {
    id: "9",
    slug: "temperature-converter-celsius-fahrenheit-kelvin",
    title: "Temperature Converter: Celsius to Fahrenheit to Kelvin",
    excerpt: "Convert temperatures between Celsius, Fahrenheit, and Kelvin instantly. Learn the formulas and when to use each temperature scale.",
    content: `
## Understanding Temperature Scales

Different countries and sciences use different temperature scales:

### Temperature Scale Comparison:

| Scale | Water Freezes | Water Boils | Used In |
|-------|--------------|-------------|---------|
| Celsius | 0°C | 100°C | Most countries |
| Fahrenheit | 32°F | 212°F | USA, Bahamas |
| Kelvin | 273.15K | 373.15K | Science |

## Conversion Formulas

### Celsius to Fahrenheit:
\`°F = (°C × 9/5) + 32\`

### Fahrenheit to Celsius:
\`°C = (°F - 32) × 5/9\`

### Celsius to Kelvin:
\`K = °C + 273.15\`

## Quick Reference:

| Celsius | Fahrenheit | Description |
|---------|------------|-------------|
| -40°C | -40°F | Extreme cold |
| 0°C | 32°F | Water freezes |
| 20°C | 68°F | Room temperature |
| 37°C | 98.6°F | Body temperature |
| 100°C | 212°F | Water boils |

## How to Use Our Converter

1. Enter a temperature in any field
2. See instant conversions in all scales
3. Use quick presets for common temperatures
4. Copy results with one click
    `,
    category: "converters",
    author: "Toolnix Team",
    publishedAt: "2024-11-20",
    readTime: "3 min read",
    tags: ["temperature converter", "celsius to fahrenheit", "unit converter"]
  },

  // Social Media
  {
    id: "10",
    slug: "hashtag-generator-instagram-twitter-tiktok",
    title: "Hashtag Generator: Best Hashtags for Instagram, Twitter & TikTok",
    excerpt: "Generate trending hashtags to boost your social media reach. Learn hashtag strategies for Instagram, Twitter, TikTok, and LinkedIn.",
    content: `
## Why Hashtags Matter

Hashtags help your content reach new audiences. Posts with hashtags get:

- **Instagram**: 12.6% more engagement
- **Twitter**: 2x more engagement
- **LinkedIn**: 50% more impressions

### Hashtag Limits by Platform:

| Platform | Recommended | Maximum |
|----------|-------------|---------|
| Instagram | 5-10 | 30 |
| Twitter | 1-2 | Unlimited |
| TikTok | 3-5 | 100 characters |
| LinkedIn | 3-5 | No limit |

## How to Use Our Hashtag Generator

1. Enter your topic or keywords
2. Select your platform
3. Generate relevant hashtags
4. Copy and paste into your post

### Hashtag Categories:

- **Trending**: Currently popular hashtags
- **Niche**: Industry-specific tags
- **Community**: Brand or campaign hashtags
- **Location**: Geographic hashtags

## Hashtag Best Practices:

✅ Mix popular and niche hashtags
✅ Research hashtag competition
✅ Create a branded hashtag
✅ Check hashtag meanings before using
✅ Track which hashtags perform best

## Hashtag Strategies by Platform:

### Instagram:
- Use 5-10 relevant hashtags
- Put in caption or first comment
- Mix sizes (small, medium, large)

### Twitter:
- 1-2 hashtags maximum
- Include in tweet text naturally
- Use trending hashtags when relevant

### TikTok:
- 3-5 hashtags in description
- Include #fyp or #foryoupage
- Use trending sounds with hashtags
    `,
    category: "social",
    author: "Toolnix Team",
    publishedAt: "2024-11-15",
    readTime: "5 min read",
    tags: ["hashtag generator", "instagram hashtags", "social media marketing"]
  }
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getBlogPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter(post => post.category === category);
};

export const getRelatedPosts = (currentSlug: string, limit: number = 3): BlogPost[] => {
  const currentPost = getBlogPostBySlug(currentSlug);
  if (!currentPost) return blogPosts.slice(0, limit);
  
  return blogPosts
    .filter(post => post.slug !== currentSlug && post.category === currentPost.category)
    .slice(0, limit);
};
