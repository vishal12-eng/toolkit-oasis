import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { blogPosts } from "@/data/blogPosts";
import { categories } from "@/data/toolCategories";

const Blog = () => {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Toolnix Blog",
    "description": "Tutorials, guides, and tips for using free online tools. Learn about text manipulation, image editing, SEO optimization, and developer utilities.",
    "url": "https://toolnix.scalestacktechnologies.online/blog",
    "publisher": {
      "@type": "Organization",
      "name": "Toolnix",
      "url": "https://toolnix.scalestacktechnologies.online"
    }
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category?.name || categoryId;
  };

  return (
    <>
      <Helmet>
        <title>Blog - Tutorials & Guides | Toolnix - Free Online Tools</title>
        <meta name="description" content="Learn how to use 200+ free online tools effectively. Tutorials on text manipulation, JSON formatting, SEO optimization, image editing, and more. No signup required." />
        <meta name="keywords" content="toolnix blog, online tools tutorials, free tools guide, json formatter tutorial, word counter guide, seo tools tips" />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/blog" />
        <meta property="og:title" content="Toolnix Blog - Tutorials & Guides for Free Online Tools" />
        <meta property="og:description" content="Learn how to use 200+ free online tools effectively. Tutorials, tips, and guides for developers, marketers, and content creators." />
        <meta property="og:url" content="https://toolnix.scalestacktechnologies.online/blog" />
        <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">Blog</span>
            </nav>

            {/* Hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
                <span className="gradient-text">Toolnix</span> Blog
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Tutorials, guides, and tips for using our free online tools. 
                Learn to work smarter with step-by-step instructions and best practices.
              </p>
            </motion.div>

            {/* Featured Post */}
            {blogPosts.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-16"
              >
                <Link 
                  to={`/blog/${blogPosts[0].slug}`}
                  className="block group"
                >
                  <div className="relative p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 hover:border-primary/40 transition-all">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
                      Featured
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold font-heading mb-4 group-hover:text-primary transition-colors">
                      {blogPosts[0].title}
                    </h2>
                    <p className="text-muted-foreground mb-6 max-w-3xl">
                      {blogPosts[0].excerpt}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(blogPosts[0].publishedAt).toLocaleDateString('en-US', { 
                          month: 'long', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {blogPosts[0].readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="w-4 h-4" />
                        {getCategoryName(blogPosts[0].category)}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.section>
            )}

            {/* All Posts Grid */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold font-heading mb-8">All Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogPosts.map((post, index) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="group"
                  >
                    <motion.article
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="h-full p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all"
                    >
                      <span className="inline-block px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground mb-3">
                        {getCategoryName(post.category)}
                      </span>
                      <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.publishedAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                    </motion.article>
                  </Link>
                ))}
              </div>
            </motion.section>

            {/* CTA */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-20 text-center"
            >
              <div className="p-8 rounded-2xl bg-secondary/50 border border-border">
                <h2 className="text-2xl font-bold font-heading mb-4">
                  Ready to Try Our Tools?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Access 200+ free online tools with no signup required.
                </p>
                <Link to="/tools" className="btn-primary inline-flex items-center gap-2">
                  Browse All Tools
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.section>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Blog;
