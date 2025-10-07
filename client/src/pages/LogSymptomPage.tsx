import Sidebar from "@/components/Sidebar";
import SymptomForm from "@/components/SymptomForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";

const LogSymptomPage = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-elevated">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-6 w-6 text-secondary" />
                <CardTitle className="text-2xl">How Are You Feeling Today?</CardTitle>
              </div>
              <CardDescription>
                Tracking your symptoms helps our AI identify patterns and potential medication side effects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SymptomForm />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default LogSymptomPage;
