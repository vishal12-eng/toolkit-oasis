import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Type, Code, Lock, QrCode, Palette, FileImage, Search, Calculator, RefreshCw, Hash } from "lucide-react";

const popularTools = [
  { name: "Word Counter", desc: "Count words, characters, sentences & paragraphs instantly", path: "/tools/word-counter", icon: Type },
  { name: "JSON Formatter", desc: "Format, validate & beautify JSON data online", path: "/tools/json-formatter", icon: Code },
  { name: "Password Generator", desc: "Generate strong, secure random passwords", path: "/tools/password-generator", icon: Lock },
  { name: "QR Code Generator", desc: "Create QR codes for URLs, text & contacts", path: "/tools/qr-generator", icon: QrCode },
  { name: "Color Picker", desc: "Pick colors & convert between HEX, RGB, HSL", path: "/tools/color-picker", icon: Palette },
  { name: "Image Compressor", desc: "Compress images without losing quality", path: "/tools/image-compressor", icon: FileImage },
  { name: "Meta Tag Generator", desc: "Generate SEO meta tags for your website", path: "/tools/meta-tag-generator", icon: Search },
  { name: "Base64 Encoder", desc: "Encode & decode text or files to Base64", path: "/tools/base64-encode", icon: Hash },
  { name: "PDF Merger", desc: "Merge multiple PDF files into one document", path: "/tools/merge-pdf", icon: FileImage },
  { name: "Unit Converter", desc: "Convert temperature, length, weight & more", path: "/tools/temperature-converter", icon: RefreshCw },
  { name: "Percentage Calculator", desc: "Calculate percentages, discounts & markups", path: "/tools/percentage-calculator", icon: Calculator },
  { name: "Lorem Ipsum Generator", desc: "Generate placeholder text for designs", path: "/tools/lorem-ipsum", icon: Type },
];

const PopularToolsGrid = () => {
  return (
    <section className="py-20 relative" aria-labelledby="popular-tools-heading">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 id="popular-tools-heading" className="section-title">
            Most Used <span className="gradient-text">Free Tools</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Trusted by developers, marketers, students & professionals worldwide — no signup required
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {popularTools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <Link
                  to={tool.path}
                  className="tool-card block h-full group"
                  title={`Use ${tool.name} - Free Online Tool`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium">
                    Use Free Tool <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link to="/tools" className="btn-secondary text-sm">
            Browse All 250+ Tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularToolsGrid;
