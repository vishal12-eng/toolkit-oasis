import { Link } from "react-router-dom";
import { Zap, Github, Twitter, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary to-accent">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold font-heading">
                <span className="gradient-text">Tool</span>
                <span className="text-foreground">Hub</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              200+ free online tools for developers, marketers, and everyone. No signup required.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/categories" className="text-muted-foreground hover:text-primary transition-colors">All Categories</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h3 className="font-semibold mb-4">Popular Tools</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/tools/word-counter" className="text-muted-foreground hover:text-primary transition-colors">Word Counter</Link></li>
              <li><Link to="/tools/json-formatter" className="text-muted-foreground hover:text-primary transition-colors">JSON Formatter</Link></li>
              <li><Link to="/tools/password-generator" className="text-muted-foreground hover:text-primary transition-colors">Password Generator</Link></li>
              <li><Link to="/tools/qr-generator" className="text-muted-foreground hover:text-primary transition-colors">QR Code Generator</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/category/text" className="text-muted-foreground hover:text-primary transition-colors">Text Tools</Link></li>
              <li><Link to="/category/developer" className="text-muted-foreground hover:text-primary transition-colors">Developer Tools</Link></li>
              <li><Link to="/category/generators" className="text-muted-foreground hover:text-primary transition-colors">Generators</Link></li>
              <li><Link to="/category/converters" className="text-muted-foreground hover:text-primary transition-colors">Converters</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} ToolHub. All rights reserved. Free online tools for everyone.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
