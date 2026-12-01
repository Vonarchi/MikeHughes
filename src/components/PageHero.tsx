import SectionHeading from "@/components/SectionHeading";

interface PageHeroProps {
  image: string;
  imageSmall: string;
  alt: string;
  label: string;
  title: string;
  description?: string;
  /** CSS object-position, so the subject stays in frame on narrow screens */
  focus?: string;
}

const PageHero = ({ image, imageSmall, alt, label, title, description, focus = "center" }: PageHeroProps) => (
  <section className="relative overflow-hidden min-h-[60vh] md:min-h-[70vh] flex items-center py-24 md:py-32">
    <img
      src={image}
      srcSet={`${imageSmall} 960w, ${image} 1800w`}
      sizes="100vw"
      alt={alt}
      fetchPriority="high"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover"
      style={{ objectPosition: focus }}
    />
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(to bottom, hsl(0 0% 7% / 0.55) 0%, hsl(0 0% 7% / 0.65) 60%, hsl(var(--background)) 100%)",
      }}
    />
    <div className="relative z-10 container mx-auto px-4 md:px-8 [&_h2]:text-foreground [&_p]:text-foreground/85">
      <SectionHeading label={label} title={title} description={description} />
    </div>
  </section>
);

export default PageHero;
