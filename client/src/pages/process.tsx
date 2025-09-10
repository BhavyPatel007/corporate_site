import { SEOHead } from "@/components/seo/head";
import { ProcessSteps } from "@/components/sections/process-steps";
import { getPageSEO } from "@/lib/seo-data";

export default function ProcessPage() {
  const seo = getPageSEO("process");

  return (
    <>
      <SEOHead seo={seo} />
      
      {/* Hero Section */}
      <section className="min-h-screen hero-gradient relative overflow-hidden pt-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-accent/10 rounded-full blur-xl animate-float" style={{animationDelay: '-2s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-7xl font-serif font-bold leading-tight" data-testid="process-hero-title">
              <span className="text-foreground">Our Proven</span><br />
              <span className="gradient-text">3-Step Process</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed" data-testid="process-hero-subtitle">
              Our systematic approach: Audit → Optimize → Convert ensures every project 
              delivers measurable results and sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProcessSteps />
        </div>
      </section>
    </>
  );
}
