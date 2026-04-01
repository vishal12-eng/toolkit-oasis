import { motion } from "framer-motion";
import { Search, MousePointerClick, Download } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "1",
    title: "Find Your Tool",
    description: "Search or browse 250+ tools across 10 categories — text, image, PDF, SEO, developer, math, and more."
  },
  {
    icon: MousePointerClick,
    step: "2",
    title: "Use It Instantly",
    description: "No signup, no downloads. Paste your text, upload your file, or enter your data — results appear in seconds."
  },
  {
    icon: Download,
    step: "3",
    title: "Copy or Download",
    description: "Copy results to clipboard, download converted files, or share directly. Your data stays private in your browser."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-card/30 relative" aria-labelledby="how-it-works-heading">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 id="how-it-works-heading" className="section-title">
            How <span className="gradient-text">Toolnix</span> Works
          </h2>
          <p className="section-subtitle mx-auto">
            Use any free online tool in three simple steps — no installation or account needed
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 relative">
                  <Icon className="w-7 h-7 text-primary" />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {s.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
