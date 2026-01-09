import { motion } from "framer-motion";
import { Star, Quote, Shield, Zap, Users, Award, CheckCircle } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Content Marketing Manager",
    company: "TechStartup Inc.",
    content: "Toolnix has become my go-to for quick text formatting and SEO checks. The word counter and meta tag generator save me hours every week.",
    rating: 5
  },
  {
    name: "Marcus Johnson",
    role: "Full Stack Developer",
    company: "DevAgency",
    content: "The JSON formatter and Base64 tools are incredibly fast. No signup, no ads, just works. Exactly what developers need.",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Social Media Strategist",
    company: "Brand Studio",
    content: "I use the hashtag generator and image tools daily. The fact that everything runs in-browser means my content stays private.",
    rating: 5
  },
  {
    name: "David Kim",
    role: "SEO Specialist",
    company: "Growth Agency",
    content: "Finally found a toolkit that has all the SEO utilities I need in one place. The SERP preview tool is incredibly accurate.",
    rating: 5
  },
  {
    name: "Lisa Thompson",
    role: "Freelance Writer",
    company: "Self-employed",
    content: "The case converter and character counter are essential for my writing workflow. Clean, simple, and free. What's not to love?",
    rating: 5
  },
  {
    name: "Alex Patel",
    role: "Product Designer",
    company: "Design Co.",
    content: "Color picker, gradient generator, contrast checker - all in one place. Toolnix understands what designers actually need.",
    rating: 5
  }
];

const trustBadges = [
  { icon: Users, label: "1M+", sublabel: "Monthly Users" },
  { icon: Zap, label: "200+", sublabel: "Free Tools" },
  { icon: Shield, label: "100%", sublabel: "Privacy Focused" },
  { icon: Award, label: "4.9/5", sublabel: "User Rating" }
];

const features = [
  "No signup or registration required",
  "All tools completely free forever",
  "Your data never leaves your browser",
  "Works on all devices and browsers",
  "No ads or tracking scripts",
  "Regular updates with new tools"
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {trustBadges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-card to-secondary/50 border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold gradient-text mb-1">{badge.label}</div>
                <div className="text-sm text-muted-foreground">{badge.sublabel}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Trusted by <span className="gradient-text">Thousands</span> of Users
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join developers, marketers, writers, and designers who use Toolnix daily 
            to work smarter and faster.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-primary/20 mb-3" />
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-heading mb-4">
                Why Users Choose Toolnix
              </h3>
              <p className="text-muted-foreground mb-6">
                We built Toolnix because we were tired of fragmented tools that require 
                signups, show ads, or compromise privacy. Our tools are designed to just work.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl" />
                <div className="relative p-8 rounded-2xl bg-card border border-border text-center">
                  <div className="text-6xl font-bold gradient-text mb-2">4.9</div>
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Based on 10,000+ user reviews
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
