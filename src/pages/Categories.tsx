import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { categories, getToolsByCategory } from "@/data/toolCategories";

const Categories = () => {
  // JSON-LD Schema
  const categoriesSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "All Tool Categories - Toolnix",
    "description": "Browse all tool categories on Toolnix including text tools, image tools, SEO tools, developer tools, and more.",
    "url": "https://toolnix.scalestacktechnologies.online/categories",
    "hasPart": categories.map(cat => ({
      "@type": "CollectionPage",
      "name": cat.name,
      "description": cat.description,
      "url": `https://toolnix.scalestacktechnologies.online/category/${cat.id}`
    }))
  };

  return (
    <>
      <Helmet>
        <title>Toolnix Tool Categories – 250+ Free Online Tools by Category</title>
        <meta name="description" content="Browse all Toolnix tool categories. Explore 250+ free text tools, image editors, SEO utilities, developer tools, calculators, converters, and generators." />
        <meta name="keywords" content="tool categories, text tools, image tools, seo tools, developer tools, calculators, converters, generators, free online tools" />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/categories" />
        <script type="application/ld+json">{JSON.stringify(categoriesSchema)}</script>
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">Categories</span>
            </nav>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
                Toolnix Tool Categories
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Explore the complete Toolnix collection of 250+ free online tools organized into {categories.length} categories
              </p>
            </motion.div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categories.map((category, index) => {
                const tools = getToolsByCategory(category.id);
                const CategoryIcon = category.icon;
                
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={`/category/${category.id}`}
                      className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all group h-full"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-4 rounded-xl bg-gradient-to-br ${category.color} flex-shrink-0`}>
                          <CategoryIcon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h2 className="text-xl font-bold group-hover:text-primary transition-colors">
                              {category.name}
                            </h2>
                            <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-primary" />
                          </div>
                          <p className="text-muted-foreground mb-4">{category.description}</p>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                              {tools.length} tools
                            </span>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {tools.slice(0, 4).map(tool => (
                              <span key={tool.id} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">
                                {tool.name}
                              </span>
                            ))}
                            {tools.length > 4 && (
                              <span className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">
                                +{tools.length - 4} more
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-16 text-center"
            >
              <p className="text-muted-foreground mb-4">
                Can't find what you're looking for?
              </p>
              <Link to="/tools" className="btn-primary inline-flex">
                View All Tools
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Categories;
