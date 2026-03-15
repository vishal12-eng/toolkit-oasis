import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { categories, getToolsByCategory } from "@/data/toolCategories";

const Sitemap = () => {
  return (
    <>
      <Helmet>
        <title>Sitemap | Toolnix - All 200+ Free Online Tools</title>
        <meta name="description" content="Complete sitemap of Toolnix. Browse all 200+ free online tools organized by category including text tools, image tools, SEO tools, and more." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/sitemap" />
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">Sitemap</span>
            </nav>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
                Sitemap
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Complete directory of all pages and tools on Toolnix
              </p>
            </motion.div>

            {/* Main Pages */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold font-heading mb-6">Main Pages</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Home", path: "/" },
                  { name: "All Tools", path: "/tools" },
                  { name: "Categories", path: "/categories" },
                  { name: "About", path: "/about" },
                  { name: "Contact", path: "/contact" },
                  { name: "Privacy Policy", path: "/privacy" },
                  { name: "Terms of Service", path: "/terms" }
                ].map(page => (
                  <Link
                    key={page.path}
                    to={page.path}
                    className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors flex items-center justify-between group"
                  >
                    <span className="group-hover:text-primary transition-colors">{page.name}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                  </Link>
                ))}
              </div>
            </motion.section>

            {/* Categories and Tools */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold font-heading mb-6">Tools by Category</h2>
              <div className="space-y-10">
                {categories.map((category, categoryIndex) => {
                  const tools = getToolsByCategory(category.id);
                  const CategoryIcon = category.icon;
                  
                  return (
                    <div key={category.id}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${category.color}`}>
                          <CategoryIcon className="w-5 h-5 text-white" />
                        </div>
                        <Link 
                          to={`/category/${category.id}`}
                          className="text-xl font-semibold hover:text-primary transition-colors"
                        >
                          {category.name}
                        </Link>
                        <span className="text-sm text-muted-foreground">({tools.length} tools)</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 pl-11">
                        {tools.map(tool => (
                          <Link
                            key={tool.id}
                            to={tool.path}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                          >
                            {tool.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Sitemap;
