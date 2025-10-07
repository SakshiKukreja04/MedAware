import Sidebar from "@/components/Sidebar";
import ChatBox from "@/components/ChatBox";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Calendar, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AssistantPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Brain className="h-7 w-7 text-accent" />
              <h1 className="text-3xl font-bold text-foreground">AI Health Assistant</h1>
            </div>
            <p className="text-muted-foreground">
              Ask me anything about your medications, symptoms, or health concerns
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ChatBox />
            </div>

            <div className="space-y-4">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate("/consultation")}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Consultation
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate("/insights")}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Insights
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg">Context</CardTitle>
                  <CardDescription>Information I'm using</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="font-medium mb-1">Active Medications</p>
                    <p className="text-muted-foreground">2 medications on record</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="font-medium mb-1">Recent Symptoms</p>
                    <p className="text-muted-foreground">3 symptoms logged this week</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="font-medium mb-1">Health Profile</p>
                    <p className="text-muted-foreground">Age, conditions, allergies</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary/10 border-primary shadow-card">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Brain className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium mb-1">AI-Powered Analysis</p>
                      <p className="text-xs text-muted-foreground">
                        I analyze your health data to provide personalized recommendations and early alerts
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AssistantPage;
