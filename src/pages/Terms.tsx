import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";

const Terms = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service | Toolnix - Free Online Tools</title>
        <meta name="description" content="Read the Toolnix terms of service. Understand the rules and guidelines for using our free online tools platform." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/terms" />
        <meta property="og:title" content="Terms of Service | Toolnix" />
        <meta property="og:description" content="Read the Toolnix terms of service for using our free online tools platform." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://toolnix.scalestacktechnologies.online/terms" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Terms of Service | Toolnix" />
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">Terms of Service</span>
            </nav>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="prose prose-invert max-w-none"
            >
              <h1 className="text-4xl font-bold font-heading mb-4">Terms of Service</h1>
              <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

              <div className="space-y-8 text-muted-foreground">
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Acceptance of Terms</h2>
                  <p>
                    By accessing and using Toolnix, you accept and agree to be bound by these Terms of 
                    Service. If you do not agree to these terms, please do not use our services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Use of Services</h2>
                  <p className="mb-4">
                    Toolnix provides free online tools for various purposes. You agree to use these 
                    tools responsibly and legally. You may not:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Use our tools for any illegal or unauthorized purpose</li>
                    <li>Attempt to interfere with or disrupt our services</li>
                    <li>Use automated systems to access our tools in a way that impacts service quality</li>
                    <li>Misrepresent your identity or affiliation</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Intellectual Property</h2>
                  <p>
                    The Toolnix platform, including its design, code, and content, is protected by 
                    intellectual property laws. You may not copy, modify, or distribute our platform 
                    without permission.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">User Content</h2>
                  <p>
                    Any content you input into our tools remains yours. Since all processing happens 
                    in your browser, we never store or have access to your content. You are responsible 
                    for the content you process using our tools.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Disclaimer of Warranties</h2>
                  <p>
                    Our tools are provided "as is" without warranties of any kind. While we strive for 
                    accuracy and reliability, we cannot guarantee that our tools will be error-free or 
                    uninterrupted.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Limitation of Liability</h2>
                  <p>
                    Toolnix shall not be liable for any indirect, incidental, special, or consequential 
                    damages arising from your use of our services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to Terms</h2>
                  <p>
                    We reserve the right to modify these terms at any time. Continued use of Toolnix 
                    after changes constitutes acceptance of the new terms.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Contact</h2>
                  <p>
                    For questions about these Terms of Service, contact us at{" "}
                    <a href="mailto:legal@toolnix.com" className="text-primary hover:underline">
                      legal@toolnix.com
                    </a>
                  </p>
                </section>
              </div>
            </motion.article>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Terms;
