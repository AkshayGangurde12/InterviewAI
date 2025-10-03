import { Button } from "@/components/ui/button";
import { Sparkles, TrendingUp, Target, Award } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-hero opacity-20"></div>
      
      {/* Blur shapes */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-primary blur-shape animate-float"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-accent blur-shape animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-pink-400 blur-shape animate-float" style={{ animationDelay: '4s' }}></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">AI-Powered Interview Practice</span>
            </div>
            
            {/* Main heading */}
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Ace Your Next{" "}
              <span className="gradient-text">Job Interview</span>{" "}
              with Zero Stress
            </h1>
            
            {/* Description */}
            <p className="text-xl text-muted-foreground leading-relaxed">
              Build your confidence, sharpen your answers, speak fluent English, and learn how to answer questions like a pro with real-time AI feedback and recruiter suggestions
            </p>
            
            {/* Stats badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-border">
                <TrendingUp className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Fluency</p>
                  <p className="font-semibold">A1-C2</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-border">
                <Target className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Accuracy</p>
                  <p className="font-semibold">95%+</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-border">
                <Award className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">CEFR Level</p>
                  <p className="font-semibold">Tested</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-border">
                <Sparkles className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-muted-foreground">Real-time</p>
                  <p className="font-semibold">Feedback</p>
                </div>
              </div>
            </div>
            
            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="xl">
                Start Mock Interview Now
              </Button>
              <Button variant="outline-hero" size="xl">
                Watch Demo
              </Button>
            </div>
          </div>
          
          {/* Right image */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={heroImage} 
                alt="Professional preparing for job interview" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl bg-card border border-border shadow-xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-lg">1M+</p>
                  <p className="text-sm text-muted-foreground">Practice Sessions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;