import { SEOHead } from "@/components/seo/head";
import { DualPathwaySection } from "@/components/sections/dual-pathway";
import { ServicesGrid } from "@/components/sections/services-grid";
import { getPageSEO } from "@/lib/seo-data";

export default function ServicesPage() {
  const seo = getPageSEO("services");

  return (
    <>
      <SEOHead seo={seo} />

      {/* Hero Section */}
      <section className="min-h-screen hero-gradient relative overflow-hidden pt-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-float"></div>
        <div
          className="absolute top-40 right-20 w-48 h-48 bg-accent/10 rounded-full blur-xl animate-float"
          style={{ animationDelay: "-2s" }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <h1
              className="text-5xl lg:text-7xl font-serif font-bold leading-tight"
              data-testid="services-hero-title"
            >
              <span className="text-foreground">Digital Marketing</span>
              <br />
              <span className="gradient-text">Services</span>
              <br />
              <span className="text-foreground">for Your Business</span>
            </h1>

            <p
              className="text-xl text-muted-foreground leading-relaxed"
              data-testid="services-hero-subtitle"
            >
              Complete digital marketing solutions designed to drive measurable
              revenue growth and attract more customers. Choose your pathway to
              success.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <DualPathwaySection />

      {/* Additional Services */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <h2
              className="text-4xl lg:text-5xl font-serif font-bold"
              data-testid="additional-services-title"
            >
              <span className="text-foreground">Additional</span>
              <span className="gradient-text"> Services</span>
            </h2>
            <p
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
              data-testid="additional-services-subtitle"
            >
              Comprehensive digital solutions to accelerate your business growth
            </p>
          </div>

          <ServicesGrid />
        </div>
      </section>
    </>
  );
}
