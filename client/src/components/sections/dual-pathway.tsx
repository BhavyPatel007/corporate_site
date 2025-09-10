import { Globe, TrendingUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";
import { Link } from "wouter";

export function DualPathwaySection() {
  return (
    <section className="py-12 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif font-bold" data-testid="pathways-title">
            <span className="text-foreground">Our</span>
            <span className="gradient-text"> Services</span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="pathways-subtitle">
            Whether you're starting fresh or optimizing an existing presence, 
            we have the expertise to drive your digital success.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-16">
          {/* New Website Pathway */}
          <GlassmorphismCard className="p-6 lg:p-8 space-y-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl lg:text-2xl font-serif font-bold" data-testid="pathway-creation-title">Website Creation</h3>
              <p className="text-muted-foreground" data-testid="pathway-creation-description">
                Complete digital presence setup for businesses ready to establish their online foundation
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold" data-testid="creation-feature-1-title">Custom Design & Development</div>
                  <div className="text-sm text-muted-foreground" data-testid="creation-feature-1-description">Conversion-optimized websites tailored to your industry</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold" data-testid="creation-feature-2-title">SEO Foundation</div>
                  <div className="text-sm text-muted-foreground" data-testid="creation-feature-2-description">Built-in search optimization for immediate visibility</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold" data-testid="creation-feature-3-title">Lead Generation Setup</div>
                  <div className="text-sm text-muted-foreground" data-testid="creation-feature-3-description">Contact forms and CRM integration from day one</div>
                </div>
              </div>
            </div>
            
            <div className="bg-primary/10 p-4 rounded-xl">
              <div className="text-center">
                <div className="text-sm text-muted-foreground" data-testid="creation-results-label">Typical Results</div>
                <div className="text-lg font-bold text-primary" data-testid="creation-results-value">45+ leads/month within 90 days</div>
              </div>
            </div>
          </GlassmorphismCard>
          
          {/* Website Optimization Pathway */}
          <GlassmorphismCard className="p-6 lg:p-8 space-y-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl lg:text-2xl font-serif font-bold" data-testid="pathway-optimization-title">Website Optimization</h3>
              <p className="text-muted-foreground" data-testid="pathway-optimization-description">
                Transform your existing website into a revenue-generating machine
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold" data-testid="optimization-feature-1-title">Conversion Rate Optimization</div>
                  <div className="text-sm text-muted-foreground" data-testid="optimization-feature-1-description">Data-driven improvements to increase customer actions</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold" data-testid="optimization-feature-2-title">Performance Enhancement</div>
                  <div className="text-sm text-muted-foreground" data-testid="optimization-feature-2-description">Speed and user experience optimizations</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <div className="font-semibold" data-testid="optimization-feature-3-title">Advanced Analytics</div>
                  <div className="text-sm text-muted-foreground" data-testid="optimization-feature-3-description">Comprehensive tracking and reporting setup</div>
                </div>
              </div>
            </div>
            
            <div className="bg-accent/10 p-4 rounded-xl">
              <div className="text-center">
                <div className="text-sm text-muted-foreground" data-testid="optimization-results-label">Typical Results</div>
                <div className="text-lg font-bold text-accent" data-testid="optimization-results-value">+127% conversion improvement</div>
              </div>
            </div>
          </GlassmorphismCard>
        </div>
        
        <div className="text-center">
          <Button 
            asChild
            size="lg"
            className="bg-gradient-to-r from-primary to-accent text-white px-8 py-3 rounded-2xl font-semibold hover:from-primary/90 hover:to-accent/90 transition-all transform hover:scale-105"
            data-testid="pathways-cta"
          >
            <Link href="/contact">Get Your Free Strategy Session</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
