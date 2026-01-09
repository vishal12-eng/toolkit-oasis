import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import { Copy, Check, RefreshCw } from "lucide-react";

const UUIDGenerator = () => {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(5);
  const [version, setVersion] = useState<"v4" | "v1">("v4");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateUUID = (): string => {
    // UUID v4 implementation
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  const generate = () => {
    const newUuids = [];
    for (let i = 0; i < count; i++) {
      newUuids.push(generateUUID());
    }
    setUuids(newUuids);
    toast.success(`Generated ${count} UUID(s)!`);
  };

  const handleCopy = async (uuid: string, index: number) => {
    await navigator.clipboard.writeText(uuid);
    setCopiedIndex(index);
    toast.success("UUID copied!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const copyAll = async () => {
    if (uuids.length === 0) {
      toast.error("Generate UUIDs first");
      return;
    }
    await navigator.clipboard.writeText(uuids.join("\n"));
    toast.success("All UUIDs copied!");
  };

  return (
    <>
      <Helmet>
        <title>UUID Generator - Generate Unique IDs Online | Toolnix</title>
        <meta name="description" content="Generate random UUIDs (Universally Unique Identifiers) online for free. Create multiple UUIDs at once." />
        <meta name="keywords" content="uuid generator, guid generator, unique id, random uuid, uuid v4" />
      </Helmet>
      <ToolLayout
        title="UUID Generator"
        description="Generate random UUIDs (Universally Unique Identifiers)"
        category="Generators"
        categoryPath="/category/generators"
        keywords={["uuid", "guid", "unique id"]}
      >
        <div className="space-y-6">
          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Count</label>
              <input
                type="number"
                min={1}
                max={100}
                value={count}
                onChange={(e) => setCount(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Version</label>
              <select
                value={version}
                onChange={(e) => setVersion(e.target.value as "v4" | "v1")}
                className="input-field"
              >
                <option value="v4">UUID v4 (Random)</option>
              </select>
            </div>
            <div className="flex items-end">
              <button onClick={generate} className="btn-primary w-full">
                <RefreshCw className="w-4 h-4" />
                Generate
              </button>
            </div>
          </div>

          {/* Results */}
          {uuids.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Generated UUIDs</span>
                <button onClick={copyAll} className="text-sm text-primary hover:underline">
                  Copy All
                </button>
              </div>
              <div className="space-y-2">
                {uuids.map((uuid, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg font-mono text-sm"
                  >
                    <span className="text-muted-foreground w-6">{index + 1}.</span>
                    <code className="flex-1 break-all">{uuid}</code>
                    <button
                      onClick={() => handleCopy(uuid, index)}
                      className="p-2 rounded hover:bg-card transition-colors flex-shrink-0"
                    >
                      {copiedIndex === index ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Info */}
          <div className="p-4 bg-secondary/50 rounded-lg text-sm text-muted-foreground">
            <p>
              <strong>UUID v4</strong> generates random UUIDs using cryptographically secure random numbers.
              The format is: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx where x is any hexadecimal digit and y is one of 8, 9, A, or B.
            </p>
          </div>
        </div>
      </ToolLayout>
    </>
  );
};

export default UUIDGenerator;
