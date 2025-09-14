import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { Link } from "wouter";
import { HERO_HEADLINES, HERO_SUBHEADLINES } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="min-h-screen hero-gradient relative overflow-hidden pt-20">
      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-4 lg:left-10 w-24 h-24 lg:w-32 lg:h-32 bg-primary/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute top-40 right-4 lg:right-20 w-32 h-32 lg:w-48 lg:h-48 bg-accent/10 rounded-full blur-xl animate-float" style={{animationDelay: '-2s'}}></div>
      <div className="absolute bottom-20 left-1/3 w-16 h-16 lg:w-24 lg:h-24 bg-primary/5 rounded-full blur-xl animate-float" style={{animationDelay: '-4s'}}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="space-y-4 lg:space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold leading-tight animate-slide-up" data-testid="hero-headline">
                <span className="text-foreground">Transform Your</span><br />
                <span className="gradient-text">Digital Presence</span><br />
                <span className="text-foreground">Into Revenue</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0 animate-fade-in" data-testid="hero-subheadline" style={{animationDelay: '0.2s'}}>
                {HERO_SUBHEADLINES.primary}
              </p>
            </div>
            
            {/* Dual pathway CTAs */}
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <GlassmorphismCard className="p-4 lg:p-6 transition-smooth hover-lift animate-fade-in" hover style={{animationDelay: '0.4s'}}>
                  <div className="text-center space-y-3">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <i className="fas fa-globe text-2xl text-accent"></i>
                    </div>
                    <h3 className="font-serif font-semibold text-base lg:text-lg" data-testid="pathway-new-title">Need a Website?</h3>
                    <p className="text-sm text-muted-foreground" data-testid="pathway-new-description">Start from scratch with a conversion-optimized design</p>
                    <Button 
                      asChild
                      className="w-full btn-primary"
                      data-testid="button-new-website"
                    >
                      <Link href="/contact">Get Started</Link>
                    </Button>
                  </div>
                </GlassmorphismCard>
                
                <GlassmorphismCard className="p-4 lg:p-6 transition-smooth hover-lift animate-fade-in" hover style={{animationDelay: '0.6s'}}>
                  <div className="text-center space-y-3">
                    <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <i className="fas fa-chart-line text-2xl text-accent"></i>
                    </div>
                    <h3 className="font-serif font-semibold text-base lg:text-lg" data-testid="pathway-optimize-title">Improve Your Website?</h3>
                    <p className="text-sm text-muted-foreground" data-testid="pathway-optimize-description">Optimize your existing site for better results</p>
                    <Button 
                      asChild
                      className="w-full btn-primary"
                      data-testid="button-optimize-website"
                    >
                      <Link href="/contact">Get Audit</Link>
                    </Button>
                  </div>
                </GlassmorphismCard>
              </div>
              
              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground flex items-center justify-center gap-2" data-testid="hero-social-proof">
                  <Star className="w-4 h-4 text-accent fill-current" />
                  Helping 20+ companies grow • Consistently delivering 30% more leads
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            {/* Professional team working on digital marketing strategies */}
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Professional team collaborating on digital marketing strategies" 
              className="rounded-2xl shadow-2xl w-full animate-glow"
              data-testid="hero-image"
            />
            
            {/* Floating stats cards */}
            <GlassmorphismCard className="absolute -top-3 -left-3 lg:-top-6 lg:-left-6 p-3 lg:p-4">
              <div className="text-center">
                <div className="text-xl lg:text-2xl font-bold text-primary" data-testid="stat-revenue">+127%</div>
                <div className="text-xs text-muted-foreground" data-testid="stat-revenue-label">Revenue Growth</div>
              </div>
            </GlassmorphismCard>
            
            <GlassmorphismCard className="absolute -bottom-3 -right-3 lg:-bottom-6 lg:-right-6 p-3 lg:p-4">
              <div className="text-center">
                <div className="text-xl lg:text-2xl font-bold text-accent" data-testid="stat-roi">6 Mo</div>
                <div className="text-xs text-muted-foreground" data-testid="stat-roi-label">Average ROI</div>
              </div>
            </GlassmorphismCard>
          </div>
        </div>
      </div>
    </section>
  );
}
