import { SEOHead } from "@/components/seo/head";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { getPageSEO } from "@/lib/seo-data";

export default function PortfolioPage() {
  const seo = getPageSEO("portfolio");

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
              data-testid="portfolio-hero-title"
            >
              <span className="text-foreground">Real Results for</span>
              <br />
              <span className="gradient-text">Real Businesses</span>
            </h1>

            <p
              className="text-xl text-muted-foreground leading-relaxed"
              data-testid="portfolio-hero-subtitle"
            >
              Discover how we help businesses achieve remarkable growth through
              strategic digital marketing and optimized web solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioShowcase />
        </div>
      </section>
    </>
  );
}
