import Sidebar from "@/components/Sidebar";
import MedicationForm from "@/components/MedicationForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pill } from "lucide-react";

const LogMedicationPage = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-elevated">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Pill className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Add New Medication</CardTitle>
              </div>
              <CardDescription>
                Keep track of your medications to get personalized insights and safety alerts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MedicationForm />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default LogMedicationPage;
