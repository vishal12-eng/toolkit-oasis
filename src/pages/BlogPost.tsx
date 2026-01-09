import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Calendar, Clock, Tag, ArrowLeft, ArrowRight, Share2 } from "lucide-react";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import { getBlogPostBySlug, getRelatedPosts } from "@/data/blogPosts";
import { categories, tools } from "@/data/toolCategories";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = getRelatedPosts(post.slug, 3);
  const categoryTools = tools.filter(t => t.category === post.category).slice(0, 4);
  const category = categories.find(c => c.id === post.category);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "author": {
      "@type": "Organization",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Toolnix",
      "url": "https://www.toolnix.publicvm.com"
    },
    "datePublished": post.publishedAt,
    "url": `https://www.toolnix.publicvm.com/blog/${post.slug}`
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.toolnix.publicvm.com" },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.toolnix.publicvm.com/blog" },
      { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://www.toolnix.publicvm.com/blog/${post.slug}` }
    ]
  };

  // Simple markdown-like content rendering
  const renderContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold mt-8 mb-4">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-semibold mt-6 mb-3">{line.replace('### ', '')}</h3>;
        }
        if (line.startsWith('- **')) {
          const match = line.match(/- \*\*(.+?)\*\*: (.+)/);
          if (match) {
            return (
              <li key={index} className="ml-4 mb-2">
                <strong>{match[1]}</strong>: {match[2]}
              </li>
            );
          }
        }
        if (line.startsWith('- ')) {
          return <li key={index} className="ml-4 mb-2">{line.replace('- ', '')}</li>;
        }
        if (line.startsWith('✅ ') || line.startsWith('❌ ')) {
          return <p key={index} className="mb-2">{line}</p>;
        }
        if (line.startsWith('```')) {
          return null; // Skip code block markers
        }
        if (line.startsWith('|')) {
          return null; // Skip table formatting for simplicity
        }
        if (line.startsWith('1. ') || line.match(/^\d+\. /)) {
          return <li key={index} className="ml-4 mb-2 list-decimal">{line.replace(/^\d+\. /, '')}</li>;
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        if (line.startsWith('`') && line.endsWith('`')) {
          return <code key={index} className="px-2 py-1 bg-secondary rounded text-sm">{line.replace(/`/g, '')}</code>;
        }
        return <p key={index} className="mb-4 text-muted-foreground leading-relaxed">{line}</p>;
      });
  };

  return (
    <>
      <Helmet>
        <title>{post.title} | Toolnix Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta name="keywords" content={post.tags.join(", ")} />
        <link rel="canonical" href={`https://www.toolnix.publicvm.com/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:url" content={`https://www.toolnix.publicvm.com/blog/${post.slug}`} />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Breadcrumb */}
            <motion.nav
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
            >
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-foreground line-clamp-1">{post.title}</span>
            </motion.nav>

            {/* Article Header */}
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-4">
                <Link 
                  to={`/category/${post.category}`}
                  className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                >
                  {category?.name || post.category}
                </Link>
                <span className="text-muted-foreground text-sm">{post.readTime}</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6">
                {post.title}
              </h1>
              
              <p className="text-xl text-muted-foreground mb-6">
                {post.excerpt}
              </p>
              
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.publishedAt).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                  <span>By {post.author}</span>
                </div>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-sm"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </motion.header>

            {/* Article Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="prose prose-invert max-w-none mb-12"
            >
              {renderContent(post.content)}
            </motion.article>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-2 mb-12 pb-12 border-b border-border"
            >
              <Tag className="w-4 h-4 text-muted-foreground" />
              {post.tags.map(tag => (
                <span 
                  key={tag}
                  className="px-3 py-1 rounded-full bg-secondary text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Related Tools */}
            {categoryTools.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-12"
              >
                <h2 className="text-xl font-bold font-heading mb-6">Try These Related Tools</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categoryTools.map(tool => (
                    <Link
                      key={tool.id}
                      to={tool.path}
                      className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all group"
                    >
                      <h3 className="font-medium group-hover:text-primary transition-colors mb-1">
                        {tool.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {tool.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-12"
              >
                <h2 className="text-xl font-bold font-heading mb-6">Related Articles</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedPosts.map(relatedPost => (
                    <Link
                      key={relatedPost.id}
                      to={`/blog/${relatedPost.slug}`}
                      className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all group"
                    >
                      <h3 className="font-medium group-hover:text-primary transition-colors mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {relatedPost.readTime}
                      </span>
                    </Link>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-between items-center"
            >
              <Link 
                to="/blog"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
              <Link 
                to="/tools"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                Browse All Tools
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default BlogPost;
