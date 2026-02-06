import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Menu, X, ChevronDown, User, Crown, Coins } from "lucide-react";
import { categories } from "@/data/toolCategories";
import { useAuth } from "@/contexts/AuthContext";
import { useTokens } from "@/hooks/useTokens";
import toolnixLogo from "@/assets/toolnix-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCategories, setShowCategories] = useState(false);
  const navigate = useNavigate();
  const { user, isPremium } = useAuth();
  const { tokenInfo } = useTokens();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 md:gap-3 group flex-shrink-0">
            <img 
              src={toolnixLogo} 
              alt="Toolnix logo" 
              className="w-7 h-7 md:w-8 md:h-8 rounded-lg object-contain"
              width={32}
              height={32}
            />
            <span 
              className="text-lg md:text-xl font-semibold tracking-tight text-foreground"
              style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif", letterSpacing: "-0.01em" }}
            >
              Toolnix
            </span>
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 200+ tools..."
                className="input-field pl-12 pr-4 w-full"
              />
            </div>
          </form>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/tools" className="text-muted-foreground hover:text-foreground transition-colors">
              All Tools
            </Link>
            <div 
              className="relative"
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                Categories
                <ChevronDown className="w-4 h-4" />
              </button>
              {showCategories && (
                <div className="absolute top-full left-0 mt-2 w-56 rounded-xl bg-card border border-border shadow-xl p-2">
                  {categories.map(category => {
                    const Icon = category.icon;
                    return (
                      <Link
                        key={category.id}
                        to={`/category/${category.id}`}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary transition-colors"
                        onClick={() => setShowCategories(false)}
                      >
                        <div className={`p-1.5 rounded-lg bg-gradient-to-br ${category.color}`}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm">{category.name}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
            <Link to="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
              Blog
            </Link>
            <Link to="/ai-tools" className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <Crown className="w-4 h-4 text-primary" />
              AI Tools
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <Crown className="w-4 h-4" />
              Pricing
            </Link>
            {user ? (
              <>
                {isPremium && (
                  <Link 
                    to="/dashboard" 
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/20 hover:border-primary/40 transition-colors"
                  >
                    <Coins className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{tokenInfo.balance}</span>
                  </Link>
                )}
                <Link to="/profile" className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{isPremium ? 'Premium' : 'Account'}</span>
                </Link>
              </>
            ) : (
              <Link to="/auth" className="btn-primary px-4 py-2 text-sm">
                Sign In
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4"
          >
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tools..."
                  className="input-field pl-12 pr-4 w-full"
                />
              </div>
            </form>
            <nav className="flex flex-col gap-2">
              <Link
                to="/tools"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors"
              >
                All Tools
              </Link>
              <Link
                to="/categories"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors"
              >
                Categories
              </Link>
              <Link
                to="/pricing"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors flex items-center gap-2"
              >
                <Crown className="w-4 h-4" />
                Pricing
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors"
              >
                About
              </Link>
              
              {/* Auth Links */}
              <div className="border-t border-border mt-2 pt-2">
                {user ? (
                  <Link
                    to="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    <span>{isPremium ? 'Premium Account' : 'My Account'}</span>
                    {isPremium && <Crown className="w-3 h-3 text-primary" />}
                  </Link>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setIsMenuOpen(false)}
                    className="btn-primary w-full text-center"
                  >
                    Sign In
                  </Link>
                )}
              </div>
              
              <div className="border-t border-border mt-2 pt-2">
                <p className="px-4 py-2 text-xs text-muted-foreground">Browse by Category:</p>
                {categories.slice(0, 6).map(category => (
                  <Link
                    key={category.id}
                    to={`/category/${category.id}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-sm block"
                  >
                    {category.name}
                  </Link>
                ))}
                <Link
                  to="/categories"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-2 text-primary text-sm block"
                >
                  View All Categories →
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
