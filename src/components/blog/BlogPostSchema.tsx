import { Helmet } from "react-helmet-async";
import { BlogPost } from "@/data/blogPosts";
import { categories } from "@/data/toolCategories";

interface BlogPostSchemaProps {
  post: BlogPost;
}

const BlogPostSchema = ({ post }: BlogPostSchemaProps) => {
  const category = categories.find(c => c.id === post.category);
  const baseUrl = "https://toolnix.scalestacktechnologies.online";

  // Article schema for blog post
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "author": {
      "@type": "Organization",
      "name": post.author,
      "url": baseUrl
    },
    "publisher": {
      "@type": "Organization",
      "name": "Toolnix",
      "url": baseUrl,
      "logo": {
        "@type": "ImageObject",
        "url": `${baseUrl}/og-image.png`
      }
    },
    "datePublished": post.publishedAt,
    "dateModified": post.publishedAt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`
    },
    "url": `${baseUrl}/blog/${post.slug}`,
    "keywords": post.tags.join(", "),
    "articleSection": category?.name || post.category,
    "inLanguage": "en-US"
  };

  // Breadcrumb schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${baseUrl}/blog`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `${baseUrl}/blog/${post.slug}`
      }
    ]
  };

  // FAQ schema if post contains Q&A style content
  const hasFAQContent = post.content.includes("###") && 
    (post.content.includes("?") || post.content.includes("How to"));

  const faqSchema = hasFAQContent ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": extractFAQs(post.content).slice(0, 5)
  } : null;

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(articleSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}
    </Helmet>
  );
};

// Helper function to extract FAQ-style content from blog post
function extractFAQs(content: string): Array<{ "@type": string; name: string; acceptedAnswer: { "@type": string; text: string } }> {
  const faqs: Array<{ "@type": string; name: string; acceptedAnswer: { "@type": string; text: string } }> = [];
  const lines = content.split('\n');
  
  let currentQuestion = '';
  let currentAnswer = '';
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Check for heading that looks like a question
    if (line.startsWith('### ') && (line.includes('?') || line.toLowerCase().includes('how'))) {
      // Save previous Q&A if exists
      if (currentQuestion && currentAnswer) {
        faqs.push({
          "@type": "Question",
          "name": currentQuestion,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": currentAnswer.trim()
          }
        });
      }
      
      currentQuestion = line.replace('### ', '').replace('?', '').trim() + '?';
      currentAnswer = '';
    } else if (currentQuestion && line && !line.startsWith('#')) {
      // Accumulate answer text (skip empty lines and other headings)
      currentAnswer += ' ' + line.replace(/[*`]/g, '');
    }
  }
  
  // Don't forget the last Q&A
  if (currentQuestion && currentAnswer) {
    faqs.push({
      "@type": "Question",
      "name": currentQuestion,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": currentAnswer.trim()
      }
    });
  }
  
  return faqs;
}

export default BlogPostSchema;
