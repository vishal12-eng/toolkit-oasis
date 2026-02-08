import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Code } from "lucide-react";
import { toast } from "sonner";

const JsonSchemaGenerator = () => {
  const [input, setInput] = useState('{\n  "name": "John",\n  "age": 30,\n  "email": "john@example.com",\n  "active": true\n}');
  const [schema, setSchema] = useState("");

  const generateType = (val: any): any => {
    if (val === null) return { type: "null" };
    if (Array.isArray(val)) { return { type: "array", items: val.length > 0 ? generateType(val[0]) : {} }; }
    if (typeof val === "object") {
      const properties: any = {}; const required: string[] = [];
      for (const [k, v] of Object.entries(val)) { properties[k] = generateType(v); required.push(k); }
      return { type: "object", properties, required };
    }
    return { type: typeof val };
  };

  const generate = () => {
    try {
      const parsed = JSON.parse(input);
      const s = { $schema: "http://json-schema.org/draft-07/schema#", ...generateType(parsed) };
      setSchema(JSON.stringify(s, null, 2));
    } catch { toast.error("Invalid JSON input"); }
  };

  return (
    <ToolLayout title="JSON Schema Generator" description="Generate JSON Schema from sample JSON data automatically" category="Developer Tools" categoryPath="/category/developer" keywords={["json schema", "schema generator", "api validation", "json validation"]} faqs={[
      { question: "What is JSON Schema?", answer: "JSON Schema is a vocabulary that allows you to annotate and validate JSON documents. It describes the structure, data types, and constraints of your JSON data, making it useful for API documentation and data validation." },
      { question: "Why do I need JSON Schema?", answer: "JSON Schema helps validate API requests/responses, generate documentation, create form validation rules, and ensure data consistency across systems. It's essential for robust API development." },
      { question: "What JSON Schema draft does this use?", answer: "This tool generates schemas following the Draft-07 specification, which is the most widely supported version. It includes $schema, type, properties, and required fields." },
      { question: "Can it handle nested objects and arrays?", answer: "Yes, the generator recursively analyzes nested objects and arrays, creating proper schema definitions for each level including items schemas for array elements." },
      { question: "How accurate is the generated schema?", answer: "The schema accurately captures types and structure from your sample data. For production use, you may want to add additional constraints like minLength, maximum, pattern, or enum values." }
    ]} howItWorks={[
      { step: 1, title: "Paste Sample JSON", description: "Enter a sample JSON object that represents the data structure you want to validate." },
      { step: 2, title: "Generate Schema", description: "Click Generate to create a JSON Schema with types, required fields, and nested structure definitions." },
      { step: 3, title: "Copy & Integrate", description: "Copy the generated schema for use in API validators, form generators, or documentation tools." }
    ]}>
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2"><label className="text-sm font-medium flex items-center gap-2"><Code className="w-4 h-4" />Sample JSON</label><Textarea value={input} onChange={(e) => setInput(e.target.value)} rows={14} className="font-mono text-sm" /></div>
          <div className="space-y-2"><label className="text-sm font-medium">Generated Schema</label><Textarea value={schema} readOnly rows={14} className="font-mono text-sm" /></div>
        </div>
        <div className="flex gap-3">
          <Button onClick={generate} className="btn-primary">Generate Schema</Button>
          {schema && <Button variant="outline" onClick={() => { navigator.clipboard.writeText(schema); toast.success("Copied!"); }}><Copy className="w-4 h-4 mr-2" />Copy</Button>}
        </div>
      </div>
    </ToolLayout>
  );
};

export default JsonSchemaGenerator;
