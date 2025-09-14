import { Search, Settings, Rocket, ArrowRight } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/glassmorphism-card";

export function ProcessSteps() {
  const steps = [
    {
      number: 1,
      icon: Search,
      title: "Audit",
      description:
        "Comprehensive analysis of your current digital presence, competitors, and market opportunities.",
      color: "primary",
      items: [
        "Website performance analysis",
        "SEO and conversion rate review",
        "Competitor landscape mapping",
        "Growth opportunity identification",
      ],
    },
    {
      number: 2,
      icon: Settings,
      title: "Optimize",
      description:
        "Strategic implementation of improvements based on audit findings and industry best practices.",
      color: "accent",
      items: [
        "Website speed & mobile optimization",
        "Content and SEO improvements",
        "Conversion funnel enhancement",
        "Analytics and tracking setup",
      ],
    },
    {
      number: 3,
      icon: Rocket,
      title: "Convert",
      description:
        "Launch optimized campaigns and continuously refine based on performance data and user behavior.",
      color: "primary",
      items: [
        "Marketing campaign launch",
        "Performance monitoring & reporting",
        "Continuous optimization cycles",
        "Revenue growth tracking",
      ],
    },
  ];

  const timeline = [
    { period: "Week 1-2", phase: "Audit & Strategy", color: "primary" },
    { period: "Week 3-8", phase: "Implementation", color: "accent" },
    { period: "Ongoing", phase: "Growth & Optimization", color: "primary" },
  ];

  return (
    <div className="space-y-12 lg:space-y-16">
      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        {steps.map((step, index) => (
          <div key={step.title} className="relative">
            <GlassmorphismCard className="p-6 lg:p-8 space-y-6 h-full">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto relative">
                  <step.icon className={`w-8 h-8 text-${step.color}`} />
                  <div
                    className={`absolute -top-2 -right-2 w-8 h-8 bg-${step.color} text-${step.color}-foreground rounded-full flex items-center justify-center text-sm font-bold`}
                  >
                    {step.number}
                  </div>
                </div>
                <h3
                  className="text-xl lg:text-2xl font-serif font-bold"
                  data-testid={`step-${step.number}-title`}
                >
                  {step.title}
                </h3>
                <p
                  className="text-muted-foreground"
                  data-testid={`step-${step.number}-description`}
                >
                  {step.description}
                </p>
              </div>

              <div className="space-y-3">
                {step.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center space-x-3">
                    <div
                      className={`w-2 h-2 bg-${step.color} rounded-full flex-shrink-0`}
                    ></div>
                    <span
                      className="text-sm"
                      data-testid={`step-${step.number}-item-${itemIndex + 1}`}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </GlassmorphismCard>

            {/* Connecting line to next step */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -right-[32px] w-8 h-0.5 bg-gradient-to-r from-primary to-accent transform -translate-y-1/2"></div>
            )}
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="w-full">
        <GlassmorphismCard className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-6 p-4 lg:p-6 w-full">
          {timeline.map((phase, index) => (
            <div
              key={phase.period}
              className="flex flex-col lg:flex-row items-center lg:items-center gap-3 lg:gap-6"
            >
              {/* Period + Phase */}
              <div className="flex flex-col items-center lg:items-center text-center lg:text-left">
                <div
                  className={`text-lg sm:text-xl lg:text-2xl font-bold text-${phase.color}`}
                  data-testid={`timeline-${index + 1}-period`}
                >
                  {phase.period}
                </div>
                <div
                  className="text-sm sm:text-base text-muted-foreground"
                  data-testid={`timeline-${index + 1}-phase`}
                >
                  {phase.phase}
                </div>
              </div>

              {/* Arrow */}
              {index < timeline.length - 1 && (
                <>
                  {/* Desktop (horizontal arrow) */}
                  <ArrowRight className="hidden lg:inline-block w-5 h-5 text-muted-foreground mx-2" />

                  {/* Mobile (down arrow) */}
                  <svg
                    className="lg:hidden w-5 h-5 text-muted-foreground mt-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </>
              )}
            </div>
          ))}
        </GlassmorphismCard>
      </div>
    </div>
  );
}
