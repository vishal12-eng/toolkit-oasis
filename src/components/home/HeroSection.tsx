import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
<<<<<<< HEAD
import { Search, Sparkles, Zap, ArrowRight } from "lucide-react";
=======
import { Search, Zap, ArrowRight } from "lucide-react";
>>>>>>> dea5ab3 (initial commit - toolkit oasis)

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />
<<<<<<< HEAD
      
=======

>>>>>>> dea5ab3 (initial commit - toolkit oasis)
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
<<<<<<< HEAD
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Toolnix — Your Ultimate Online Toolkit</span>
          </motion.div>
=======

>>>>>>> dea5ab3 (initial commit - toolkit oasis)

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight"
          >
            All Your{" "}
            <span className="gradient-text">Online Tools</span>
            <br />
            In One Place
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Most tools are free to use — no signup needed. AI-powered tools require a premium plan.
            Fast, secure, and built for productivity.
          </motion.p>

          {/* Search Bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            onSubmit={handleSearch}
            className="relative w-full max-w-2xl mx-auto mb-12 px-2 sm:px-0"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center flex-1 min-w-0">
                  <Search className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground ml-3 sm:ml-5 flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for any tool..."
                    className="flex-1 min-w-0 px-3 sm:px-4 py-4 sm:py-5 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-base sm:text-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary mx-2 mb-2 sm:m-2 px-4 sm:px-6 py-3 flex-shrink-0 flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4 sm:hidden" />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </motion.form>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3"
          >
            <span className="text-sm text-muted-foreground">Popular:</span>
            {["Word Counter", "JSON Formatter", "Password Generator", "QR Code"].map((tool, i) => (
              <button
                key={tool}
                onClick={() => {
                  setSearchQuery(tool);
                  navigate(`/search?q=${encodeURIComponent(tool)}`);
                }}
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                {tool}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-20 max-w-3xl mx-auto"
        >
          {[
            { value: "200+", label: "Tools Available" },
            { value: "10", label: "Categories" },
            { value: "Free", label: "Most Tools" },
            { value: "AI", label: "Premium Features" }
          ].map((stat, i) => (
            <div key={stat.label} className="text-center p-4">
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
