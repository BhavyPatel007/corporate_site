import { SEOHead } from "@/components/seo/head";
import { HeroSection } from "@/components/sections/hero";
import { DualPathwaySection } from "@/components/sections/dual-pathway";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ContactForm } from "@/components/sections/contact-form";
import { StatsSection } from "@/components/sections/stats";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { getPageSEO } from "@/lib/seo-data";
import { TESTIMONIALS } from "@/lib/constants";

export default function HomePage() {
  const seo = getPageSEO("home");

  return (
    <>
      <SEOHead seo={seo} />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* About Section */}
      <section className="py-12 lg:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 lg:space-y-8">
              <div className="space-y-4 lg:space-y-6">
                <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif font-bold" data-testid="about-title">
                  <span className="text-foreground">About</span>
                  <span className="gradient-text"> Aurora Digital</span>
                </h2>
                
                <div className="space-y-4">
                  <p className="text-lg text-muted-foreground leading-relaxed" data-testid="about-summary">
                    Aurora Digital specializes in transforming local San Diego businesses into 
                    digital revenue powerhouses through strategic optimization and proven marketing methodologies.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed" data-testid="about-story">
                    Founded by digital marketing veterans with over 15 years of combined experience, 
                    we understand that every business is unique. Our approach goes beyond generic solutions – 
                    we audit your current digital presence, optimize for maximum impact, and implement 
                    conversion strategies that turn visitors into paying customers.
                  </p>
                </div>
              </div>
              
              <StatsSection />
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Aurora Digital team members collaborating in modern office environment" 
                className="rounded-2xl shadow-xl w-full"
                data-testid="about-image"
              />
              
              <GlassmorphismCard className="absolute bottom-4 lg:bottom-6 left-4 lg:left-6 right-4 lg:right-6 p-4 lg:p-6">
                <h4 className="font-serif font-semibold text-lg mb-3" data-testid="mission-title">Our Mission</h4>
                <p className="text-sm text-muted-foreground" data-testid="mission-description">
                  Empowering San Diego businesses with digital strategies that drive real, 
                  measurable revenue growth.
                </p>
              </GlassmorphismCard>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <DualPathwaySection />
      
      {/* Additional Services */}
      <section className="py-12 lg:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif font-bold" data-testid="additional-services-title">
              <span className="text-foreground">Additional</span>
              <span className="gradient-text"> Services</span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="additional-services-subtitle">
              Comprehensive digital solutions to accelerate your business growth
            </p>
          </div>
          
          <ServicesGrid />
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif font-bold" data-testid="portfolio-title">
              <span className="text-foreground">Success</span>
              <span className="gradient-text"> Stories</span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="portfolio-subtitle">
              Real results from real San Diego businesses who trusted us to transform their digital presence.
            </p>
          </div>
          
          <PortfolioShowcase />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 lg:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif font-bold" data-testid="process-title">
              <span className="text-foreground">Our Proven</span>
              <span className="gradient-text"> Process</span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="process-subtitle">
              Our systematic approach ensures every project delivers measurable results 
              and sustainable growth for your business.
            </p>
          </div>
          
          <ProcessSteps />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif font-bold" data-testid="testimonials-title">
              <span className="text-foreground">What Our</span>
              <span className="gradient-text"> Clients Say</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <GlassmorphismCard key={testimonial.name} className="p-6 space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="w-4 h-4 text-accent fill-current">★</div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground italic" data-testid={`testimonial-${index + 1}-content`}>
                  "{testimonial.content}"
                </p>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold" data-testid={`testimonial-${index + 1}-name`}>{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground" data-testid={`testimonial-${index + 1}-company`}>
                    {testimonial.role}, {testimonial.company}
                  </div>
                  <div className="text-sm font-semibold text-accent" data-testid={`testimonial-${index + 1}-result`}>
                    {testimonial.results}
                  </div>
                </div>
              </GlassmorphismCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 lg:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 lg:space-y-8">
              <div className="space-y-4 lg:space-y-6">
                <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif font-bold" data-testid="contact-title">
                  <span className="text-foreground">Ready to</span><br />
                  <span className="gradient-text">Transform Your Business?</span>
                </h2>
                
                <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed" data-testid="contact-subtitle">
                  Join 200+ San Diego businesses already seeing remarkable growth. 
                  Let's discuss your goals and create a custom strategy for your success.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                    <i className="fas fa-phone text-primary"></i>
                  </div>
                  <div>
                    <div className="font-semibold" data-testid="contact-phone-label">Call Us</div>
                    <div className="text-muted-foreground" data-testid="contact-phone">(858) 555-0123</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                    <i className="fas fa-envelope text-accent"></i>
                  </div>
                  <div>
                    <div className="font-semibold" data-testid="contact-email-label">Email Us</div>
                    <div className="text-muted-foreground" data-testid="contact-email">hello@auroradigital.com</div>
                  </div>
                </div>
              </div>
            </div>
            
            <GlassmorphismCard className="p-6 lg:p-8">
              <ContactForm />
            </GlassmorphismCard>
          </div>
        </div>
      </section>
    </>
  );
}
