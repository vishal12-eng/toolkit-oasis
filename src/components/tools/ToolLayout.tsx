import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Share2, Star, Copy } from "lucide-react";
import { toast } from "sonner";

interface ToolLayoutProps {
  title: string;
  description: string;
  category: string;
  categoryPath: string;
  keywords?: string[];
  children: ReactNode;
}

const ToolLayout = ({ 
  title, 
  description, 
  category, 
  categoryPath,
  keywords = [],
  children 
}: ToolLayoutProps) => {
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    } catch {
      toast.error("Failed to copy link");
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-sm text-muted-foreground mb-6"
        >
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to={categoryPath} className="hover:text-primary transition-colors">{category}</Link>
          <span>/</span>
          <span className="text-foreground">{title}</span>
        </motion.nav>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold font-heading mb-3">
                {title}
              </h1>
              <p className="text-lg text-muted-foreground">{description}</p>
            </div>
            <button
              onClick={handleShare}
              className="flex-shrink-0 p-3 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
              title="Share this tool"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Keywords */}
          {keywords.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {keywords.map(keyword => (
                <span key={keyword} className="px-3 py-1 rounded-full bg-secondary text-xs text-muted-foreground">
                  {keyword}
                </span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Tool Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="tool-card mb-8"
        >
          {children}
        </motion.div>

        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Link 
            to={categoryPath}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {category}
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ToolLayout;
