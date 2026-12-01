import { useState } from "react";
import { Mail, MessageSquare, Mic } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import heroImage from "@/assets/heroes/hero-street-walk.webp";
import heroImageSmall from "@/assets/heroes/hero-street-walk-960.webp";
import FadeInView from "@/components/FadeInView";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you as soon as possible.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <PageHero
        image={heroImage}
        imageSmall={heroImageSmall}
        alt="A man walking alone down a Chicago sidewalk toward the sunrise"
        focus="70% center"
        label="Contact"
        title="Let's Connect"
        description="Whether it's a speaking engagement, media request, or just a word of encouragement — every message matters."
      />

      {/* Contact Types */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {[
              {
                icon: Mic,
                title: "Speaking Inquiries",
                desc: "Book a speaking engagement for your school, community, or organization.",
              },
              {
                icon: Mail,
                title: "Media Requests",
                desc: "Press interviews, podcast features, or media collaborations.",
              },
              {
                icon: MessageSquare,
                title: "General Messages",
                desc: "Questions, encouragement, or just to say hello.",
              },
            ].map((item, i) => (
              <FadeInView key={item.title} delay={i * 0.1}>
                <div className="text-center p-6 rounded-lg border border-border bg-card">
                  <item.icon className="mx-auto text-primary mb-4" size={28} strokeWidth={1.5} />
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </FadeInView>
            ))}
          </div>

          {/* Form */}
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
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <select
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select a topic</option>
                  <option value="speaking">Speaking Engagement</option>
                  <option value="media">Media / Press Request</option>
                  <option value="book">Book Inquiry</option>
                  <option value="general">General Message</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={6}
                  required
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-4 rounded-md font-medium text-sm tracking-wide hover:bg-primary/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </FadeInView>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
