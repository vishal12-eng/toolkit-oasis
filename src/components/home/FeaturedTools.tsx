import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { tools, getCategoryById } from "@/data/toolCategories";

const featuredToolIds = [
  "word-counter",
  "json-formatter",
  "password-generator",
  "qr-generator",
  "color-picker",
  "base64-encode",
  "meta-tag-generator",
  "temperature-converter"
];

const FeaturedTools = () => {
  const featuredTools = featuredToolIds
    .map(id => tools.find(t => t.id === id))
    .filter(Boolean);

  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-medium">Most Popular</span>
          </div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Tools</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Our most used tools loved by thousands of users worldwide
          </p>
        </motion.div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTools.map((tool, index) => {
            if (!tool) return null;
            const category = getCategoryById(tool.category);
            
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link
                  to={tool.path}
                  className="tool-card block h-full group"
                >
                  {/* Category Badge */}
                  <span className="category-badge text-xs mb-4">
                    {category?.name || tool.category}
                  </span>

                  {/* Content */}
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {tool.description}
                  </p>

                  {/* Arrow */}
                  <div className="flex items-center gap-2 mt-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">Use Tool</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link to="/categories" className="btn-primary">
            Explore All 200+ Tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedTools;
