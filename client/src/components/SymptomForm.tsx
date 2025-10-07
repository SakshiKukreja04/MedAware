import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import axios from "axios";

const SymptomForm = () => {
  const navigate = useNavigate();
  const [symptomDescription, setSymptomDescription] = useState("");
  const [intensity, setIntensity] = useState([5]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!symptomDescription.trim()) {
      toast.error("Please describe your symptoms");
      return;
    }

    setIsSubmitting(true);

    try {
      // Mock API call
      await axios.post("/api/symptom", {
        description: symptomDescription,
        intensity: intensity[0],
        timestamp: new Date().toISOString(),
      });

      toast.success("Symptom logged successfully!");
      navigate("/assistant");
    } catch (error) {
      toast.error("Failed to log symptom. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="space-y-2">
        <Label htmlFor="symptoms">How are you feeling? Describe your symptoms</Label>
        <Textarea
          id="symptoms"
          value={symptomDescription}
          onChange={(e) => setSymptomDescription(e.target.value)}
          placeholder="E.g., I've been experiencing headaches and nausea since this morning..."
          className="min-h-[150px] resize-none"
        />
      </div>

      <div className="space-y-4">
        <Label>Symptom Intensity (1-10)</Label>
        <div className="flex items-center gap-4">
          <Slider
            value={intensity}
            onValueChange={setIntensity}
            min={1}
            max={10}
            step={1}
            className="flex-1"
          />
          <span className="text-2xl font-semibold text-primary w-12 text-center">
            {intensity[0]}
          </span>
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Mild</span>
          <span>Moderate</span>
          <span>Severe</span>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Logging..." : "Log Symptom"}
      </Button>
    </form>
  );
};

export default SymptomForm;
