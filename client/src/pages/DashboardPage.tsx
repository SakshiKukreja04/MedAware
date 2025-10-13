import { useNavigate } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pill, Activity, Brain, Plus, TrendingUp, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { signOutUser } = useAuth();

  const handleSignOut = async () => {
    await signOutUser();
    navigate("/login");
  };

  const medications = [
    { name: "Aspirin", dosage: "100mg", frequency: "Once daily", nextDose: "8:00 AM" },
    { name: "Metformin", dosage: "500mg", frequency: "Twice daily", nextDose: "12:00 PM" },
  ];

  const recentSymptoms = [
    { symptom: "Mild headache", intensity: 3, date: "Today, 10:30 AM" },
    { symptom: "Nausea", intensity: 5, date: "Yesterday, 3:00 PM" },
  ];

  const aiInsights = [
    {
      type: "info",
      message: "Your symptom patterns show improvement over the last week. Keep up the good work!",
    },
    {
      type: "warning",
      message: "Mild nausea reported after Metformin dose. Consider taking it with food.",
    },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Welcome Back!</h1>
              <p className="text-muted-foreground mt-1">
                Here's your health overview for today
              </p>
            </div>
            <Button variant="ghost" onClick={handleSignOut}>Sign out</Button>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              onClick={() => navigate("/log-medication")}
              className="h-auto py-6 justify-start"
              variant="outline"
            >
              <Plus className="h-5 w-5 mr-2" />
              <span className="text-lg">Log Medication</span>
            </Button>
            <Button
              onClick={() => navigate("/log-symptom")}
              className="h-auto py-6 justify-start"
              variant="outline"
            >
              <Plus className="h-5 w-5 mr-2" />
              <span className="text-lg">Log Symptom</span>
            </Button>
            <Button
              onClick={() => navigate("/assistant")}
              className="h-auto py-6 justify-start"
            >
              <Brain className="h-5 w-5 mr-2" />
              <span className="text-lg">Chat with AI</span>
            </Button>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Medication Summary */}
            <Card className="lg:col-span-2 shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Pill className="h-5 w-5 text-primary" />
                    <CardTitle>Your Medications</CardTitle>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => navigate("/log-medication")}>
                    Add New
                  </Button>
                </div>
                <CardDescription>Active medications and schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {medications.map((med, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-muted rounded-lg"
                    >
                      <div>
                        <h4 className="font-semibold text-foreground">{med.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {med.dosage} • {med.frequency}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-primary">Next dose</p>
                        <p className="text-sm text-muted-foreground">{med.nextDose}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-accent" />
                  <CardTitle>AI Insights</CardTitle>
                </div>
                <CardDescription>Personalized recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiInsights.map((insight, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        insight.type === "warning"
                          ? "bg-accent/10 border-accent"
                          : "bg-primary/10 border-primary"
                      }`}
                    >
                      <div className="flex gap-2">
                        <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                        <p className="text-sm">{insight.message}</p>
                      </div>
                    </div>
                  ))}
                  <Button
                    variant="link"
                    className="w-full"
                    onClick={() => navigate("/insights")}
                  >
                    View All Insights
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Symptoms */}
            <Card className="lg:col-span-2 shadow-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-secondary" />
                  <CardTitle>Recent Symptoms</CardTitle>
                </div>
                <CardDescription>Track your symptom history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSymptoms.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-muted rounded-lg"
                    >
                      <div>
                        <h4 className="font-semibold text-foreground">{item.symptom}</h4>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">Intensity</p>
                        <p className="text-2xl font-bold text-secondary">{item.intensity}/10</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Symptom Trends */}
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <CardTitle>Your Progress</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-6 bg-primary/10 rounded-lg">
                    <p className="text-4xl font-bold text-primary mb-2">78%</p>
                    <p className="text-sm text-muted-foreground">Overall Health Score</p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => navigate("/insights")}
                  >
                    View Detailed Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
