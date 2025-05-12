
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePatients, Patient } from "@/contexts/PatientContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, FileText, Save, ArrowLeft, Loader2 } from "lucide-react";
import { format } from "date-fns";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";

const CreateMedicalReport = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const { user } = useAuth();
  const { getPatientById, addMedicalReport, isLoading } = usePatients();
  const navigate = useNavigate();
  
  const [patient, setPatient] = useState<Patient | undefined>(undefined);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    diagnosis: "",
    treatment: "",
    notes: "",
    followUpDate: undefined as Date | undefined,
    attachments: [] as string[]
  });

  useEffect(() => {
    if (patientId) {
      const patientData = getPatientById(patientId);
      setPatient(patientData);
    }
  }, [patientId, getPatientById]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (date: Date | undefined) => {
    setFormData(prev => ({ ...prev, followUpDate: date }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!patient || !user) return;
    
    setIsSaving(true);
    try {
      const report = {
        patient_id: patient.id,
        doctor_name: user.name,
        hospital: patient.hospital,
        date: new Date().toISOString().split('T')[0],
        diagnosis: formData.diagnosis,
        treatment: formData.treatment,
        notes: formData.notes || undefined,
        follow_up: formData.followUpDate ? format(formData.followUpDate, 'yyyy-MM-dd') : undefined,
        attachments: formData.attachments.length > 0 ? formData.attachments : undefined
      };
      
      const newReport = await addMedicalReport(report);
      
      toast.success(`Medical report created successfully`);
      navigate(`/reports/${newReport.id}`);
    } catch (error) {
      console.error("Error creating medical report:", error);
      toast.error("Failed to create medical report");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !patient) {
    return (
      <div className="container max-w-3xl mx-auto py-8 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-medical-primary" />
      </div>
    );
  }

  return (
    <div className="container max-w-3xl mx-auto">
      <div className="flex items-center mb-6">
        <Button variant="outline" size="icon" onClick={() => navigate(-1)} className="mr-4">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">New Medical Report</h1>
          <p className="text-muted-foreground">
            Create a medical report for {patient.name}
          </p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Patient Info Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Patient Information</CardTitle>
              <CardDescription>Review patient details before creating a report</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Name</div>
                  <div>{patient.name}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Patient ID</div>
                  <div className="font-mono text-sm">{patient.id}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Age / Gender</div>
                  <div>{patient.age} years / {patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Blood Type</div>
                  <div>{patient.bloodType}</div>
                </div>
              </div>
              
              {patient.medical_conditions && patient.medical_conditions.length > 0 && (
                <div className="mt-4">
                  <div className="text-sm text-muted-foreground mb-1">Medical Conditions</div>
                  <div>{patient.medical_conditions.join(', ')}</div>
                </div>
              )}
              
              {patient.allergies && patient.allergies.length > 0 && (
                <div className="mt-2">
                  <div className="text-sm text-muted-foreground mb-1 text-medical-alert">Allergies</div>
                  <div className="text-medical-alert">{patient.allergies.join(', ')}</div>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Report Form */}
          <Card>
            <CardHeader>
              <CardTitle>Medical Report Details</CardTitle>
              <CardDescription>Enter the medical findings and treatment plan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnosis <span className="text-medical-alert">*</span></Label>
                <Input
                  id="diagnosis"
                  name="diagnosis"
                  value={formData.diagnosis}
                  onChange={handleInputChange}
                  placeholder="Primary diagnosis"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="treatment">Treatment Plan <span className="text-medical-alert">*</span></Label>
                <Textarea
                  id="treatment"
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleInputChange}
                  placeholder="Describe the treatment plan in detail"
                  rows={4}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any additional information or observations"
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="followup">Follow-up Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="followup"
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.followUpDate ? format(formData.followUpDate, "PPP") : "Select a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={formData.followUpDate}
                      onSelect={handleDateChange}
                      initialFocus
                      disabled={(date) => date < new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="flex justify-end mt-6 space-x-4">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={isSaving || !formData.diagnosis || !formData.treatment}
            className="bg-medical-primary hover:bg-medical-dark"
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Medical Report
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateMedicalReport;
