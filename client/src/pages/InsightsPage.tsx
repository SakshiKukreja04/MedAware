import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Download, Calendar } from "lucide-react";
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const InsightsPage = () => {
  // Mock data for charts
  const symptomTrendData = [
    { date: "Mon", intensity: 3 },
    { date: "Tue", intensity: 5 },
    { date: "Wed", intensity: 4 },
    { date: "Thu", intensity: 3 },
    { date: "Fri", intensity: 2 },
    { date: "Sat", intensity: 2 },
    { date: "Sun", intensity: 1 },
  ];

  const sideEffectData = [
    { name: "Digestive", value: 35, color: "#10b981" },
    { name: "Neurological", value: 25, color: "#38bdf8" },
    { name: "Skin", value: 20, color: "#a855f7" },
    { name: "Other", value: 20, color: "#f59e0b" },
  ];

  const aiAdviceHistory = [
    {
      date: "Today",
      advice: "Consider taking Metformin with food to reduce nausea",
      status: "Active",
    },
    {
      date: "Yesterday",
      advice: "Headache intensity decreasing - continue current treatment",
      status: "Resolved",
    },
    {
      date: "3 days ago",
      advice: "Maintain hydration levels for better medication absorption",
      status: "Active",
    },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-7 w-7 text-primary" />
                <h1 className="text-3xl font-bold text-foreground">Health Insights</h1>
              </div>
              <p className="text-muted-foreground">
                Visualize your health data and track your progress
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Last 7 Days
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Average Symptom Intensity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-primary">2.9/10</p>
                <p className="text-sm text-muted-foreground mt-1">Down 15% from last week</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Medication Adherence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-secondary">94%</p>
                <p className="text-sm text-muted-foreground mt-1">Excellent compliance rate</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-accent">3</p>
                <p className="text-sm text-muted-foreground mt-1">Active suggestions</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Symptom Intensity Trend</CardTitle>
                <CardDescription>Your symptom intensity over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={symptomTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="intensity"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ fill: "#10b981", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Side Effect Categories</CardTitle>
                <CardDescription>Distribution of reported side effects</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={sideEffectData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry: any) => `${entry.name} ${(entry.percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {sideEffectData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* AI Advice History */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>AI Advice History</CardTitle>
              <CardDescription>Personalized recommendations from your AI assistant</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiAdviceHistory.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-muted rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">{item.date}</span>
                        <span
                          className={`px-2 py-0.5 text-xs rounded-full ${
                            item.status === "Active"
                              ? "bg-primary/20 text-primary"
                              : "bg-muted-foreground/20 text-muted-foreground"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.advice}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default InsightsPage;
