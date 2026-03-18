import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";

const Privacy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Toolnix - Free Online Tools</title>
        <meta name="description" content="Read the Toolnix privacy policy. Learn how we protect your data and ensure your privacy when using our free online tools." />
        <link rel="canonical" href="https://toolnix.scalestacktechnologies.online/privacy" />
        <meta property="og:title" content="Privacy Policy | Toolnix" />
        <meta property="og:description" content="Read the Toolnix privacy policy. Learn how we protect your data when using our free online tools." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://toolnix.scalestacktechnologies.online/privacy" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Privacy Policy | Toolnix" />
      </Helmet>
      <Layout>
        <div className="py-12 md:py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-foreground">Privacy Policy</span>
            </nav>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="prose prose-invert max-w-none"
            >
              <h1 className="text-4xl font-bold font-heading mb-4">Privacy Policy</h1>
              <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

              <div className="space-y-8 text-muted-foreground">
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Introduction</h2>
                  <p>
                    At Toolnix, we take your privacy seriously. This Privacy Policy explains how we collect, 
                    use, and protect your information when you use our free online tools platform.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Data Collection</h2>
                  <p className="mb-4">
                    <strong className="text-foreground">We do not collect personal data.</strong> All our tools 
                    run entirely in your browser. This means:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Your text, images, and files are never uploaded to our servers</li>
                    <li>We do not require registration or login</li>
                    <li>We do not track individual users</li>
                    <li>Your data stays on your device</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Analytics</h2>
                  <p>
                    We may use anonymous analytics to understand how our tools are used and to improve 
                    our service. This data is aggregated and cannot be used to identify individual users.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Cookies</h2>
                  <p>
                    Toolnix may use essential cookies to remember your preferences (such as dark/light mode). 
                    These cookies do not track your activity across other websites.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Third-Party Services</h2>
                  <p>
                    Some tools may link to external services (like Google PageSpeed Insights). When you use 
                    these links, you'll be subject to the privacy policies of those third-party services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Security</h2>
                  <p>
                    Since all processing happens in your browser, your data is never transmitted to our 
                    servers. This is the most secure approach possible for online tools.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to This Policy</h2>
                  <p>
                    We may update this Privacy Policy from time to time. We will notify you of any changes 
                    by posting the new Privacy Policy on this page.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Us</h2>
                  <p>
                    If you have any questions about this Privacy Policy, please contact us at{" "}
                    <a href="mailto:privacy@toolnix.com" className="text-primary hover:underline">
                      privacy@toolnix.com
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

export default Privacy;
