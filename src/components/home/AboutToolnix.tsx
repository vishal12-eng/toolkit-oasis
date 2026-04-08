import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const AboutToolnix = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-20"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-8">
          What is <span className="gradient-text">Toolnix</span>?
        </h2>
        <div className="prose prose-invert prose-lg max-w-none text-muted-foreground text-center space-y-4">
          <p>
            <strong className="text-foreground">Toolnix</strong> is a free, browser-based online tools platform offering 250+ utilities for text editing, image processing, PDF conversion, SEO analysis, developer debugging, math calculations, and more. Every tool on Toolnix runs instantly in your browser — no downloads, no signups, no data uploaded to servers.
          </p>
          <p>
            Whether you need a{" "}
            <Link to="/tools/word-counter" className="text-primary hover:underline">word counter</Link>,{" "}
            <Link to="/tools/json-formatter" className="text-primary hover:underline">JSON formatter</Link>,{" "}
            <Link to="/tools/password-generator" className="text-primary hover:underline">password generator</Link>, or{" "}
            <Link to="/tools/image-compressor" className="text-primary hover:underline">image compressor</Link>,
            Toolnix has you covered — all in one place, all for free.
          </p>
        </div>
        <div className="text-center mt-8">
          <Link
            to="/blog/what-is-toolnix"
            className="text-sm text-primary hover:underline"
          >
            Learn more about Toolnix →
          </Link>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutToolnix;
