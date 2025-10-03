import { MessageSquare, BarChart3, BookOpen, Zap, Clock, Shield } from "lucide-react";
import Card3D from "@/components/Card3D";

const features = [
  {
    icon: MessageSquare,
    title: "Real-Time AI Feedback",
    description: "Get instant analysis of your answers, speaking pace, and communication style",
    color: "text-primary"
  },
  {
    icon: BarChart3,
    title: "Comprehensive Analytics",
    description: "Track your progress with detailed metrics on fluency, vocabulary, and grammar",
    color: "text-accent"
  },
  {
    icon: BookOpen,
    title: "Industry-Specific Questions",
    description: "Practice with questions tailored to your field and experience level",
    color: "text-primary"
  },
  {
    icon: Zap,
    title: "Instant Practice Sessions",
    description: "Start practicing immediately, no scheduling or waiting required",
    color: "text-accent"
  },
  {
    icon: Clock,
    title: "Flexible Timing",
    description: "Practice anytime, anywhere, at your own pace",
    color: "text-primary"
  },
  {
    icon: Shield,
    title: "Safe Environment",
    description: "Build confidence in a judgment-free space before the real interview",
    color: "text-accent"
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center space-y-6 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            Everything You Need to{" "}
            <span className="gradient-text">Succeed</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform gives you the tools and insights to master any interview
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card3D 
              key={index}
              className="p-8 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;