import { motion } from "framer-motion";
import { Zap, Shield, Globe, Clock, Heart, Infinity } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Most tools run instantly in your browser with no server delays"
  },
  {
    icon: Shield,
    title: "Privacy Focused",
    description: "Client-side tools process data in your browser for maximum privacy"
  },
  {
    icon: Globe,
    title: "Works Everywhere",
    description: "Access from any device - desktop, tablet, or mobile"
  },
  {
    icon: Clock,
    title: "Easy Access",
    description: "Most tools require no signup. AI tools need a premium account"
  },
  {
    icon: Heart,
    title: "Free Core Tools",
    description: "Most tools are free to use. Premium unlocks AI-powered features"
  },
  {
    icon: Infinity,
    title: "Flexible Usage",
    description: "Use free tools as often as you need. Free tools are supported by ads"
  }
];

const BenefitsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Why Choose <span className="gradient-text">Toolnix</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Built for speed, security, and simplicity
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex gap-5 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
