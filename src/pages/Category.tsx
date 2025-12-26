import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { useState, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { getCategoryById, getToolsByCategory, categories } from "@/data/toolCategories";
import { Input } from "@/components/ui/input";

const Category = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchQuery, setSearchQuery] = useState("");
  
  const category = getCategoryById(categoryId || "");
  const tools = getToolsByCategory(categoryId || "");
  
  const filteredTools = useMemo(() => {
    if (!searchQuery) return tools;
    const query = searchQuery.toLowerCase();
    return tools.filter(tool => 
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.keywords.some(k => k.includes(query))
    );
  }, [tools, searchQuery]);

  if (!category) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
          <p className="text-muted-foreground mb-8">The category you're looking for doesn't exist.</p>
          <Link to="/" className="text-primary hover:underline">Go back home</Link>
        </div>
      </Layout>
    );
  }

  const CategoryIcon = category.icon;

  return (
    <>
      <Helmet>
        <title>{category.name} - Free Online {category.name} | ToolBox Pro</title>
        <meta name="description" content={`${category.description}. Access ${tools.length}+ free ${category.name.toLowerCase()} including ${tools.slice(0, 5).map(t => t.name).join(', ')} and more.`} />
        <meta name="keywords" content={`${category.name.toLowerCase()}, ${tools.slice(0, 10).map(t => t.keywords.join(', ')).join(', ')}`} />
        <link rel="canonical" href={`https://toolboxpro.com/category/${categoryId}`} />
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">{category.name}</span>
            </nav>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${category.color} mb-6`}>
                <CategoryIcon className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
                {category.name}
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                {category.description}. Access {tools.length}+ free tools.
              </p>
              
              {/* Search */}
              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={`Search ${category.name.toLowerCase()}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-secondary border-border/50"
                />
              </div>
            </motion.div>

            {/* Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredTools.map((tool, index) => (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <Link
                    to={tool.path}
                    className="block p-5 rounded-xl bg-card border border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group h-full"
                  >
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 flex items-center gap-2">
                      {tool.name}
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {tool.description}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>

            {filteredTools.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No tools found matching "{searchQuery}"</p>
              </div>
            )}

            {/* Other Categories */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold font-heading mb-6">Explore Other Categories</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.filter(c => c.id !== categoryId).slice(0, 4).map(cat => {
                  const Icon = cat.icon;
                  return (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.id}`}
                      className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors flex items-center gap-3"
                    >
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${cat.color}`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-medium text-sm">{cat.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Category;
