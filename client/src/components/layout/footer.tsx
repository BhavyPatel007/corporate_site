import { Link } from "wouter";
import { Facebook, Linkedin, Twitter } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";

const services = [
  "Website Creation",
  "Website Optimization",
  "Local SEO",
  "Digital Marketing",
  "Mobile Optimization",
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Our Process", href: "/process" },
  { name: "Case Studies", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-background py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div
              className="text-xl md:text-2xl font-serif font-bold gradient-text"
              data-testid="footer-logo"
            >
              Aurora Digital
            </div>
            <p
              className="text-sm text-muted-foreground leading-relaxed"
              data-testid="footer-description"
            >
              We help businesses grow revenue, attract more customers, and
              achieve measurable results through strategic digital marketing.
            </p>
            <div className="flex space-x-4">
              <a
                href={COMPANY_INFO.social.linkedin}
                className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/30 transition-colors"
                data-testid="social-linkedin"
              >
                <Linkedin className="w-5 h-5 text-primary" />
              </a>
              <a
                href={COMPANY_INFO.social.twitter}
                className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/30 transition-colors"
                data-testid="social-twitter"
              >
                <Twitter className="w-5 h-5 text-primary" />
              </a>
              <a
                href={COMPANY_INFO.social.facebook}
                className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/30 transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4
              className="font-serif font-semibold"
              data-testid="footer-services-title"
            >
              Services
            </h4>
            <div className="space-y-2 text-sm">
              {services.map((service) => (
                <div
                  key={service}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid={`footer-service-${service
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {service}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4
              className="font-serif font-semibold"
              data-testid="footer-company-title"
            >
              Company
            </h4>
            <div className="space-y-2 text-sm">
              {company.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                  data-testid={`footer-link-${item.name
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4
              className="font-serif font-semibold"
              data-testid="footer-contact-title"
            >
              Contact Info
            </h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div data-testid="footer-address-street">
                {COMPANY_INFO.address.street}
              </div>
              <div data-testid="footer-address-city">
                {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state}{" "}
                {COMPANY_INFO.address.zip}
              </div>
              <div data-testid="footer-phone">{COMPANY_INFO.phone}</div>
              <div data-testid="footer-email">{COMPANY_INFO.email}</div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p
            className="text-sm text-muted-foreground"
            data-testid="footer-copyright"
          >
            © 2025 Aurora Digital. All rights reserved. |
            <a
              href="#"
              className="hover:text-foreground transition-colors ml-1"
              data-testid="footer-privacy"
            >
              Privacy Policy
            </a>{" "}
            |
            <a
              href="#"
              className="hover:text-foreground transition-colors ml-1"
              data-testid="footer-terms"
            >
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
