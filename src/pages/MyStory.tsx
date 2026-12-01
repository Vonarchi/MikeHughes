import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import heroImage from "@/assets/heroes/hero-street-walk.webp";
import heroImageSmall from "@/assets/heroes/hero-street-walk-960.webp";
import FadeInView from "@/components/FadeInView";
import { motion } from "framer-motion";

const timelineEvents = [
  {
    phase: "The Streets",
    period: "Before",
    content:
      "Born into circumstances no child should face. The streets became a classroom — one that taught survival but demanded everything in return. Choices were made not out of desire, but out of desperation.",
  },
  {
    phase: "The Diagnosis",
    period: "The Turning Point",
    content:
      "The words hit harder than anything the streets ever threw. HIV-positive. In that moment, the world stopped. Everything that came before suddenly carried a different weight. The silence that followed was deafening.",
  },
  {
    phase: "The Struggle",
    period: "The Dark Days",
    content:
      "Stigma became a second diagnosis. Friends disappeared. Doors closed. The mental weight of living with a secret — or living with judgment — was crushing. Some days, survival felt like the hardest fight yet.",
  },
  {
    phase: "The Awakening",
    period: "Finding Light",
    content:
      "Slowly, something shifted. Pain became fuel. Shame became defiance. The decision to live — truly live — meant confronting everything: the past, the diagnosis, the silence. And choosing to speak.",
  },
  {
    phase: "The Purpose",
    period: "Now",
    content:
      "Today, every word spoken is a brick in a bridge — connecting those who suffer in silence to those who can help. Through speaking, writing, and showing up, the mission is clear: transform pain into power, and silence into salvation.",
  },
];

const MyStory = () => {
  return (
    <Layout>
      {/* Hero */}
      <PageHero
        image={heroImage}
        imageSmall={heroImageSmall}
        alt="A man walking alone down a Chicago sidewalk toward the sunrise"
        focus="70% center"
        label="My Story"
        title="From Silence to Strength"
        description="This is not a story about sickness. It's a story about survival, transformation, and the courage to speak when the world tells you to stay quiet."
      />

      {/* Timeline */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            {timelineEvents.map((event, index) => (
              <FadeInView key={event.phase} delay={index * 0.1}>
                <div className="relative pl-8 md:pl-12 pb-12 md:pb-16 last:pb-0 border-l-2 border-border last:border-l-0">
                  {/* Timeline dot */}
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                  
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
                    {event.period}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">{event.phase}</h3>
                  <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                    {event.content}
                  </p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInView>
            <blockquote className="max-w-3xl mx-auto text-center">
              <p className="text-2xl md:text-3xl font-display italic leading-snug">
                "Every scar tells a story. Every story has the power to save a life."
              </p>
              <footer className="mt-6 text-sm text-muted-foreground uppercase tracking-wider">
                — Mike H
              </footer>
            </blockquote>
          </FadeInView>
        </div>
      </section>
    </Layout>
  );
};

export default MyStory;
