import { Play, MessageCircle, LineChart, Trophy } from "lucide-react";

const steps = [
  {
    icon: Play,
    number: "01",
    title: "Start a Session",
    description: "Choose your industry, role, and experience level to get personalized questions"
  },
  {
    icon: MessageCircle,
    number: "02",
    title: "Answer Questions",
    description: "Respond to AI-generated interview questions using your microphone"
  },
  {
    icon: LineChart,
    number: "03",
    title: "Get Instant Feedback",
    description: "Receive detailed analysis on your communication, fluency, and content"
  },
  {
    icon: Trophy,
    number: "04",
    title: "Improve & Repeat",
    description: "Track your progress and practice until you feel confident"
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center space-y-6 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get interview-ready in 4 simple steps
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary to-accent opacity-20"></div>
              )}
              
              <div className="relative text-center space-y-4">
                {/* Icon circle */}
                <div className="relative mx-auto w-24 h-24 rounded-full gradient-primary flex items-center justify-center">
                  <step.icon className="w-10 h-10 text-white" />
                  <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>
                </div>
                
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;