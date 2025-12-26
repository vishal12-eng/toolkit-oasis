import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Search as SearchIcon, ArrowRight, Filter } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { searchTools, categories, tools as allTools, getCategoryById } from "@/data/toolCategories";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const results = useMemo(() => {
    let filtered = query ? searchTools(query) : allTools;
    if (selectedCategory) {
      filtered = filtered.filter(tool => tool.category === selectedCategory);
    }
    return filtered;
  }, [query, selectedCategory]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  return (
    <>
      <Helmet>
        <title>{query ? `Search: ${query} - ToolBox Pro` : "Search All Tools - ToolBox Pro"}</title>
        <meta name="description" content="Search through 200+ free online tools. Find the perfect tool for text conversion, image editing, SEO, development, and more." />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
                Search Tools
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Find the perfect tool from our collection of {allTools.length}+ utilities
              </p>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search for any tool..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-12 pr-24 h-14 text-lg bg-secondary border-border/50"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Search
                </button>
              </form>
            </motion.div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge
                variant={selectedCategory === null ? "default" : "secondary"}
                className="cursor-pointer px-4 py-2"
                onClick={() => setSelectedCategory(null)}
              >
                All Tools ({allTools.length})
              </Badge>
              {categories.map(cat => {
                const count = allTools.filter(t => t.category === cat.id).length;
                return (
                  <Badge
                    key={cat.id}
                    variant={selectedCategory === cat.id ? "default" : "secondary"}
                    className="cursor-pointer px-4 py-2"
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.name} ({count})
                  </Badge>
                );
              })}
            </div>

            {/* Results Count */}
            <div className="text-center mb-8">
              <p className="text-muted-foreground">
                {results.length} {results.length === 1 ? "tool" : "tools"} found
                {query && ` for "${query}"`}
                {selectedCategory && ` in ${getCategoryById(selectedCategory)?.name}`}
              </p>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {results.map((tool, index) => {
                const category = getCategoryById(tool.category);
                return (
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
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${category?.color} text-white`}>
                          {category?.name}
                        </span>
                      </div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 flex items-center gap-2">
                        {tool.name}
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {tool.description}
                      </p>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {results.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No tools found matching your search.</p>
                <button
                  onClick={() => { setQuery(""); setSelectedCategory(null); }}
                  className="text-primary hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Search;
