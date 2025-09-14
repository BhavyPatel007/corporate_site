import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  businessType: string;
  interests: string[];
  goals: string;
}

export function ContactForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    businessType: "",
    interests: [],
    goals: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // TODO: Implement actual form submission to CRM or email service
    console.log("Form submitted:", formData);
    
    toast({
      title: "Thank you for your submission!",
      description: "We'll contact you within 2 hours to schedule your strategy session."
    });

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      businessType: "",
      interests: [],
      goals: ""
    });
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      interests: checked 
        ? [...prev.interests, interest]
        : prev.interests.filter(i => i !== interest)
    }));
  };

  const interests = [
    "New Website",
    "Website Optimization", 
    "SEO Services",
    "Digital Marketing"
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-xl lg:text-2xl font-serif font-bold" data-testid="form-title">
          Get Your Free Strategy Session
        </h3>
        <p className="text-sm text-muted-foreground" data-testid="form-subtitle">
          30-minute consultation to discuss your goals and growth opportunities
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4" data-testid="contact-form">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName" className="block text-sm font-medium mb-2">
              First Name *
            </Label>
            <Input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              placeholder="John"
              className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
              data-testid="input-firstName"
              required
            />
          </div>
          <div>
            <Label htmlFor="lastName" className="block text-sm font-medium mb-2">
              Last Name *
            </Label>
            <Input
              id="lastName"
              type="text"
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              placeholder="Doe"
              className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
              data-testid="input-lastName"
              required
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="email" className="block text-sm font-medium mb-2">
            Business Email *
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            placeholder="john@business.com"
            className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
            data-testid="input-email"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="phone" className="block text-sm font-medium mb-2">
            Phone Number *
          </Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            placeholder="(615) 455-1905"
            className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
            data-testid="input-phone"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="businessType" className="block text-sm font-medium mb-2">
            Business Type
          </Label>
          <Select value={formData.businessType} onValueChange={(value) => handleInputChange("businessType", value)}>
            <SelectTrigger className="w-full px-4 py-3 bg-background border border-border rounded-xl" data-testid="select-businessType">
              <SelectValue placeholder="Select your industry" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="restaurant">Restaurant/Food Service</SelectItem>
              <SelectItem value="professional">Professional Services</SelectItem>
              <SelectItem value="healthcare">Healthcare</SelectItem>
              <SelectItem value="retail">Retail/E-commerce</SelectItem>
              <SelectItem value="realestate">Real Estate</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label className="block text-sm font-medium mb-2">
            I'm interested in...
          </Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-2">
            {interests.map((interest) => (
              <div key={interest} className="flex items-center space-x-3 py-1">
                <Checkbox
                  id={interest}
                  checked={formData.interests.includes(interest)}
                  onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                  data-testid={`checkbox-${interest.toLowerCase().replace(/\s+/g, '-')}`}
                />
                <Label htmlFor={interest} className="text-sm cursor-pointer leading-relaxed">
                  {interest}
                </Label>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <Label htmlFor="goals" className="block text-sm font-medium mb-2">
            Tell us about your goals
          </Label>
          <Textarea
            id="goals"
            value={formData.goals}
            onChange={(e) => handleInputChange("goals", e.target.value)}
            rows={3}
            placeholder="What are your main business goals for the next 6-12 months?"
            className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
            data-testid="textarea-goals"
          />
        </div>
        
        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-primary to-accent text-white py-4 rounded-xl font-semibold hover:from-primary/90 hover:to-accent/90 transition-all transform hover:scale-105"
          data-testid="button-submit"
        >
          Get My Free Strategy Session
        </Button>
        
        <div className="text-center">
          <p className="text-xs text-muted-foreground" data-testid="privacy-notice">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </form>
    </div>
  );
}
