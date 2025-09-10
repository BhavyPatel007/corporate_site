import { SEOHead } from "@/components/seo/head";
import { ContactForm } from "@/components/sections/contact-form";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { getPageSEO } from "@/lib/seo-data";
import { COMPANY_INFO } from "@/lib/constants";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  const seo = getPageSEO("contact");

  return (
    <>
      <SEOHead seo={seo} />
      
      {/* Hero Section */}
      <section className="min-h-screen hero-gradient relative overflow-hidden pt-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-accent/10 rounded-full blur-xl animate-float" style={{animationDelay: '-2s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-7xl font-serif font-bold leading-tight" data-testid="contact-hero-title">
                  <span className="text-foreground">Ready to</span><br />
                  <span className="gradient-text">Transform</span><br />
                  <span className="text-foreground">Your Business?</span>
                </h1>
                
                <p className="text-xl text-muted-foreground leading-relaxed" data-testid="contact-hero-subtitle">
                  Get your free 30-minute strategy session and discover exactly how we can 
                  help your San Diego business achieve measurable revenue growth.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 justify-center lg:justify-start">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold" data-testid="contact-phone-label">Call Us</div>
                      <div className="text-muted-foreground" data-testid="contact-phone">{COMPANY_INFO.phone}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 justify-center lg:justify-start">
                    <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold" data-testid="contact-email-label">Email Us</div>
                      <div className="text-muted-foreground" data-testid="contact-email">{COMPANY_INFO.email}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 justify-center lg:justify-start">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold" data-testid="contact-address-label">Visit Us</div>
                      <div className="text-muted-foreground" data-testid="contact-address">
                        {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip}
                      </div>
                    </div>
                  </div>
                </div>
                
                <GlassmorphismCard className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex -space-x-2">
                      <img 
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40" 
                        alt="Satisfied client testimonial photo" 
                        className="w-10 h-10 rounded-full border-2 border-background"
                        data-testid="social-proof-avatar-1"
                      />
                      <img 
                        src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40" 
                        alt="Happy customer profile picture" 
                        className="w-10 h-10 rounded-full border-2 border-background"
                        data-testid="social-proof-avatar-2"
                      />
                      <img 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40" 
                        alt="Business owner success story photo" 
                        className="w-10 h-10 rounded-full border-2 border-background"
                        data-testid="social-proof-avatar-3"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-semibold" data-testid="social-proof-clients">200+ Happy Clients</div>
                      <div className="text-xs text-muted-foreground" data-testid="social-proof-response">Average response time: 2 hours</div>
                    </div>
                  </div>
                </GlassmorphismCard>
              </div>
            </div>
            
            <GlassmorphismCard className="p-8">
              <ContactForm />
            </GlassmorphismCard>
          </div>
        </div>
      </section>
    </>
  );
}
