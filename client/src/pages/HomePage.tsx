import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { Heart, Brain, Shield, Calendar, TrendingUp, Clock } from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced algorithms analyze your symptoms and medication interactions in real-time",
    },
    {
      icon: Shield,
      title: "Early Intervention",
      description: "Get timely alerts about potential side effects before they become serious",
    },
    {
      icon: TrendingUp,
      title: "Track Your Health",
      description: "Visualize symptom patterns and medication effectiveness over time",
    },
    {
      icon: Calendar,
      title: "Teleconsultation",
      description: "Connect with healthcare providers when AI detects concerning patterns",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Heart className="h-12 w-12 text-primary" fill="currentColor" />
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              MedAware
            </h1>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
            Your Smart Companion for Safe Medication
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take control of your health with AI-powered medication tracking, symptom monitoring, 
            and personalized insights that keep you safe.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              size="lg"
              onClick={() => navigate("/signup")}
              className="text-lg px-8 py-6"
            >
              Get Started Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/login")}
              className="text-lg px-8 py-6"
            >
              Login
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Everything You Need to Stay Safe
          </h3>
          <p className="text-lg text-muted-foreground">
            Comprehensive tools designed with your health in mind
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-shadow"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-foreground">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            How MedAware Works
          </h3>
          
          <div className="space-y-8">
            {[
              {
                step: "1",
                title: "Log Your Medications",
                description: "Easily add all your current medications with dosages and schedules",
              },
              {
                step: "2",
                title: "Report Symptoms",
                description: "Track how you're feeling with our simple symptom logging system",
              },
              {
                step: "3",
                title: "Get AI Insights",
                description: "Receive personalized analysis and early warnings about potential side effects",
              },
              {
                step: "4",
                title: "Take Action",
                description: "Connect with healthcare providers or adjust your routine based on AI recommendations",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2 text-foreground">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-primary text-primary-foreground rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Take Control of Your Health?
          </h3>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of users who trust MedAware for safer medication management
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate("/signup")}
            className="text-lg px-8 py-6"
          >
            Start Your Journey Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
