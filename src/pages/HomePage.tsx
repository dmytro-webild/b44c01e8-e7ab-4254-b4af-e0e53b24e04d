import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesDetailedSteps from '@/components/sections/features/FeaturesDetailedSteps';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricsMediaCards from '@/components/sections/metrics/MetricsMediaCards';
import TestimonialMarqueeOverlayCards from '@/components/sections/testimonial/TestimonialMarqueeOverlayCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroOverlay
      tag="PRECISION & CRAFTSMANSHIP"
      title="Industrial Strength, Modern Precision"
      description="Legacy Welding & Fabrication delivers high-end custom fabrication and structural steel solutions for commercial and residential needs."
      primaryButton={{
        text: "Request a Free Quote",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Our Projects",
        href: "#gallery",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/man-dark-blue-uniform-working-with-hammer-plier_7502-9148.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutMediaOverlay
      tag="ABOUT LEGACY"
      title="Built on Reliability and Expertise"
      description="With years of industrial experience, Legacy Welding & Fabrication provides the highest standards in custom metal work. From structural integrity to custom residential fabrication, we are the partner you trust for quality that lasts."
      imageSrc="http://img.b2bpic.net/free-photo/cutting-metal-with-plasma-equipment_176420-4789.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesDetailedSteps
      tag="WHAT WE DO"
      title="Expert Metal Fabrication Services"
      description="Our comprehensive range of services ensures your project receives the precision and attention it demands."
      steps={[
        {
          tag: "Industrial",
          title: "Structural Steel",
          subtitle: "Heavy-duty infrastructure",
          description: "Robust and reliable structural solutions for large-scale commercial projects.",
          imageSrc: "http://img.b2bpic.net/free-photo/worker-is-controlling-process-rail-cutting-busy-metal-factory_613910-17186.jpg",
        },
        {
          tag: "Custom",
          title: "Fabrication",
          subtitle: "Tailored metal work",
          description: "Custom designs crafted with precision to match your specific requirements.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-burnt-paper-with-flames_23-2150104311.jpg",
        },
        {
          tag: "On-Site",
          title: "Mobile Welding",
          subtitle: "Repairs on demand",
          description: "Professional mobile welding services brought directly to your job site.",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-welder-welding-pipe-pipeline-construction_342744-1573.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="gallery" data-section="gallery">
    <SectionErrorBoundary name="gallery">
          <FeaturesRevealCardsBento
      tag="OUR PORTFOLIO"
      title="Craftsmanship in Detail"
      description="A showcase of completed projects that reflect our commitment to excellence."
      items={[
        {
          title: "Staircase",
          description: "Custom stair fabrication.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/cutting-metal-with-plasma-equipment_176420-4778.jpg",
        },
        {
          title: "Artwork",
          description: "Custom architectural work.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/aged-caucasian-blacksmith-wearing-safety-apron-gloves-forging-steel-anvil-with-heavy-hammer-manual-work-forge-manufacturing-concept_7502-9477.jpg",
        },
        {
          title: "Frame",
          description: "Structural reinforcement.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/industrial-workers-working-factory-hall-with-metal_342744-234.jpg",
        },
        {
          title: "Entrance",
          description: "Steel security gate.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/contrasting-outdoor-textures_23-2149702198.jpg",
        },
        {
          title: "Detail",
          description: "Precision TIG welding.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/iron-isolated-white-background_93675-132714.jpg",
        },
        {
          title: "Furniture",
          description: "Custom metal framing.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-blue-metallic-texture-perforated-metal-background_1048-6353.jpg",
        },
        {
          title: "Projects",
          description: "View all our works.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/arc-welding-steel-construction-site_2831-688.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="why-us" data-section="why-us">
    <SectionErrorBoundary name="why-us">
          <MetricsMediaCards
      tag="WHY LEGACY"
      title="Why Choose Our Expertise?"
      description="We don't just build metal; we build relationships grounded in quality and performance."
      metrics={[
        {
          value: "15+",
          title: "Years Experience",
          description: "Decades of mastery in high-stakes welding projects.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-protective-mask-is-cutting-metal-sparks-are-flying-away_613910-17226.jpg",
        },
        {
          value: "500+",
          title: "Projects Completed",
          description: "Proven track record with commercial and residential clients.",
          imageSrc: "http://img.b2bpic.net/free-photo/dark-grunge-with-cutout-showing-perforated-metal_1048-10847.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeOverlayCards
      tag="CLIENT VOICES"
      title="Trusted by the Industry"
      description="Hear what our clients have to say about our professional craftsmanship and service."
      testimonials={[
        {
          name: "John Smith",
          role: "Site Manager",
          company: "BuildRight",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-young-businesswoman-posing_329181-11390.jpg",
        },
        {
          name: "Sarah Miller",
          role: "Owner",
          company: "Modern Home",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-partners-touring-office-space-with-realtor-layout-plans_482257-90955.jpg",
        },
        {
          name: "Mark Evans",
          role: "Developer",
          company: "Urban Structures",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-feeling-happy-about-successful-project-win-reading-news-laptop-accomplished-employee-enjoying-triumph-goal-after-signing-contract-feeling-ambitious-about-career_482257-43780.jpg",
        },
        {
          name: "Dave Wilson",
          role: "Project Lead",
          company: "Wilson Group",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/employee-working-with-trendy-clothes_482257-78860.jpg",
        },
        {
          name: "Elena Ross",
          role: "Lead Architect",
          company: "Ross Designs",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/set-designer-work-indoors_23-2149837034.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="READY TO START?"
      text="Request a free quote today and let's build something exceptional together."
      primaryButton={{
        text: "Contact Us Now",
        href: "mailto:info@legacywelding.com",
      }}
      secondaryButton={{
        text: "Call (555) 123-4567",
        href: "tel:5551234567",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
