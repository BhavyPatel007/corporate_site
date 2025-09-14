import { Search, Megaphone, Smartphone } from "lucide-react";

export function ServicesGrid() {
  const services = [
    {
      icon: Search,
      title: "Local SEO",
      description: "Dominate local search results and attract nearby customers actively searching for your services.",
      result: "+89% local visibility",
      color: "primary",
      testId: "service-seo"
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      description: "Strategic campaigns across Google Ads, social media, and email to maximize your reach and ROI.",
      result: "4.2x ROAS average",
      color: "accent",
      testId: "service-marketing"
    },
    {
      icon: Smartphone,
      title: "Mobile and Web Optimization",
      description: "Ensure your website performs flawlessly on all devices with mobile-first design principles.",
      result: "+156% mobile conversions",
      color: "primary",
      testId: "service-mobile"
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
      {services.map((service) => (
        <div 
          key={service.title}
          className="card-gradient p-6 rounded-2xl border border-border space-y-4"
          data-testid={service.testId}
        >
          <div className={`w-12 h-12 bg-${service.color}/20 rounded-xl flex items-center justify-center`}>
            <service.icon className={`w-6 h-6 text-${service.color}`} />
          </div>
          <h4 className="font-serif font-semibold text-lg" data-testid={`${service.testId}-title`}>
            {service.title}
          </h4>
          <p className="text-sm text-muted-foreground" data-testid={`${service.testId}-description`}>
            {service.description}
          </p>
          <div className={`text-sm font-semibold text-${service.color}`} data-testid={`${service.testId}-result`}>
            {service.result}
          </div>
        </div>
      ))}
    </div>
  );
}
