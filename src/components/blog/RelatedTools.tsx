import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { tools } from "@/data/toolCategories";
import { BlogPost } from "@/data/blogPosts";

interface RelatedToolsProps {
  post: BlogPost;
  maxTools?: number;
}

// Map blog categories to relevant tools by matching keywords
const getRelatedToolsForPost = (post: BlogPost, maxTools: number = 4) => {
  const categoryTools = tools.filter(t => t.category === post.category);
  
  // Score tools by keyword relevance to blog post
  const scoredTools = categoryTools.map(tool => {
    let score = 0;
    const postText = `${post.title} ${post.excerpt} ${post.tags.join(' ')}`.toLowerCase();
    
    // Match tool name
    if (postText.includes(tool.name.toLowerCase())) score += 10;
    
    // Match tool keywords
    tool.keywords.forEach(keyword => {
      if (postText.includes(keyword.toLowerCase())) score += 3;
    });
    
    // Match tool id
    if (postText.includes(tool.id.toLowerCase().replace(/-/g, ' '))) score += 5;
    
    return { tool, score };
  });

  // Sort by score and return top matches
  return scoredTools
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxTools)
    .map(({ tool }) => tool);
};

const RelatedTools = ({ post, maxTools = 4 }: RelatedToolsProps) => {
  const relatedTools = getRelatedToolsForPost(post, maxTools);

  if (relatedTools.length === 0) {
    // Fallback to category tools if no keyword matches
    const fallbackTools = tools.filter(t => t.category === post.category).slice(0, maxTools);
    if (fallbackTools.length === 0) return null;
    
    return (
      <section className="mb-12">
        <h2 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-primary rounded-full" />
          Try These Related Tools
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fallbackTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
        <span className="w-1 h-6 bg-primary rounded-full" />
        Try These Related Tools
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {relatedTools.map(tool => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  );
};

const ToolCard = ({ tool }: { tool: typeof tools[0] }) => (
  <Link
    to={tool.path}
    className="group p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
  >
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <h3 className="font-medium group-hover:text-primary transition-colors mb-1">
          {tool.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {tool.description}
        </p>
      </div>
      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 ml-2 mt-1" />
    </div>
    {tool.isPremium && (
      <span className="inline-block mt-2 px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
        Premium
      </span>
    )}
  </Link>
);

export default RelatedTools;
