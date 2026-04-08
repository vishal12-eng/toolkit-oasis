import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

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
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden" aria-labelledby="hero-heading">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--border)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow"
        style={{ animationDelay: "1s" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* H1 — Primary keyword-focused */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight"
          >
            <span className="gradient-text">Toolnix</span> — 250+ Free
            <br />
            Online Tools for Everyone
          </motion.h1>

          {/* Subtitle — secondary keywords naturally embedded */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Toolnix gives you free access to word counter, JSON formatter, image compressor, PDF merger, password generator, SEO analyzer & 240+ more tools.
            No signup needed — fast, private, and browser-based.
          </motion.p>

          {/* Search */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            onSubmit={handleSearch}
            className="relative w-full max-w-2xl mx-auto mb-12 px-2 sm:px-0"
            role="search"
            aria-label="Search tools"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center bg-card rounded-xl border border-border overflow-hidden">
                <div className="flex items-center flex-1 min-w-0">
                  <Search className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground ml-3 sm:ml-5 flex-shrink-0" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search 250+ free tools..."
                    aria-label="Search for tools"
                    className="flex-1 min-w-0 px-3 sm:px-4 py-4 sm:py-5 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-base sm:text-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary mx-2 mb-2 sm:m-2 px-4 sm:px-6 py-3 flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4 sm:hidden" />
                  <span>Search Tools</span>
                </button>
              </div>
            </div>
          </motion.form>

          {/* Popular Links — real anchor links for SEO */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3"
            aria-label="Popular tools"
          >
            <span className="text-sm text-muted-foreground">Popular:</span>
            {[
              { name: "Word Counter", path: "/tools/word-counter" },
              { name: "JSON Formatter", path: "/tools/json-formatter" },
              { name: "Password Generator", path: "/tools/password-generator" },
              { name: "QR Code Generator", path: "/tools/qr-generator" },
              { name: "Image Compressor", path: "/tools/image-compressor" },
            ].map((tool) => (
              <Link
                key={tool.path}
                to={tool.path}
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                {tool.name}
              </Link>
            ))}
          </motion.nav>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-20 max-w-3xl mx-auto"
          aria-label="Platform statistics"
        >
          {[
            { value: "250+", label: "Free Tools" },
            { value: "10", label: "Categories" },
            { value: "100%", label: "Browser-Based" },
            { value: "0", label: "Signup Required" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4">
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
