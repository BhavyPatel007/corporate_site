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
        <div
          className="absolute top-40 right-20 w-48 h-48 bg-accent/10 rounded-full blur-xl animate-float"
          style={{ animationDelay: "-2s" }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-6">
                <h1
                  className="text-5xl lg:text-7xl font-serif font-bold leading-tight"
                  data-testid="contact-hero-title"
                >
                  <span className="text-foreground">Ready to</span>
                  <br />
                  <span className="gradient-text">Transform</span>
                  <br />
                  <span className="text-foreground">Your Business?</span>
                </h1>

                <p
                  className="text-xl text-muted-foreground leading-relaxed"
                  data-testid="contact-hero-subtitle"
                >
                  Get your free 30-minute strategy session and see how we can
                  help your business attract more customers and boost revenue.
                </p>
              </div>

              <div className="space-y-6">
                <div className="w-full max-w-2xl mx-auto px-4 space-y-8">
                  {/* Phone */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-4 text-center sm:text-left">
                    <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-3 sm:mb-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div
                        className="font-semibold text-lg"
                        data-testid="contact-phone-label"
                      >
                        Call Us
                      </div>
                      <div
                        className="text-muted-foreground text-sm sm:text-base"
                        data-testid="contact-phone"
                      >
                        {COMPANY_INFO.phone}
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-4 text-center sm:text-left">
                    <div className="flex-shrink-0 w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-3 sm:mb-0">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <div
                        className="font-semibold text-lg"
                        data-testid="contact-email-label"
                      >
                        Email Us
                      </div>
                      <div
                        className="text-muted-foreground text-sm sm:text-base break-words"
                        data-testid="contact-email"
                      >
                        {COMPANY_INFO.email}
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-4 text-center sm:text-left">
                    <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-3 sm:mb-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div
                        className="font-semibold text-lg"
                        data-testid="contact-address-label"
                      >
                        Visit Us
                      </div>
                      <div
                        className="text-muted-foreground text-sm sm:text-base"
                        data-testid="contact-address"
                      >
                        {COMPANY_INFO.address.street},{" "}
                        {COMPANY_INFO.address.city},{" "}
                        {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip}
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
                      <div
                        className="text-sm font-semibold"
                        data-testid="social-proof-clients"
                      >
                        20+ Happy Clients
                      </div>
                      <div
                        className="text-xs text-muted-foreground"
                        data-testid="social-proof-response"
                      >
                        Average response time: 2 hours
                      </div>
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
