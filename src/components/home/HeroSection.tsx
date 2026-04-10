import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Zap, Shield, Sparkles } from "lucide-react";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  };

  return (
    <section
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Deep Cinematic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />

      {/* Animated Mesh Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse at center, black 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Dramatic Glow Orbs */}
      <motion.div
        className="absolute top-[15%] left-[10%] w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[10%] right-[15%] w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px]"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      <motion.div
        className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[180px]"
        animate={{
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl mx-auto"
        >
          {/* Brand Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              250+ Free Online Tools
            </span>
          </motion.div>

          {/* H1 — Primary keyword-focused with dramatic typography */}
          <motion.h1
            id="hero-heading"
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-heading mb-6 leading-[0.95] tracking-tight"
          >
            <span className="block mb-2">
              <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                Toolnix
              </span>
            </span>
            <span className="block text-foreground">
              250+ Free Tools
            </span>
            <span className="block text-muted-foreground">
              For Everyone
            </span>
          </motion.h1>

          {/* Subtitle — enhanced with better spacing and typography */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Toolnix gives you free access to{" "}
            <span className="text-foreground font-medium">word counter</span>,{" "}
            <span className="text-foreground font-medium">JSON formatter</span>,{" "}
            <span className="text-foreground font-medium">image compressor</span>,{" "}
            <span className="text-foreground font-medium">PDF merger</span>,{" "}
            <span className="text-foreground font-medium">password generator</span>,{" "}
            <span className="text-foreground font-medium">SEO analyzer</span> & 240+ more tools.
            <span className="block mt-2 text-primary font-medium">
              No signup needed — fast, private, and browser-based.
            </span>
          </motion.p>

          {/* Enhanced Search Bar — More premium, futuristic */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSearch}
            className="relative w-full max-w-3xl mx-auto mb-10 px-2 sm:px-0"
            role="search"
            aria-label="Search tools"
          >
            <div
              className={`relative group transition-all duration-500 ${
                isSearchFocused ? "scale-[1.02]" : "scale-100"
              }`}
            >
              {/* Animated Glow Border */}
              <div
                className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-primary via-accent to-primary blur-lg transition-all duration-500 ${
                  isSearchFocused ? "opacity-60" : "opacity-40 group-hover:opacity-50"
                }`}
              />

              {/* Search Container */}
              <div className="relative flex items-center bg-card/80 backdrop-blur-xl rounded-2xl border border-border/50 overflow-hidden shadow-2xl">
                <div className="flex items-center flex-1 min-w-0 pl-5 sm:pl-6">
                  <Search
                    className={`w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 transition-colors duration-300 ${
                      isSearchFocused ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    placeholder="Search 250+ free tools..."
                    aria-label="Search for tools"
                    className="flex-1 min-w-0 px-4 py-5 sm:py-6 bg-transparent text-foreground placeholder:text-muted-foreground/60 focus:outline-none text-base sm:text-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="hidden sm:flex btn-primary m-2 px-6 py-3 items-center gap-2 font-medium"
                >
                  <span>Search Tools</span>
                </button>
              </div>

              {/* Mobile Search Button */}
              <button
                type="submit"
                className="sm:hidden absolute right-2 top-1/2 -translate-y-1/2 p-3 text-primary"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </motion.form>

          {/* Trust Badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-12"
          >
            {[
              { icon: Zap, text: "Instant Access" },
              { icon: Shield, text: "100% Private" },
              { icon: Sparkles, text: "Free Forever" },
            ].map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <badge.icon className="w-4 h-4 text-primary" />
                <span>{badge.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Popular Links — enhanced styling */}
          <motion.nav
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 sm:gap-4"
            aria-label="Popular tools"
          >
            <span className="text-sm text-muted-foreground/70 self-center">Popular:</span>
            {[
              { name: "Word Counter", path: "/tools/word-counter" },
              { name: "JSON Formatter", path: "/tools/json-formatter" },
              { name: "Password Generator", path: "/tools/password-generator" },
              { name: "QR Code Generator", path: "/tools/qr-generator" },
              { name: "Image Compressor", path: "/tools/image-compressor" },
            ].map((tool, index) => (
              <motion.div
                key={tool.path}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={tool.path}
                  className="text-sm px-4 py-2 rounded-full bg-card/50 hover:bg-primary/10 border border-border/50 hover:border-primary/30 text-muted-foreground hover:text-primary transition-all duration-300"
                >
                  {tool.name}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        </motion.div>

        {/* Enhanced Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="mt-24 sm:mt-32"
        >
          <div className="relative max-w-4xl mx-auto">
            {/* Stats Container with Glassmorphism */}
            <div className="relative bg-card/30 backdrop-blur-xl rounded-3xl border border-border/30 p-6 sm:p-8">
              {/* Subtle Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent rounded-3xl" />

              <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                {[
                  { value: "250+", label: "Free Tools" },
                  { value: "10", label: "Categories" },
                  { value: "100%", label: "Browser-Based" },
                  { value: "0", label: "Signup Required" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 1.4 + index * 0.1,
                      duration: 0.5,
                      ease: "easeOut",
                    }}
                    className="text-center group"
                  >
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform duration-300">
                      {stat.value}
                    </div>
                    <div className="text-sm sm:text-base text-muted-foreground font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
