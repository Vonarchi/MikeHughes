import { ExternalLink, Heart, Shield, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import heroImage from "@/assets/heroes/hero-lakefront.webp";
import heroImageSmall from "@/assets/heroes/hero-lakefront-960.webp";
import SectionHeading from "@/components/SectionHeading";
import FadeInView from "@/components/FadeInView";

const hivFacts = [
  {
    title: "HIV Is Not a Death Sentence",
    content:
      "With modern treatment, people living with HIV can live long, full, healthy lives. Antiretroviral therapy (ART) can reduce the virus to undetectable levels — meaning it cannot be transmitted to others.",
  },
  {
    title: "Undetectable = Untransmittable",
    content:
      'When a person living with HIV takes their medication and achieves an undetectable viral load, they cannot pass HIV to their sexual partners. This is known as U=U, and it\'s backed by science.',
  },
  {
    title: "Stigma Kills More Than the Virus",
    content:
      "Fear, shame, and misinformation keep people from getting tested and treated. Breaking the stigma means saving lives. It starts with honest conversations.",
  },
  {
    title: "Anyone Can Be Affected",
    content:
      "HIV doesn't discriminate by race, gender, sexuality, or income. Understanding this is the first step toward empathy and action.",
  },
];

const supportResources = [
  {
    name: "HIV.gov",
    url: "https://www.hiv.gov",
    description: "Federal resources for HIV testing, treatment, and prevention.",
  },
  {
    name: "The Well Project",
    url: "https://www.thewellproject.org",
    description: "Education and support for women living with HIV.",
  },
  {
    name: "NASTAD",
    url: "https://nastad.org",
    description: "National alliance of state and territorial AIDS directors.",
  },
  {
    name: "CDC HIV Resources",
    url: "https://www.cdc.gov/hiv",
    description: "Comprehensive prevention and testing information.",
  },
];

const Resources = () => {
  return (
    <Layout>
      {/* Hero */}
      <PageHero
        image={heroImage}
        imageSmall={heroImageSmall}
        alt="Chicago skyline at sunrise seen from a dark lakefront path"
        focus="75% center"
        label="Resources"
        title="Knowledge Is Power"
        description="Plain-language education about HIV. No medical jargon. No judgment. Just facts, support, and hope."
      />

      {/* HIV Education */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading label="Understanding HIV" title="What You Need to Know" />
          <div className="max-w-3xl mx-auto space-y-6">
            {hivFacts.map((fact, i) => (
              <FadeInView key={fact.title} delay={i * 0.1}>
                <div className="p-6 md:p-8 rounded-lg border border-border bg-card">
                  <h3 className="text-xl font-semibold mb-3">{fact.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{fact.content}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Support Resources */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading label="Support" title="Where to Find Help" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {supportResources.map((resource, i) => (
              <FadeInView key={resource.name} delay={i * 0.1}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-6 rounded-lg border border-border bg-background hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {resource.name}
                    </h3>
                    <ExternalLink size={16} className="text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {resource.description}
                  </p>
                </a>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Encouragement */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <SectionHeading title="Words of Encouragement" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Heart, text: "You are not your diagnosis. You are so much more." },
                { icon: Shield, text: "Getting tested is not weakness — it's courage." },
                { icon: MessageCircle, text: "Your story matters. Don't let anyone silence it." },
              ].map((item, i) => (
                <FadeInView key={i} delay={i * 0.1}>
                  <div className="text-center p-6">
                    <item.icon className="mx-auto text-primary mb-4" size={28} strokeWidth={1.5} />
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      "{item.text}"
                    </p>
                  </div>
                </FadeInView>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
