import { Star } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { CASE_STUDIES } from "@/lib/constants";

export function PortfolioShowcase() {
  const featuredCase = CASE_STUDIES[0];
  const additionalCases = [
    {
      title: "DressStyler – Boosted Online Sales for Retailer",
      description:
        "Revamped the store with a modern, mobile-first design and optimized checkout flow.",
      result: "+312% sales • +45% repeat customers",
      link: "https://dressstyler.com/",
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      alt: "Modern e-commerce website design with clean layout and product showcase",
    },
    {
      title: "Infinity Limited – Increased Client Inquiries for Consultancy",
      description:
        "Built a fully dynamic website to showcase case studies, services, and expertise, making it easy for prospective clients to engage.",
      result: "+185% client inquiries • +120% SEO visibility",
      link: "https://www.infinity-limited.com/",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      alt: "Custom dynamic website for engineering and consulting company Infinity Limited",
    },
    {
      title: "Solum SW – Drove More Project Leads for Groundworks Specialist",
      description:
        "Delivered a dynamic website with professional design and easy content management to attract and convert clients.",
      result: "2.5× more project inquiries • +90% SEO traffic",
      link: "https://www.solumsw.com/",
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      alt: "Dynamic website for UK-based groundworks specialist Solum SW",
    },
  ];

  return (
    <div className="space-y-8 lg:space-y-12">
      {/* Featured Case Study */}
      <GlassmorphismCard className="p-6 lg:p-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                <Star className="w-4 h-4" />
                <span data-testid="featured-badge">Featured Success</span>
              </div>
              <h3
                className="text-xl lg:text-2xl font-serif font-bold"
                data-testid="featured-title"
              >
                <a
                  href="https://adamsea.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-primary"
                >
                  {featuredCase.title}
                </a>
              </h3>

              <p
                className="text-muted-foreground"
                data-testid="featured-description"
              >
                Adam Sea, a growing e-commerce platform for boat enthusiasts,
                needed a modern, scalable, and seamless front-end experience to
                engage users and boost online sales. Their existing setup lacked
                performance, intuitive navigation, and conversion-focused
                design.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <div className="text-center p-4 bg-background/50 rounded-xl">
                <div
                  className="text-sm text-muted-foreground"
                  data-testid="featured-metric-1-label"
                >
                  Traffic
                </div>
                <div
                  className="text-xl lg:text-2xl font-bold text-accent"
                  data-testid="featured-metric-1-value"
                >
                  {featuredCase.results.traffic}
                </div>
              </div>
              <div className="text-center p-4 bg-background/50 rounded-xl">
                <div
                  className="text-sm text-muted-foreground"
                  data-testid="featured-metric-2-label"
                >
                  Conversions
                </div>
                <div
                  className="text-xl lg:text-2xl font-bold text-primary"
                  data-testid="featured-metric-2-value"
                >
                  {featuredCase.results.conversions}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-sm" data-testid="featured-solution-1">
                  Complete website redesign with online ordering system
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-sm" data-testid="featured-solution-2">
                  Local SEO optimization for all locations
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-sm" data-testid="featured-solution-3">
                  Google Ads campaign targeting food delivery keywords
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="text-center">
                <h4
                  className="font-semibold mb-2"
                  data-testid="before-after-title"
                >
                  Before & After
                </h4>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div
                    className="text-xs text-muted-foreground text-center"
                    data-testid="before-label"
                  >
                    BEFORE
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                    alt="Before: Outdated restaurant website with poor design and functionality"
                    className="rounded-lg border-2 border-destructive/30 w-full"
                    data-testid="before-image"
                  />
                </div>
                <div className="space-y-2">
                  <div
                    className="text-xs text-muted-foreground text-center"
                    data-testid="after-label"
                  >
                    AFTER
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                    alt="After: Modern restaurant website with online ordering and mobile optimization"
                    className="rounded-lg border-2 border-accent/50 w-full animate-glow"
                    data-testid="after-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlassmorphismCard>

      {/* Additional Portfolio Items */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {additionalCases.map((item, index) => (
          <div
            key={item.title}
            className="card-gradient p-6 rounded-2xl border border-border space-y-4"
            data-testid={`portfolio-item-${index + 1}`}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="rounded-xl w-full h-48 object-cover"
              data-testid={`portfolio-image-${index + 1}`}
            />
            <div className="space-y-2">
              <h4
                className="font-serif font-semibold"
                data-testid={`portfolio-title-${index + 1}`}
              >
                <a
                  href={item.link} // Make sure your portfolio data object has a "link" field
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-primary"
                >
                  {item.title}
                </a>
              </h4>
              <p
                className="text-sm text-muted-foreground"
                data-testid={`portfolio-description-${index + 1}`}
              >
                {item.description}
              </p>
              <div
                className="text-sm font-semibold text-primary"
                data-testid={`portfolio-result-${index + 1}`}
              >
                {item.result}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
