
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePatients, MedicalReport, Patient } from "@/contexts/PatientContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Hospital, 
  FileText, 
  Download, 
  Printer, 
  Share2,
  Loader2
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

const MedicalReportDetail = () => {
  const { reportId } = useParams<{ reportId: string }>();
  const { reports, patients, isLoading } = usePatients();
  const navigate = useNavigate();
  
  const [report, setReport] = useState<MedicalReport | undefined>(undefined);
  const [patient, setPatient] = useState<Patient | undefined>(undefined);
  
  useEffect(() => {
    if (reportId && reports.length > 0) {
      const foundReport = reports.find(r => r.id === reportId);
      setReport(foundReport);
      
      if (foundReport && patients.length > 0) {
        const patientData = patients.find(p => p.id === foundReport.patient_id);
        setPatient(patientData);
      }
    }
  }, [reportId, reports, patients]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // In a real application, this would generate a PDF
    toast.success("Report downloading as PDF...");
    setTimeout(() => {
      toast.success("Download complete");
    }, 2000);
  };

  const handleShare = () => {
    // In a real application, this would open a sharing dialog
    toast.success("Share link copied to clipboard");
  };

  if (isLoading) {
    return (
      <div className="container max-w-4xl mx-auto py-8 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-medical-primary" />
      </div>
    );
  }

  if (!report || !patient) {
    return (
      <div className="container max-w-4xl mx-auto py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Medical Report Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The medical report you're looking for could not be found.
          </p>
          <Button onClick={() => navigate('/reports')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Return to Reports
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
    <div className="container max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Button variant="outline" size="icon" onClick={() => navigate(-1)} className="mr-4">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Medical Report</h1>
            <div className="text-muted-foreground flex items-center">
              <FileText className="h-4 w-4 mr-1" />
              Report ID: {report.id}
            </div>
          </div>
        </div>
        
        <div className="print:hidden flex space-x-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
        </div>
      </div>
      
      <div className="space-y-6">
        <Card className="border-t-4 border-t-medical-primary">
          <CardHeader className="pb-3 flex flex-row justify-between items-start">
            <div>
              <CardTitle className="text-xl">{report.diagnosis}</CardTitle>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {formatDate(report.date)}
                </div>
                <div className="flex items-center">
                  <Hospital className="h-4 w-4 mr-1" />
                  {report.hospital}
                </div>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {report.doctor_name}
                </div>
              </div>
            </div>
            
            {report.follow_up && (
              <Badge variant="outline" className="flex items-center gap-1 bg-medical-secondary/10 border-medical-secondary text-medical-secondary">
                <Clock className="h-3 w-3" />
                Follow-up: {formatDate(report.follow_up)}
              </Badge>
            )}
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Patient Summary */}
            <div className="p-4 bg-gray-50 rounded-md">
              <h3 className="text-sm font-medium mb-2">Patient Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Name:</span>
                  <span className="font-medium">{patient.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">ID:</span>
                  <span className="font-mono text-xs">{patient.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Age/Gender:</span>
                  <span>{patient.age} years / {patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Blood Type:</span>
                  <span>{patient.bloodType}</span>
                </div>
              </div>
              <div className="mt-2 text-right">
                <Button variant="link" size="sm" className="h-auto p-0" onClick={() => navigate(`/patients/${patient.id}`)}>
                  View Full Patient Record
                </Button>
              </div>
            </div>
            
            <Separator />
            
            {/* Treatment Details */}
            <div>
              <h3 className="text-lg font-medium mb-3">Treatment Plan</h3>
              <div className="whitespace-pre-line">{report.treatment}</div>
            </div>
            
            {/* Additional Notes */}
            {report.notes && (
              <>
                <Separator />
                <div>
                  <h3 className="text-lg font-medium mb-3">Additional Notes</h3>
                  <div className="whitespace-pre-line text-muted-foreground">{report.notes}</div>
                </div>
              </>
            )}
            
            {/* Attachments */}
            {report.attachments && report.attachments.length > 0 && (
              <>
                <Separator />
                <div>
                  <h3 className="text-lg font-medium mb-3">Attachments</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {report.attachments.map((attachment, index) => (
                      <Card key={index} className="overflow-hidden">
                        <div className="aspect-video bg-muted flex items-center justify-center">
                          <FileText className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <CardFooter className="p-2 bg-muted/50">
                          <div className="text-xs truncate w-full">{attachment}</div>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
              </>
            )}
          </CardContent>
          
          <CardFooter className="bg-muted/20 border-t flex justify-between">
            <div className="text-xs text-muted-foreground">
              Created on {formatDate(report.date)} by {report.doctor_name}
            </div>
            <div className="text-xs font-medium">
              {report.hospital}
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default MedicalReportDetail;
