import { Star } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { CASE_STUDIES } from "@/lib/constants";

export function PortfolioShowcase() {
  const featuredCase = CASE_STUDIES[0];
  const additionalCases = [
    {
      title: "E-commerce Redesign",
      description: "Local retailer increased online sales by 312%",
      result: "+312% online sales",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      alt: "Modern e-commerce website design with clean layout and product showcase"
    },
    {
      title: "Professional Services",
      description: "Law firm doubled consultation bookings",
      result: "+198% consultations",
      image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      alt: "Professional law firm website with trustworthy design and contact forms"
    },
    {
      title: "Healthcare Practice",
      description: "Medical clinic increased patient bookings by 267%",
      result: "+267% appointments",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      alt: "Medical practice website with appointment booking and patient portal features"
    }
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
              <h3 className="text-xl lg:text-2xl font-serif font-bold" data-testid="featured-title">
                {featuredCase.title}
              </h3>
              <p className="text-muted-foreground" data-testid="featured-description">
                A family-owned restaurant group approached us with outdated websites 
                that weren't driving online orders or reservations.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <div className="text-center p-4 bg-background/50 rounded-xl">
                <div className="text-sm text-muted-foreground" data-testid="featured-metric-1-label">Revenue Increase</div>
                <div className="text-xl lg:text-2xl font-bold text-accent" data-testid="featured-metric-1-value">
                  {featuredCase.results.revenue}
                </div>
              </div>
              <div className="text-center p-4 bg-background/50 rounded-xl">
                <div className="text-sm text-muted-foreground" data-testid="featured-metric-2-label">Online Orders</div>
                <div className="text-xl lg:text-2xl font-bold text-primary" data-testid="featured-metric-2-value">
                  {featuredCase.results.orders}
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-sm" data-testid="featured-solution-1">Complete website redesign with online ordering system</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-sm" data-testid="featured-solution-2">Local SEO optimization for all locations</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-sm" data-testid="featured-solution-3">Google Ads campaign targeting food delivery keywords</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="font-semibold mb-2" data-testid="before-after-title">Before & After</h4>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-xs text-muted-foreground text-center" data-testid="before-label">BEFORE</div>
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                    alt="Before: Outdated restaurant website with poor design and functionality" 
                    className="rounded-lg border-2 border-destructive/30 w-full"
                    data-testid="before-image"
                  />
                </div>
                <div className="space-y-2">
                  <div className="text-xs text-muted-foreground text-center" data-testid="after-label">AFTER</div>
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
              <h4 className="font-serif font-semibold" data-testid={`portfolio-title-${index + 1}`}>
                {item.title}
              </h4>
              <p className="text-sm text-muted-foreground" data-testid={`portfolio-description-${index + 1}`}>
                {item.description}
              </p>
              <div className="text-sm font-semibold text-primary" data-testid={`portfolio-result-${index + 1}`}>
                {item.result}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
