
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { usePatients } from "@/contexts/PatientContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Fingerprint, Save, CheckCircle2, Loader2, AlertTriangle } from "lucide-react";

const PatientRegistration = () => {
  const { user } = useAuth();
  const { addPatient } = usePatients();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "male",
    bloodType: "",
    phone: "",
    email: "",
    address: "",
    emergency_contact: "",
    medical_conditions: "",
    allergies: "",
    medications: ""
  });

  // Fingerprint enrollment states
  const [fingerprintStep, setFingerprintStep] = useState(0);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [fingerprintId, setFingerprintId] = useState<string | null>(null);
  const [enrollmentError, setEnrollmentError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFingerprint = async () => {
    setIsEnrolling(true);
    setEnrollmentError(null);
    
    try {
      // Simulate fingerprint enrollment - in reality, this would connect to your hardware
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (fingerprintStep === 0) {
        // First scan successful
        setFingerprintStep(1);
        setIsEnrolling(false);
      } else if (fingerprintStep === 1) {
        // Second scan successful, generate mock fingerprint ID
        await new Promise(resolve => setTimeout(resolve, 1000));
        setFingerprintId(`fp_${Math.floor(Math.random() * 100000)}`);
        setFingerprintStep(2);
        setIsEnrolling(false);
      }
    } catch (error) {
      console.error("Fingerprint enrollment error:", error);
      setEnrollmentError("Failed to enroll fingerprint. Please try again.");
    } finally {
      setIsEnrolling(false);
    }
  };

  const resetFingerprint = () => {
    setFingerprintStep(0);
    setFingerprintId(null);
    setEnrollmentError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Convert form data to match Patient type
      const newPatient = {
        name: formData.name,
        age: parseInt(formData.age),
        gender: formData.gender as "male" | "female" | "other",
        bloodType: formData.bloodType,
        fingerprint_id: fingerprintId,
        phone: formData.phone || undefined,
        email: formData.email || undefined,
        address: formData.address || undefined,
        emergency_contact: formData.emergency_contact || undefined,
        medical_conditions: formData.medical_conditions ? formData.medical_conditions.split(',').map(c => c.trim()) : [],
        allergies: formData.allergies ? formData.allergies.split(',').map(a => a.trim()) : [],
        medications: formData.medications ? formData.medications.split(',').map(m => m.trim()) : [],
        hospital: user?.hospital || "Unknown Hospital"
      };
      
      // Add the patient
      const createdPatient = await addPatient(newPatient);
      
      // Navigate to the patient details page
      navigate(`/patients/${createdPatient.id}`);
    } catch (error) {
      console.error("Error registering patient:", error);
    }
  };

  return (
    <div className="container max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Register New Patient</h1>
        <p className="text-muted-foreground">
          Enter patient information and enroll their fingerprint
        </p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <Tabs defaultValue="details" className="mb-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Patient Details</TabsTrigger>
            <TabsTrigger value="fingerprint">Fingerprint Enrollment</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="p-6 border rounded-b-lg bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name <span className="text-medical-alert">*</span></Label>
                <Input 
                  id="name" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="age">Age <span className="text-medical-alert">*</span></Label>
                <Input 
                  id="age" 
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="35"
                  min="0"
                  max="120"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label>Gender <span className="text-medical-alert">*</span></Label>
                <RadioGroup
                  defaultValue="male"
                  value={formData.gender}
                  onValueChange={(value) => handleSelectChange("gender", value)}
                  className="flex space-x-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">Male</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">Female</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other" />
                    <Label htmlFor="other">Other</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bloodType">Blood Type <span className="text-medical-alert">*</span></Label>
                <Select 
                  required 
                  value={formData.bloodType} 
                  onValueChange={(value) => handleSelectChange("bloodType", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select blood type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Blood Types</SelectLabel>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="555-123-4567"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="patient@example.com"
                />
              </div>
              
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input 
                  id="address" 
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="123 Main St, City, State"
                />
              </div>
              
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="emergency_contact">Emergency Contact</Label>
                <Input 
                  id="emergency_contact" 
                  name="emergency_contact"
                  value={formData.emergency_contact}
                  onChange={handleInputChange}
                  placeholder="Jane Doe (Wife) 555-987-6543"
                />
              </div>
              
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="medical_conditions">Medical Conditions (comma separated)</Label>
                <Input 
                  id="medical_conditions" 
                  name="medical_conditions"
                  value={formData.medical_conditions}
                  onChange={handleInputChange}
                  placeholder="Diabetes, Hypertension, Asthma"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="allergies">Allergies (comma separated)</Label>
                <Input 
                  id="allergies" 
                  name="allergies"
                  value={formData.allergies}
                  onChange={handleInputChange}
                  placeholder="Penicillin, Shellfish"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="medications">Current Medications (comma separated)</Label>
                <Input 
                  id="medications" 
                  name="medications"
                  value={formData.medications}
                  onChange={handleInputChange}
                  placeholder="Metformin, Lisinopril"
                />
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="fingerprint" className="p-6 border rounded-b-lg bg-white">
            <div className="text-center space-y-8">
              <div>
                <h3 className="text-lg font-medium mb-2">Fingerprint Enrollment</h3>
                <p className="text-muted-foreground">
                  Scan the patient's fingerprint to register it in the system
                </p>
              </div>
              
              {fingerprintStep === 0 && (
                <Card className="max-w-md mx-auto">
                  <CardHeader>
                    <CardTitle className="text-center">First Scan</CardTitle>
                    <CardDescription className="text-center">
                      Place the patient's right index finger on the scanner
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-center py-6">
                    {isEnrolling ? (
                      <div className="fingerprint-scan">
                        <div className="rounded-full p-6 bg-medical-accent text-white">
                          <Loader2 className="h-12 w-12 animate-spin" />
                        </div>
                      </div>
                    ) : (
                      <Fingerprint className="h-20 w-20 text-medical-accent" />
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-center">
                    <Button
                      onClick={handleFingerprint}
                      disabled={isEnrolling}
                      className="bg-medical-primary hover:bg-medical-dark"
                    >
                      <Fingerprint className="mr-2 h-4 w-4" />
                      {isEnrolling ? "Scanning..." : "Start Scan"}
                    </Button>
                  </CardFooter>
                </Card>
              )}
              
              {fingerprintStep === 1 && (
                <Card className="max-w-md mx-auto">
                  <CardHeader>
                    <CardTitle className="text-center">Second Scan</CardTitle>
                    <CardDescription className="text-center">
                      Place the same finger on the scanner again to confirm
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-center py-6">
                    {isEnrolling ? (
                      <div className="fingerprint-scan">
                        <div className="rounded-full p-6 bg-medical-accent text-white">
                          <Loader2 className="h-12 w-12 animate-spin" />
                        </div>
                      </div>
                    ) : (
                      <Fingerprint className="h-20 w-20 text-medical-accent" />
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-center space-x-4">
                    <Button
                      variant="outline"
                      onClick={resetFingerprint}
                      disabled={isEnrolling}
                    >
                      Restart
                    </Button>
                    <Button
                      onClick={handleFingerprint}
                      disabled={isEnrolling}
                      className="bg-medical-primary hover:bg-medical-dark"
                    >
                      <Fingerprint className="mr-2 h-4 w-4" />
                      {isEnrolling ? "Scanning..." : "Confirm Scan"}
                    </Button>
                  </CardFooter>
                </Card>
              )}
              
              {fingerprintStep === 2 && (
                <Card className="max-w-md mx-auto border-medical-success">
                  <CardHeader className="bg-medical-success/10 border-b border-medical-success/30">
                    <CardTitle className="text-center text-medical-success flex items-center justify-center">
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                      Enrollment Successful
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="py-6">
                    <div className="text-center space-y-4">
                      <Fingerprint className="h-16 w-16 mx-auto text-medical-success" />
                      <div>
                        <p className="font-medium">Fingerprint ID</p>
                        <p className="text-sm font-mono bg-gray-100 py-1 px-3 rounded inline-block mt-1">
                          {fingerprintId}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-center">
                    <Button
                      variant="outline"
                      onClick={resetFingerprint}
                    >
                      Reset & Re-enroll
                    </Button>
                  </CardFooter>
                </Card>
              )}
              
              {enrollmentError && (
                <div className="text-medical-alert flex items-center justify-center space-x-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>{enrollmentError}</span>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="flex justify-end space-x-4">
          <Button variant="outline" type="button" onClick={() => navigate("/patients")}>
            Cancel
          </Button>
          <Button 
            type="submit"
            disabled={!formData.name || !formData.age || !formData.bloodType}
            className="bg-medical-primary hover:bg-medical-dark"
          >
            <Save className="mr-2 h-4 w-4" />
            Register Patient
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PatientRegistration;
