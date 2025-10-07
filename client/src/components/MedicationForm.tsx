import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import axios from "axios";

const MedicationForm = () => {
  const navigate = useNavigate();
  const [medicationName, setMedicationName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("");
  const [startDate, setStartDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!medicationName || !dosage || !frequency || !startDate) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Mock API call
      await axios.post("/api/medication", {
        name: medicationName,
        dosage,
        frequency,
        startDate,
      });

      toast.success("Medication added successfully!");
      navigate("/dashboard");
    } catch (error) {
      toast.error("Failed to add medication. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="space-y-2">
        <Label htmlFor="medication">Medication Name *</Label>
        <Input
          id="medication"
          value={medicationName}
          onChange={(e) => setMedicationName(e.target.value)}
          placeholder="E.g., Aspirin"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="dosage">Dosage *</Label>
          <Input
            id="dosage"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
            placeholder="E.g., 500mg"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="frequency">Frequency *</Label>
          <Select value={frequency} onValueChange={setFrequency} required>
            <SelectTrigger>
              <SelectValue placeholder="Select frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="once-daily">Once daily</SelectItem>
              <SelectItem value="twice-daily">Twice daily</SelectItem>
              <SelectItem value="three-times-daily">Three times daily</SelectItem>
              <SelectItem value="as-needed">As needed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="startDate">Start Date *</Label>
        <Input
          id="startDate"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="prescription">Upload Prescription (Optional)</Label>
        <Input id="prescription" type="file" accept="image/*,.pdf" />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add Medication"}
      </Button>
    </form>
  );
};

export default MedicationForm;
