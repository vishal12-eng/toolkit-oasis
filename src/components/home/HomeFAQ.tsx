import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is Toolnix?",
    a: "Toolnix is a free online platform offering 250+ tools for text editing, image processing, PDF conversion, SEO analysis, developer utilities, math calculators, and more. Most tools are completely free and require no signup."
  },
  {
    q: "Are Toolnix tools free to use?",
    a: "Yes, most Toolnix tools are 100% free to use with no signup required. AI-powered tools like AI Blog Writer and AI Caption Generator require a premium subscription for unlimited access."
  },
  {
    q: "Do I need to create an account to use Toolnix?",
    a: "No account is needed for most tools. You can use text tools, image tools, calculators, converters, and SEO tools instantly. Only AI-powered premium tools require signing up for a premium plan."
  },
  {
    q: "Is my data safe when using Toolnix tools?",
    a: "Yes, most Toolnix tools process data directly in your browser (client-side). Your files and text are never uploaded to our servers, ensuring maximum privacy and security."
  },
  {
    q: "What types of tools does Toolnix offer?",
    a: "Toolnix offers 250+ tools across 10 categories: Text Tools (word counter, case converter), Image Tools (color picker, image compressor), PDF Tools (merge, compress, convert), SEO Tools (meta tag generator, keyword analyzer), Developer Tools (JSON formatter, Base64 encoder), Math & Calculators, Social Media Tools, Unit Converters, Generators (password, QR code, UUID), and AI-Powered Tools."
  },
  {
    q: "Can I use Toolnix on mobile devices?",
    a: "Yes, Toolnix is fully responsive and works on all devices including smartphones, tablets, laptops, and desktops. All tools are optimized for mobile use with touch-friendly interfaces."
  },
  {
    q: "How is Toolnix different from other online tool websites?",
    a: "Toolnix stands out by offering 250+ tools in one place, processing most data client-side for privacy, requiring no signup for free tools, and providing a premium-quality dark UI designed for professionals. We also offer AI-powered tools for advanced content creation."
  },
  {
    q: "What are the most popular tools on Toolnix?",
    a: "Our most popular tools include Word Counter, JSON Formatter, Password Generator, QR Code Generator, Color Picker, Image Compressor, Meta Tag Generator, Base64 Encoder, PDF Merger, and Temperature Converter."
  }
];

const HomeFAQ = () => {
  return (
    <section className="py-20 relative" aria-labelledby="faq-heading">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card/30" />
      <div className="container mx-auto px-4 relative z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 id="faq-heading" className="section-title">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Everything you need to know about Toolnix and our free online tools
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border rounded-xl px-6 bg-card/50 backdrop-blur-sm"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-primary transition-colors py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeFAQ;
