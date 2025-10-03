import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const benefits = [
  "No credit card required",
  "Free practice sessions",
  "Instant AI feedback",
  "Track your progress"
];

const CTASection = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-10"></div>
      
      {/* Blur shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary blur-shape"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent blur-shape"></div>
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="p-12 rounded-3xl bg-card border border-border shadow-2xl space-y-8 animate-fade-in-up">
          <div className="text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Ace Your Next Interview?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of successful candidates who practiced with our AI-powered platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{benefit}</span>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="hero" size="xl" className="group">
              Start Practicing Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline-hero" size="xl">
              Learn More
            </Button>
          </div>
          
          <p className="text-center text-sm text-muted-foreground">
            ✨ Trusted by 100,000+ job seekers worldwide
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;