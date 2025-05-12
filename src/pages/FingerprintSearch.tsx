
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Fingerprint, User, FileText, Check, X, Loader2 } from "lucide-react";
import { usePatients, Patient } from "@/contexts/PatientContext";
import { toast } from "sonner";

const FingerprintSearch = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [foundPatient, setFoundPatient] = useState<Patient | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { searchPatientByFingerprint } = usePatients();
  const navigate = useNavigate();
  
  // Simulate fingerprint scanning
  const handleScan = async () => {
    setIsScanning(true);
    setErrorMessage(null);
    setFoundPatient(null);
    
    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate scanner response with mock fingerprint ID
      const fingerprintId = Math.random() > 0.3 ? "fp_12345" : "unknown_fp";
      
      // Try to find the patient by fingerprint ID
      const patient = await searchPatientByFingerprint(fingerprintId);
      setFoundPatient(patient);
      
      if (!patient) {
        setErrorMessage("No patient found with this fingerprint. Please try again or register a new patient.");
      }
    } catch (error) {
      console.error("Error during fingerprint scan:", error);
      toast.error("An error occurred during the fingerprint scan");
      setErrorMessage("Scanner error. Please check the connection and try again.");
    } finally {
      setIsScanning(false);
    }
  };
  
  const viewPatientDetails = () => {
    if (foundPatient) {
      navigate(`/patients/${foundPatient.id}`);
    }
  };
  
  const startNewScan = () => {
    setFoundPatient(null);
    setErrorMessage(null);
  };

  return (
    <div className="container max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Fingerprint Search</h1>
          <p className="text-muted-foreground">
            Scan a patient's fingerprint to quickly access their medical records
          </p>
        </div>
      </div>
      
      <Card className="border-2 border-dashed">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-xl">Fingerprint Scanner</CardTitle>
          <CardDescription>
            Place patient's finger on the scanner to identify them
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center p-10 space-y-10">
          {isScanning ? (
            <div className="fingerprint-scan">
              <div className="rounded-full p-8 bg-medical-accent text-white">
                <Loader2 className="h-16 w-16 animate-spin" />
              </div>
            </div>
          ) : (
            <div className={errorMessage ? "text-medical-alert" : "text-medical-accent"}>
              <Fingerprint className="h-24 w-24" />
            </div>
          )}
          
          {foundPatient ? (
            <div className="bg-medical-light/50 p-6 rounded-lg w-full max-w-md">
              <div className="flex items-center space-x-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-medical-primary text-white grid place-items-center">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Patient Found</h3>
                  <p className="text-sm text-medical-primary">Fingerprint ID: {foundPatient.fingerprint_id}</p>
                </div>
              </div>
              
              <div className="space-y-2 mt-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Name:</span>
                  <span>{foundPatient.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Age:</span>
                  <span>{foundPatient.age} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Gender:</span>
                  <span>{foundPatient.gender.charAt(0).toUpperCase() + foundPatient.gender.slice(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Blood Type:</span>
                  <span>{foundPatient.bloodType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Hospital:</span>
                  <span>{foundPatient.hospital}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center">
              {errorMessage ? (
                <div className="text-medical-alert flex flex-col items-center">
                  <X className="h-8 w-8 mb-2" />
                  <p>{errorMessage}</p>
                </div>
              ) : (
                <p className={isScanning ? "text-medical-accent" : "text-gray-500"}>
                  {isScanning ? "Scanning fingerprint..." : "Ready to scan"}
                </p>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-center gap-4 pt-2 pb-6">
          {foundPatient ? (
            <>
              <Button variant="outline" onClick={startNewScan}>
                <Fingerprint className="mr-2 h-4 w-4" /> 
                New Scan
              </Button>
              <Button onClick={viewPatientDetails}>
                <FileText className="mr-2 h-4 w-4" />
                View Full Record
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => navigate("/patients/register")}>
                <User className="mr-2 h-4 w-4" />
                Register New
              </Button>
              <Button 
                onClick={handleScan} 
                disabled={isScanning} 
                className="bg-medical-primary hover:bg-medical-dark"
              >
                <Fingerprint className="mr-2 h-4 w-4" />
                {isScanning ? "Scanning..." : "Scan Fingerprint"}
              </Button>
            </>
          )}
        </CardFooter>
      </Card>
      
      <Tabs defaultValue="usage" className="mt-8">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="usage">Usage Instructions</TabsTrigger>
          <TabsTrigger value="troubleshooting">Troubleshooting</TabsTrigger>
        </TabsList>
        <TabsContent value="usage" className="p-4 bg-white rounded-b-lg border border-t-0">
          <h3 className="font-medium text-lg mb-2">How to Use the Fingerprint Scanner</h3>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Ensure the scanner is connected and the indicator light is on</li>
            <li>Clean the scanner surface with the provided alcohol wipe</li>
            <li>Guide the patient to place their index finger firmly on the scanner</li>
            <li>Press "Scan Fingerprint" and wait for the result</li>
            <li>If a match is found, you can view the patient's full medical record</li>
          </ol>
        </TabsContent>
        <TabsContent value="troubleshooting" className="p-4 bg-white rounded-b-lg border border-t-0">
          <h3 className="font-medium text-lg mb-2">Common Issues</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <X className="h-5 w-5 text-medical-alert mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Scanner not responding</p>
                <p className="text-sm text-muted-foreground">Check USB connection and restart the application if necessary</p>
              </div>
            </li>
            <li className="flex items-start">
              <X className="h-5 w-5 text-medical-alert mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Poor scan quality</p>
                <p className="text-sm text-muted-foreground">Ensure the finger is clean, dry, and properly positioned</p>
              </div>
            </li>
            <li className="flex items-start">
              <X className="h-5 w-5 text-medical-alert mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Patient not found</p>
                <p className="text-sm text-muted-foreground">Verify the patient is registered or try an alternative finger</p>
              </div>
            </li>
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FingerprintSearch;
