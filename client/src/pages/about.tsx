import { SEOHead } from "@/components/seo/head";
import { StatsSection } from "@/components/sections/stats";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { getPageSEO } from "@/lib/seo-data";
import { ABOUT_SUMMARY, ABOUT_STORY, TESTIMONIALS } from "@/lib/constants";
import { Check, Target, Users, TrendingUp } from "lucide-react";

export default function AboutPage() {
  const seo = getPageSEO("about");

  const usps = [
    {
      icon: Target,
      title: "Revenue Focused",
      description:
        "Every strategy is designed to generate measurable revenue growth and new customers for your business.",
    },
    {
      icon: Users,
      title: "Customer-Centric",
      description:
        "We prioritize strategies that attract, engage, and retain your ideal customers.",
    },
    {
      icon: TrendingUp,
      title: "Measurable Results",
      description:
        "Data-driven approach with clear KPIs, actionable insights, and transparent reporting on your business growth.",
    },
  ];

  const services = [
    {
      title: "Get Found Online",
      description:
        "Attract more customers and make your business visible where it matters most.",
      benefits: [
        "Reach the right audience online",
        "Improve website visibility in search engines",
        "Showcase products/services effectively",
        "Turn visitors into paying customers",
      ],
      kpi: "Up to +120% more visitors",
    },
    {
      title: "Engage Customers",
      description:
        "Connect with your audience on web and mobile platforms to increase loyalty and sales.",
      benefits: [
        "Easy-to-use apps and websites",
        "Smooth browsing experience",
        "Keep customers coming back",
        "Drive more leads and conversions",
      ],
      kpi: "Up to +85% higher engagement",
    },
    {
      title: "Save Time & Grow",
      description:
        "Manage your content and campaigns effortlessly so you can focus on growing your business.",
      benefits: [
        "Easily update website or app",
        "Ensure accurate information",
        "Save time on repetitive tasks",
        "Focus on revenue growth instead of tech issues",
      ],
      kpi: "Up to +150% efficiency improvement",
    },
  ];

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
                  data-testid="about-hero-title"
                >
                  <span className="text-foreground">Empowering Businesses</span>
                  <br />
                  <span className="gradient-text">to Boost Revenue</span>
                  <br />
                  <span className="text-foreground">
                    and Attract Loyal Customers
                  </span>
                </h1>

                <p
                  className="text-xl text-muted-foreground leading-relaxed"
                  data-testid="about-hero-subtitle"
                >
                  We help local businesses increase visibility, conversions, and
                  revenue through our proven audit → optimize → convert process.
                  Book a free 30-minute local revenue audit.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-2xl hover:bg-primary/90 transition-colors"
                  data-testid="cta-audit"
                >
                  Book Free Revenue Audit
                </button>
                <button
                  className="bg-accent text-accent-foreground px-8 py-3 rounded-2xl hover:bg-accent/90 transition-colors"
                  data-testid="cta-learn"
                >
                  Learn About Our Process
                </button>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Aurora Digital team members collaborating in modern office environment"
                className="rounded-2xl shadow-2xl w-full animate-glow"
                data-testid="about-hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2
              className="text-4xl lg:text-5xl font-serif font-bold"
              data-testid="intro-title"
            >
              <span className="text-foreground">About</span>
              <span className="gradient-text"> Aurora Digital</span>
            </h2>

            <p
              className="text-xl text-muted-foreground leading-relaxed"
              data-testid="intro-summary"
            >
              {ABOUT_SUMMARY}
            </p>

            <p
              className="text-lg text-muted-foreground leading-relaxed"
              data-testid="intro-story"
            >
              {ABOUT_STORY}
            </p>

            <StatsSection />
          </div>
        </div>
      </section>

      {/* Unique Selling Points */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <h2
              className="text-4xl lg:text-5xl font-serif font-bold"
              data-testid="usp-title"
            >
              <span className="text-foreground">Why Choose</span>
              <span className="gradient-text"> Aurora Digital?</span>
            </h2>
            <p
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
              data-testid="usp-subtitle"
            >
              Three core principles that drive our success and yours
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {usps.map((usp, index) => (
              <GlassmorphismCard
                key={usp.title}
                className="p-8 text-center space-y-6"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <usp.icon className="w-8 h-8 text-primary" />
                </div>
                <h3
                  className="text-2xl font-serif font-bold"
                  data-testid={`usp-${index + 1}-title`}
                >
                  {usp.title}
                </h3>
                <p
                  className="text-muted-foreground"
                  data-testid={`usp-${index + 1}-description`}
                >
                  {usp.description}
                </p>
              </GlassmorphismCard>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <h2
              className="text-4xl lg:text-5xl font-serif font-bold"
              data-testid="services-title"
            >
              <span className="text-foreground">Our</span>
              <span className="gradient-text"> Services</span>
            </h2>
            <p
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
              data-testid="services-subtitle"
            >
              Comprehensive solutions designed to grow your business, attract
              new customers, and increase revenue
            </p>
          </div>

          <div className="space-y-8">
            {services.map((service, index) => (
              <GlassmorphismCard key={service.title} className="p-8">
                <div className="grid lg:grid-cols-3 gap-8 items-center">
                  <div className="space-y-4">
                    <h3
                      className="text-2xl font-serif font-bold"
                      data-testid={`service-${index + 1}-title`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="text-muted-foreground"
                      data-testid={`service-${index + 1}-description`}
                    >
                      {service.description}
                    </p>
                    <div
                      className="text-lg font-semibold text-accent"
                      data-testid={`service-${index + 1}-kpi`}
                    >
                      {service.kpi}
                    </div>
                  </div>

                  <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                    {service.benefits.map((benefit, benefitIndex) => (
                      <div
                        key={benefitIndex}
                        className="flex items-center space-x-3"
                      >
                        <Check className="w-5 h-5 text-primary flex-shrink-0" />
                        <span
                          className="text-sm"
                          data-testid={`service-${index + 1}-benefit-${
                            benefitIndex + 1
                          }`}
                        >
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassmorphismCard>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Mini */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <h2
              className="text-4xl lg:text-5xl font-serif font-bold"
              data-testid="case-studies-title"
            >
              <span className="text-foreground">Success</span>
              <span className="gradient-text"> Stories</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <GlassmorphismCard
                key={testimonial.name}
                className="p-6 space-y-4"
              >
                <div className="space-y-2">
                  <h4
                    className="font-serif font-semibold text-lg"
                    data-testid={`case-${index + 1}-company`}
                  >
                    <a
                      href={testimonial.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-blue-600"
                    >
                      {testimonial.name}
                    </a>
                  </h4>

                  <p
                    className="text-sm text-muted-foreground"
                    data-testid={`case-${index + 1}-challenge`}
                  >
                    Challenge: {testimonial.challenge}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold">Solution:</div>
                  <p
                    className="text-sm text-muted-foreground"
                    data-testid={`case-${index + 1}-solution`}
                  >
                    {testimonial.content}
                  </p>
                </div>

                <div className="bg-primary/10 p-4 rounded-xl text-center">
                  <div className="text-sm text-muted-foreground">Outcome</div>
                  <div
                    className="text-2xl font-bold text-primary"
                    data-testid={`case-${index + 1}-outcome`}
                  >
                    {testimonial.results}
                  </div>
                </div>
              </GlassmorphismCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <h2
              className="text-4xl lg:text-5xl font-serif font-bold"
              data-testid="cta-title"
            >
              <span className="text-foreground">Ready to Accelerate Your</span>
              <br />
              <span className="gradient-text">Local Revenue?</span>
            </h2>

            <p
              className="text-xl text-muted-foreground"
              data-testid="cta-subtitle"
            >
              Book a free 30-minute strategy session and discover exactly how we
              can help your business grow and increase revenue.
            </p>

            <button
              className="bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-2xl font-semibold hover:from-primary/90 hover:to-accent/90 transition-all transform hover:scale-105"
              data-testid="cta-main"
            >
              Book a Free 30-Minute Local Revenue Audit
            </button>

            <p
              className="text-sm text-muted-foreground"
              data-testid="cta-disclaimer"
            >
              No obligations. No sales pressure. Just actionable insights for
              your business.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
