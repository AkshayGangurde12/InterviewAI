import { AlertCircle, Brain, Globe, Users } from "lucide-react";

const ProblemSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center space-y-6 mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20">
            <AlertCircle className="w-4 h-4 text-destructive" />
            <span className="text-sm font-medium">Common Challenge</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold">
            Dealing with Interview <span className="gradient-text">Anxiety?</span>
            <br />
            You Shouldn't Have To
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Job interviews are a nerve-wracking experience for everyone. Plenty of job seekers, especially non-native English speakers, find interviews daunting. If you struggle with English communication, we're here to turn your challenges into strengths! 🚀
          </p>
        </div>
        
        {/* Pain points grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow animate-fade-in-up">
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Lack of Preparation</h3>
            <p className="text-muted-foreground">
              Without practice, even the best candidates freeze when asked tough questions
            </p>
          </div>
          
          <div className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4">
              <Globe className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Language Barriers</h3>
            <p className="text-muted-foreground">
              Non-native speakers often struggle with fluency, pronunciation, and finding the right words
            </p>
          </div>
          
          <div className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4">
              <Users className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">No Real Feedback</h3>
            <p className="text-muted-foreground">
              Friends and family can't give you the professional insights that recruiters provide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;