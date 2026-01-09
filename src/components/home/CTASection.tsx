import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Try Free Tools Now</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">
            Ready to Boost Your{" "}
            <span className="gradient-text">Productivity</span>?
          </h2>

          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Join our growing community of users. Most tools are free to use — 
            upgrade to premium for AI-powered features.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/categories" className="btn-primary text-lg px-8 py-4">
              Explore Free Tools
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/pricing" className="btn-secondary text-lg px-8 py-4">
              Unlock AI Tools
            </Link>
          </div>

          <p className="text-xs text-muted-foreground mt-6">
            Free tools are supported by ads. AI tools require a premium plan.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
