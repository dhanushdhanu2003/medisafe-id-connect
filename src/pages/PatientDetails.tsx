
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePatients, Patient, MedicalReport } from "@/contexts/PatientContext";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  AlertTriangle, 
  Activity, 
  Pill, 
  Calendar, 
  FileText, 
  Edit, 
  ArrowLeft, 
  Clock, 
  Hospital, 
  Fingerprint 
} from "lucide-react";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

const PatientDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPatientById, getPatientReports, isLoading } = usePatients();
  const [patient, setPatient] = useState<Patient | undefined>(undefined);
  const [reports, setReports] = useState<MedicalReport[]>([]);

  useEffect(() => {
    if (id) {
      const patientData = getPatientById(id);
      setPatient(patientData);
      
      if (patientData) {
        const patientReports = getPatientReports(patientData.id);
        setReports(patientReports);
      }
    }
  }, [id, getPatientById, getPatientReports]);

  if (isLoading) {
    return <PatientDetailsSkeleton />;
  }

  if (!patient) {
    return (
      <div className="container max-w-4xl mx-auto py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Patient Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The patient you're looking for could not be found in the database.
          </p>
          <Button onClick={() => navigate('/patients')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Return to Patients List
          </Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "PPP");
    } catch (error) {
      return dateString;
    }
  };

  return (
    <div className="container max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{patient.name}</h1>
            <p className="text-muted-foreground">
              Patient ID: {patient.id}
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => navigate(`/patients/${patient.id}/edit`)}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Patient
          </Button>
          <Button onClick={() => navigate(`/reports/new/${patient.id}`)}>
            <FileText className="mr-2 h-4 w-4" />
            New Medical Report
          </Button>
        </div>
      </div>

      {/* Patient summary card */}
      <Card className="mb-6 border-l-4 border-l-medical-primary">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-shrink-0">
              <div className="h-24 w-24 rounded-full bg-medical-primary text-white grid place-items-center text-3xl font-medium">
                {patient.name[0]}
              </div>
              {patient.fingerprint_id && (
                <div className="mt-2 flex items-center justify-center text-xs text-muted-foreground">
                  <Fingerprint className="h-3 w-3 mr-1" />
                  Registered
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 flex-grow">
              <div>
                <div className="text-sm text-muted-foreground">Age</div>
                <div>{patient.age} years</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Gender</div>
                <div>{patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Blood Type</div>
                <div className="font-medium">{patient.bloodType}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Hospital</div>
                <div>{patient.hospital}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Last Visit</div>
                <div>{patient.last_visit ? formatDate(patient.last_visit) : "No recent visits"}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Registered On</div>
                <div>{formatDate(patient.created_at)}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for patient data */}
      <Tabs defaultValue="info" className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="info">Information</TabsTrigger>
          <TabsTrigger value="medical">Medical History</TabsTrigger>
          <TabsTrigger value="reports">Reports ({reports.length})</TabsTrigger>
          <TabsTrigger value="emergency">Emergency</TabsTrigger>
        </TabsList>
        
        {/* Information Tab */}
        <TabsContent value="info" className="p-4 bg-white border rounded-b-lg">
          <h3 className="font-medium text-lg mb-4">Contact Information</h3>
          <div className="space-y-4">
            {patient.phone && (
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-3 text-muted-foreground" />
                <span>{patient.phone}</span>
              </div>
            )}
            
            {patient.email && (
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-3 text-muted-foreground" />
                <span>{patient.email}</span>
              </div>
            )}
            
            {patient.address && (
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-3 text-muted-foreground mt-0.5" />
                <span>{patient.address}</span>
              </div>
            )}
            
            {patient.emergency_contact && (
              <div>
                <h4 className="font-medium mb-2 mt-6">Emergency Contact</h4>
                <div className="flex items-start">
                  <User className="h-4 w-4 mr-3 text-muted-foreground mt-0.5" />
                  <span>{patient.emergency_contact}</span>
                </div>
              </div>
            )}
            
            {!patient.phone && !patient.email && !patient.address && !patient.emergency_contact && (
              <div className="text-muted-foreground italic">No contact information available</div>
            )}
          </div>
        </TabsContent>
        
        {/* Medical History Tab */}
        <TabsContent value="medical" className="p-4 bg-white border rounded-b-lg">
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-lg mb-2 flex items-center">
                <Activity className="h-4 w-4 mr-2 text-medical-secondary" />
                Medical Conditions
              </h3>
              {patient.medical_conditions && patient.medical_conditions.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {patient.medical_conditions.map((condition, i) => (
                    <Badge key={i} variant="secondary">{condition}</Badge>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground italic">No known medical conditions</p>
              )}
            </div>
            
            <Separator />
            
            <div>
              <h3 className="font-medium text-lg mb-2 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2 text-medical-alert" />
                Allergies
              </h3>
              {patient.allergies && patient.allergies.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {patient.allergies.map((allergy, i) => (
                    <Badge key={i} variant="outline" className="border-medical-alert text-medical-alert">{allergy}</Badge>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground italic">No known allergies</p>
              )}
            </div>
            
            <Separator />
            
            <div>
              <h3 className="font-medium text-lg mb-2 flex items-center">
                <Pill className="h-4 w-4 mr-2 text-medical-accent" />
                Current Medications
              </h3>
              {patient.medications && patient.medications.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {patient.medications.map((medication, i) => (
                    <Badge key={i} variant="outline" className="border-medical-accent">{medication}</Badge>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground italic">No current medications</p>
              )}
            </div>
          </div>
        </TabsContent>
        
        {/* Reports Tab */}
        <TabsContent value="reports" className="p-4 bg-white border rounded-b-lg">
          {reports.length > 0 ? (
            <div className="space-y-4">
              {reports.map((report) => (
                <Card key={report.id} className="overflow-hidden">
                  <CardHeader className="pb-2 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base">{report.diagnosis}</CardTitle>
                        <CardDescription>
                          <div className="flex items-center text-xs">
                            <Calendar className="h-3 w-3 mr-1" /> 
                            {formatDate(report.date)}
                            <Separator orientation="vertical" className="mx-2 h-3" />
                            <Hospital className="h-3 w-3 mr-1" /> 
                            {report.hospital}
                          </div>
                        </CardDescription>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => navigate(`/reports/${report.id}`)}>
                        View
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="text-sm">
                      <div className="font-medium mb-1">Treatment</div>
                      <p>{report.treatment}</p>
                      
                      {report.follow_up && (
                        <div className="mt-2 text-medical-secondary flex items-center text-xs font-medium">
                          <Clock className="h-3 w-3 mr-1" />
                          Follow-up: {formatDate(report.follow_up)}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground opacity-30 mb-4" />
              <h3 className="font-medium text-lg mb-2">No Medical Reports</h3>
              <p className="text-muted-foreground mb-6">
                This patient does not have any medical reports yet.
              </p>
              <Button onClick={() => navigate(`/reports/new/${patient.id}`)}>
                <FileText className="mr-2 h-4 w-4" />
                Create New Report
              </Button>
            </div>
          )}
        </TabsContent>
        
        {/* Emergency Tab */}
        <TabsContent value="emergency" className="p-4 bg-white border rounded-b-lg">
          <div className="space-y-6">
            <Card className="border-medical-alert">
              <CardHeader className="bg-medical-alert/10 border-b border-medical-alert/30">
                <CardTitle className="text-medical-alert flex items-center">
                  <AlertTriangle className="mr-2 h-5 w-5" />
                  Emergency Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <div className="text-sm font-medium">Blood Type</div>
                  <div className="text-2xl font-bold">{patient.bloodType}</div>
                </div>
                
                {patient.allergies && patient.allergies.length > 0 && (
                  <div>
                    <div className="text-sm font-medium text-medical-alert">Allergies</div>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {patient.allergies.map((allergy, i) => (
                        <Badge key={i} variant="outline" className="border-medical-alert text-medical-alert">{allergy}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {patient.medical_conditions && patient.medical_conditions.length > 0 && (
                  <div>
                    <div className="text-sm font-medium">Medical Conditions</div>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {patient.medical_conditions.map((condition, i) => (
                        <Badge key={i} variant="secondary">{condition}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {patient.medications && patient.medications.length > 0 && (
                  <div>
                    <div className="text-sm font-medium">Current Medications</div>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {patient.medications.map((medication, i) => (
                        <Badge key={i}>{medication}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {patient.emergency_contact && (
                  <div>
                    <div className="text-sm font-medium">Emergency Contact</div>
                    <div className="mt-1">{patient.emergency_contact}</div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="bg-gray-50 px-6 py-3">
                <Button className="bg-medical-alert hover:bg-medical-alert/90" onClick={() => navigate('/emergency')}>
                  <Activity className="mr-2 h-4 w-4" />
                  Go to Emergency Module
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Skeleton loader for patient details
const PatientDetailsSkeleton = () => {
  return (
    <div className="container max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-10 w-10 rounded" />
          <div>
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-40 mt-2" />
          </div>
        </div>
        <div className="flex space-x-2">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>

      <Skeleton className="h-48 w-full mb-6" />
      
      <div className="space-y-2 mb-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  );
};

export default PatientDetails;
