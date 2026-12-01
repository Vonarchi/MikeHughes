import { useState } from "react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import heroImage from "@/assets/heroes/hero-stage.webp";
import heroImageSmall from "@/assets/heroes/hero-stage-960.webp";
import SectionHeading from "@/components/SectionHeading";
import FadeInView from "@/components/FadeInView";
import { toast } from "sonner";

const topics = [
  "Living with HIV — Breaking the Silence",
  "Street Survival — Lessons from the Edge",
  "Choices & Consequences — Real Talk",
  "Mental Health — The Invisible Battle",
  "Hope & Responsibility — Finding Purpose",
];

const audiences = [
  "Schools & Universities",
  "Youth Programs",
  "Recovery & Rehab Centers",
  "Community Organizations",
  "Churches & Faith Groups",
  "Health & Wellness Conferences",
];

const Speaking = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    eventType: "",
    date: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! Your speaking request has been received. We'll be in touch soon.");
    setFormData({ name: "", email: "", organization: "", eventType: "", date: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <PageHero
        image={heroImage}
        imageSmall={heroImageSmall}
        alt="A single microphone on an empty stage under a golden spotlight"
        focus="80% center"
        label="Speaking"
        title="Real Stories. Real Impact."
        description="No scripts. No sugarcoating. Just raw truth, lived experience, and the kind of honesty that changes minds and opens hearts."
      />

      {/* Speaker Bio */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <FadeInView>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Mike H is a man living with HIV who survived the streets — and he brings a perspective that 
                textbooks can't teach and PowerPoints can't capture. His talks are not lectures — 
                they're conversations. Honest, sometimes uncomfortable, always transformative. 
                Mike speaks because silence almost killed him, and he knows it's still killing others.
              </p>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading label="Topics" title="What Mike Speaks About" />
          <div className="max-w-3xl mx-auto space-y-4">
            {topics.map((topic, i) => (
              <FadeInView key={topic} delay={i * 0.08}>
                <div className="flex items-center gap-4 p-5 rounded-lg border border-border bg-background">
                  <span className="text-primary font-display text-lg font-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="font-medium text-foreground">{topic}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading label="Audiences" title="Who Mike Speaks To" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {audiences.map((audience, i) => (
              <FadeInView key={audience} delay={i * 0.08}>
                <div className="p-6 rounded-lg border border-border bg-card text-center">
                  <p className="font-medium text-foreground">{audience}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            label="Book a Speaker"
        title="Request a Speaking Engagement"
        description="Fill out the form below and we'll get back to you within 48 hours."
          />
          <FadeInView>
            <form
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    required
                    maxLength={255}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="you@email.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Organization</label>
                  <input
                    type="text"
                    maxLength={200}
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Organization name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Event Type</label>
                  <input
                    type="text"
                    maxLength={200}
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Conference, workshop, etc."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Preferred Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={5}
                  required
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  placeholder="Tell us about your event and audience..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-4 rounded-md font-medium text-sm tracking-wide hover:bg-primary/90 transition-colors"
              >
                Submit Speaking Request
              </button>
            </form>
          </FadeInView>
        </div>
      </section>
    </Layout>
  );
};

export default Speaking;
