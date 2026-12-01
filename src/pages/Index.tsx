import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Mic, Heart } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import FadeInView from "@/components/FadeInView";
import chicagoSkyline from "@/assets/chicago-skyline.jpg";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src={chicagoSkyline}
          alt="Chicago skyline at night with golden lights reflecting on the river"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div className="relative z-10 container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-6">
              Truth · Survival · Hope
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] max-w-4xl mx-auto text-balance">
              The Story I Was Never Supposed to Tell
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Living with HIV. Surviving the streets. Finding purpose in the pain. 
              This is a journey from silence to strength.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/my-story"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-medium text-sm tracking-wide hover:bg-primary/90 transition-colors"
            >
              Read the Story <ArrowRight size={16} />
            </Link>
            <Link
              to="/speaking"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground border border-border px-8 py-4 rounded-md font-medium text-sm tracking-wide hover:bg-secondary/80 transition-colors"
            >
              Book a Speaker
            </Link>
          </motion.div>
        </div>
      </section>
      {/* Mission Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            label="The Mission"
            title="Breaking Silence, Building Understanding"
            description="This platform exists to transform lived experience into education, empathy, and empowerment — for anyone willing to listen."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: BookOpen,
                title: "The Book",
                desc: "A raw, unflinching memoir — from the streets to diagnosis to discovering purpose through pain.",
                link: "/the-book",
              },
              {
                icon: Mic,
                title: "Speaking",
                desc: "Real talk for schools, rehabs, churches, and communities. No scripts. Just truth.",
                link: "/speaking",
              },
              {
                icon: Heart,
                title: "Awareness",
                desc: "Breaking the stigma around HIV with plain-language education and genuine human connection.",
                link: "/resources",
              },
            ].map((item, i) => (
              <FadeInView key={item.title} delay={i * 0.15}>
                <Link
                  to={item.link}
                  className="group block p-8 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-300"
                >
                  <item.icon className="text-primary mb-4" size={28} strokeWidth={1.5} />
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </Link>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / Pull Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInView>
            <blockquote className="max-w-3xl mx-auto text-center">
              <p className="text-2xl md:text-3xl lg:text-4xl font-display italic leading-snug text-foreground">
                "I didn't survive to stay silent. I survived to speak for those who can't."
              </p>
              <footer className="mt-6 text-sm text-muted-foreground uppercase tracking-wider">
                — Mike H
              </footer>
            </blockquote>
          </FadeInView>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <SectionHeading
            title="Follow the Journey"
            description="The book is being written. The story is still unfolding. Be part of it."
          />
          <FadeInView>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/the-book"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-medium text-sm tracking-wide hover:bg-primary/90 transition-colors"
              >
                Follow the Book Journey <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-md font-medium text-sm tracking-wide hover:bg-secondary/80 transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </FadeInView>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
