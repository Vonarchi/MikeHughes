import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import heroImage from "@/assets/heroes/hero-lakefront.webp";
import heroImageSmall from "@/assets/heroes/hero-lakefront-960.webp";
import SectionHeading from "@/components/SectionHeading";
import FadeInView from "@/components/FadeInView";

const themes = [
  "Life Before Diagnosis",
  "Mental Health & Stigma",
  "Street Survival",
  "Redemption & Purpose",
  "Living with HIV",
  "Hope & Responsibility",
];

const TheBook = () => {
  return (
    <Layout>
      {/* Hero */}
      <PageHero
        image={heroImage}
        imageSmall={heroImageSmall}
        alt="Chicago skyline at sunrise seen from a dark lakefront path"
        focus="75% center"
        label="The Book"
        title="Unsilenced: A Memoir by Mike H"
        description="A raw, unflinching account of survival — from the streets to diagnosis to finding purpose through pain. This book is being written in real time."
      />

      {/* Book Description */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <FadeInView>
              <div className="prose prose-lg">
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                  <span className="font-display italic text-foreground text-2xl">"Unsilenced"</span> is 
                  more than a memoir — it's an act of defiance against the shame, stigma, and silence 
                  that surrounds HIV. Through vivid storytelling, it takes readers inside the streets, 
                  inside the struggle, and ultimately inside the transformation that turned pain into purpose.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This is not a clinical book. It's a human one. Written for anyone who has ever felt 
                  invisible, judged, or silenced. Written for the young man on the corner who doesn't 
                  know what's coming. Written for the mother who doesn't know how to talk about it. 
                  Written for everyone willing to listen.
                </p>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            label="Themes"
        title="What the Book Explores"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {themes.map((theme, i) => (
              <FadeInView key={theme} delay={i * 0.08}>
                <div className="p-6 rounded-lg border border-border bg-background text-center">
                  <p className="font-medium text-foreground">{theme}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter Preview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              label="Preview"
              title="Chapter One: The Corner"
              align="left"
            />
            <FadeInView>
              <div className="p-8 md:p-12 bg-card rounded-lg border border-border">
                <p className="font-display italic text-lg md:text-xl text-foreground leading-relaxed mb-6">
                  "The corner was everything. It was the classroom, the church, the courtroom, and the 
                  graveyard — all wrapped in concrete and broken glass. You learned fast or you didn't 
                  learn at all. And what you learned had nothing to do with books..."
                </p>
                <p className="text-sm text-muted-foreground">
                  — Excerpt from Chapter 1 · Work in Progress
                </p>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Writing Updates */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <SectionHeading
        title="Stay Updated"
        description="The book is being written. Be the first to know when it's ready."
          />
          <FadeInView>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-medium text-sm tracking-wide hover:bg-primary/90 transition-colors"
            >
              Get Notified <ArrowRight size={16} />
            </Link>
          </FadeInView>
        </div>
      </section>
    </Layout>
  );
};

export default TheBook;
