import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy } from "lucide-react";
import { toast } from "sonner";

const SchemaGenerator = () => {
  const [schemaType, setSchemaType] = useState("Article");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    url: "",
    image: "",
    author: "",
    datePublished: "",
    price: "",
    currency: "USD",
    brand: "",
    rating: "",
    ratingCount: "",
  });
  const [output, setOutput] = useState("");

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateSchema = () => {
    let schema: any = {
      "@context": "https://schema.org",
      "@type": schemaType,
    };

    switch (schemaType) {
      case "Article":
        schema = {
          ...schema,
          headline: formData.name,
          description: formData.description,
          image: formData.image,
          author: { "@type": "Person", name: formData.author },
          datePublished: formData.datePublished,
          mainEntityOfPage: formData.url,
        };
        break;
      case "Product":
        schema = {
          ...schema,
          name: formData.name,
          description: formData.description,
          image: formData.image,
          brand: { "@type": "Brand", name: formData.brand },
          offers: {
            "@type": "Offer",
            price: formData.price,
            priceCurrency: formData.currency,
          },
        };
        if (formData.rating) {
          schema.aggregateRating = {
            "@type": "AggregateRating",
            ratingValue: formData.rating,
            reviewCount: formData.ratingCount,
          };
        }
        break;
      case "LocalBusiness":
        schema = {
          ...schema,
          name: formData.name,
          description: formData.description,
          image: formData.image,
          url: formData.url,
        };
        break;
      case "Organization":
        schema = {
          ...schema,
          name: formData.name,
          description: formData.description,
          logo: formData.image,
          url: formData.url,
        };
        break;
    }

    setOutput(`<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <ToolLayout
      title="Schema Markup Generator"
      description="Generate JSON-LD structured data for better SEO and rich snippets"
      category="SEO Tools"
      categoryPath="/category/seo"
      keywords={["schema", "json-ld", "structured data", "rich snippets", "seo"]}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Schema Type</label>
          <Select value={schemaType} onValueChange={setSchemaType}>
            <SelectTrigger className="bg-secondary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Article">Article</SelectItem>
              <SelectItem value="Product">Product</SelectItem>
              <SelectItem value="LocalBusiness">Local Business</SelectItem>
              <SelectItem value="Organization">Organization</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              {schemaType === "Article" ? "Headline" : "Name"}
            </label>
            <Input
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="bg-secondary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">URL</label>
            <Input
              value={formData.url}
              onChange={(e) => handleChange("url", e.target.value)}
              className="bg-secondary"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <Textarea
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={3}
            className="bg-secondary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Image URL</label>
          <Input
            value={formData.image}
            onChange={(e) => handleChange("image", e.target.value)}
            className="bg-secondary"
          />
        </div>

        {schemaType === "Article" && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Author</label>
              <Input
                value={formData.author}
                onChange={(e) => handleChange("author", e.target.value)}
                className="bg-secondary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Date Published</label>
              <Input
                type="date"
                value={formData.datePublished}
                onChange={(e) => handleChange("datePublished", e.target.value)}
                className="bg-secondary"
              />
            </div>
          </div>
        )}

        {schemaType === "Product" && (
          <>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Price</label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  className="bg-secondary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Currency</label>
                <Select value={formData.currency} onValueChange={(v) => handleChange("currency", v)}>
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                    <SelectItem value="INR">INR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Brand</label>
                <Input
                  value={formData.brand}
                  onChange={(e) => handleChange("brand", e.target.value)}
                  className="bg-secondary"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Rating (1-5)</label>
                <Input
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  value={formData.rating}
                  onChange={(e) => handleChange("rating", e.target.value)}
                  className="bg-secondary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Review Count</label>
                <Input
                  type="number"
                  value={formData.ratingCount}
                  onChange={(e) => handleChange("ratingCount", e.target.value)}
                  className="bg-secondary"
                />
              </div>
            </div>
          </>
        )}
        
        <Button onClick={generateSchema} className="w-full">
          Generate Schema Markup
        </Button>

        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">JSON-LD Schema</label>
              <Button size="sm" variant="ghost" onClick={copyToClipboard}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <Textarea
              value={output}
              readOnly
              rows={15}
              className="bg-secondary font-mono text-sm"
            />
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default SchemaGenerator;
