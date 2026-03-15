import { useState } from "react";
import { Helmet } from "react-helmet-async";
import ToolLayout from "@/components/tools/ToolLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, RefreshCw, Copy, Check, Heart, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface QuoteData {
  text: string;
  author: string;
  category: string;
}

const quotes: QuoteData[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Motivation" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", category: "Motivation" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "Dreams" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle", category: "Perseverance" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins", category: "Motivation" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Success" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "Confidence" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", category: "Action" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs", category: "Life" },
  { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson", category: "Self-Growth" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair", category: "Fear" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau", category: "Success" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "Perseverance" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "Action" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison", category: "Failure" },
  { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar", category: "Growth" },
  { text: "The mind is everything. What you think you become.", author: "Buddha", category: "Mindset" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein", category: "Success" },
  { text: "The best revenge is massive success.", author: "Frank Sinatra", category: "Success" },
  { text: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson", category: "Work" },
  { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller", category: "Ambition" },
  { text: "If you really look closely, most overnight successes took a long time.", author: "Steve Jobs", category: "Patience" },
  { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt", category: "Doubt" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "Action" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama", category: "Happiness" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "Action" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington", category: "Kindness" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "Life" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", category: "Risk" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", category: "Mindset" }
];

const categories = ["All", ...Array.from(new Set(quotes.map(q => q.category)))];

const RandomQuote = () => {
  const [currentQuote, setCurrentQuote] = useState<QuoteData>(quotes[Math.floor(Math.random() * quotes.length)]);
  const [copied, setCopied] = useState(false);
  const [favorites, setFavorites] = useState<QuoteData[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isAnimating, setIsAnimating] = useState(false);

  const getNewQuote = () => {
    setIsAnimating(true);
    const filteredQuotes = selectedCategory === "All" 
      ? quotes 
      : quotes.filter(q => q.category === selectedCategory);
    
    let newQuote = filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];
    // Avoid same quote if possible
    if (filteredQuotes.length > 1) {
      while (newQuote.text === currentQuote.text) {
        newQuote = filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];
      }
    }
    
    setTimeout(() => {
      setCurrentQuote(newQuote);
      setIsAnimating(false);
    }, 200);
  };

  const copyQuote = () => {
    const text = `"${currentQuote.text}" — ${currentQuote.author}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Quote copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFavorite = () => {
    const exists = favorites.some(f => f.text === currentQuote.text);
    if (exists) {
      setFavorites(favorites.filter(f => f.text !== currentQuote.text));
      toast.info("Removed from favorites");
    } else {
      setFavorites([...favorites, currentQuote]);
      toast.success("Added to favorites!");
    }
  };

  const isFavorite = favorites.some(f => f.text === currentQuote.text);

  return (
    <>
      <Helmet>
        <title>Random Quote Generator - Daily Inspiration | Toolnix</title>
        <meta name="description" content="Get inspired with random motivational quotes. Browse by category, save favorites, and share wisdom with friends. Free quote generator." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/tools/random-quote" />
      </Helmet>
      <ToolLayout
        title="Random Quote Generator"
        description="Get inspired with motivational quotes from famous thinkers, leaders, and visionaries"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["random quote", "motivational quotes", "inspiration", "daily quotes"]}
      >
        <div className="space-y-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedCategory(category);
                }}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Quote Display */}
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            <CardContent className="p-8 md:p-12">
              <Quote className="w-12 h-12 text-primary/20 mb-4" />
              <blockquote className={`text-2xl md:text-3xl font-medium text-foreground mb-6 leading-relaxed transition-opacity duration-200 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                "{currentQuote.text}"
              </blockquote>
              <div className={`flex items-center justify-between transition-opacity duration-200 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                <div>
                  <p className="text-lg font-semibold text-primary">— {currentQuote.author}</p>
                  <p className="text-sm text-muted-foreground">{currentQuote.category}</p>
                </div>
                <Sparkles className="w-6 h-6 text-accent" />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            <Button onClick={getNewQuote} size="lg" className="min-w-[160px]">
              <RefreshCw className="w-4 h-4 mr-2" />
              New Quote
            </Button>
            <Button onClick={copyQuote} variant="outline" size="lg">
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? "Copied!" : "Copy"}
            </Button>
            <Button 
              onClick={toggleFavorite} 
              variant="outline" 
              size="lg"
              className={isFavorite ? "text-red-500 border-red-500/50" : ""}
            >
              <Heart className={`w-4 h-4 mr-2 ${isFavorite ? "fill-current" : ""}`} />
              {isFavorite ? "Favorited" : "Favorite"}
            </Button>
          </div>

          {/* Favorites Section */}
          {favorites.length > 0 && (
            <Card className="bg-muted/30">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-500 fill-current" />
                  Your Favorites ({favorites.length})
                </h3>
                <div className="space-y-4">
                  {favorites.map((quote, index) => (
                    <div key={index} className="border-l-2 border-primary/30 pl-4">
                      <p className="text-sm text-foreground">"{quote.text}"</p>
                      <p className="text-xs text-muted-foreground mt-1">— {quote.author}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ToolLayout>
    </>
  );
};

export default RandomQuote;
