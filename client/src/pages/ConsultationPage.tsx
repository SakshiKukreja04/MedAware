import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Video, Phone, AlertCircle, CheckCircle } from "lucide-react";

const ConsultationPage = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-7 w-7 text-accent" />
              <h1 className="text-3xl font-bold text-foreground">Teleconsultation</h1>
            </div>
            <p className="text-muted-foreground">
              Connect with healthcare providers for professional guidance
            </p>
          </div>

          {/* AI Recommendation */}
          <Card className="bg-accent/10 border-accent shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">
                    Consultation Recommended by AI
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Based on your recent symptom reports and medication history, our AI recommends 
                    speaking with a healthcare provider to discuss potential adjustments to your treatment plan.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <span>Moderate symptom intensity detected</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <span>Possible medication interaction identified</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <span>Professional evaluation recommended within 48 hours</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Consultation Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="shadow-card hover:shadow-elevated transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Video Consultation</CardTitle>
                <CardDescription>
                  Face-to-face virtual appointment with a healthcare provider
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm space-y-1">
                    <p className="text-muted-foreground">Duration: 30 minutes</p>
                    <p className="text-muted-foreground">Availability: Today, 2:00 PM onwards</p>
                    <p className="font-semibold text-foreground">Cost: $49</p>
                  </div>
                  <Button className="w-full">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Video Call
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-elevated transition-shadow">
              <CardHeader>
                <div className="bg-secondary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Phone Consultation</CardTitle>
                <CardDescription>
                  Quick phone call consultation with a healthcare professional
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm space-y-1">
                    <p className="text-muted-foreground">Duration: 15 minutes</p>
                    <p className="text-muted-foreground">Availability: Today, 1:00 PM onwards</p>
                    <p className="font-semibold text-foreground">Cost: $29</p>
                  </div>
                  <Button className="w-full" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Phone Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Information */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>What to Expect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Choose Your Appointment</h4>
                  <p className="text-sm text-muted-foreground">
                    Select a convenient time slot for your consultation
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Share Your Health Data</h4>
                  <p className="text-sm text-muted-foreground">
                    Your medication and symptom history will be securely shared with the provider
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Connect with Provider</h4>
                  <p className="text-sm text-muted-foreground">
                    Receive professional medical advice and treatment recommendations
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Follow-Up Care</h4>
                  <p className="text-sm text-muted-foreground">
                    Get a summary and action plan integrated with your MedAware dashboard
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ConsultationPage;
