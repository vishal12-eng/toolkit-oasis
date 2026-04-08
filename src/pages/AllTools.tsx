import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { categories, getToolsByCategory } from "@/data/toolCategories";

const AllTools = () => {
  return (
    <>
      <Helmet>
        <title>All 250+ Free Online Tools – Complete Toolnix Directory</title>
        <meta name="description" content="Browse the complete Toolnix directory of 250+ free online tools organized by category. Text, image, PDF, SEO, developer, math, social media, converter & generator tools." />
        <meta name="keywords" content="all tools, tools directory, online utilities, web tools, text tools, image tools, seo tools, developer tools, calculators, converters, generators" />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/tools" />
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
                Toolnix — All 250+ Free Online Tools
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Browse the complete Toolnix collection of 250+ free online tools organized by category.
              </p>
            </motion.div>

            {/* Categories with Tools */}
            <div className="space-y-16">
              {categories.map((category, categoryIndex) => {
                const tools = getToolsByCategory(category.id);
                const CategoryIcon = category.icon;

                return (
                  <motion.section
                    key={category.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: categoryIndex * 0.1 }}
                    id={category.id}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                        <CategoryIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold font-heading">{category.name}</h2>
                        <p className="text-muted-foreground">{tools.length} tools available</p>
                      </div>
                      <Link
                        to={`/category/${category.id}`}
                        className="ml-auto text-primary hover:underline text-sm font-medium"
                      >
                        View all →
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                      {tools.map((tool) => (
                        <Link
                          key={tool.id}
                          to={tool.path}
                          className="p-4 rounded-lg bg-card border border-border/50 hover:border-primary/50 hover:bg-secondary/50 transition-all group"
                        >
                          <span className="font-medium text-sm group-hover:text-primary transition-colors flex items-center gap-2">
                            {tool.name}
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.section>
                );
              })}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default AllTools;
