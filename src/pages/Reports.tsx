
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usePatients, MedicalReport, Patient } from "@/contexts/PatientContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import {
  FileText,
  Search,
  Calendar,
  ArrowUpDown,
  FileUp,
  Hospital
} from "lucide-react";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const Reports = () => {
  const navigate = useNavigate();
  const { reports, patients, isLoading } = usePatients();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [hospitalFilter, setHospitalFilter] = useState("all");
  const [sortField, setSortField] = useState<"date" | "patient" | "hospital" | "diagnosis">("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [filteredReports, setFilteredReports] = useState<MedicalReport[]>([]);
  
  // Get unique hospitals for filtering
  const hospitals = Array.from(new Set(patients.map(p => p.hospital)));
  
  // Filter and sort reports
  useEffect(() => {
    let results = [...reports];
    
    // Hospital filter
    if (hospitalFilter !== "all") {
      results = results.filter(report => report.hospital === hospitalFilter);
    }
    
    // Search filter
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      results = results.filter(report => {
        // Find patient for the report
        const patient = patients.find(p => p.id === report.patient_id);
        
        return (
          report.diagnosis.toLowerCase().includes(lowerQuery) ||
          report.treatment.toLowerCase().includes(lowerQuery) ||
          (report.notes && report.notes.toLowerCase().includes(lowerQuery)) ||
          (patient && patient.name.toLowerCase().includes(lowerQuery))
        );
      });
    }
    
    // Sort
    results.sort((a, b) => {
      if (sortField === "date") {
        return sortDirection === "asc"
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      
      if (sortField === "patient") {
        const patientA = patients.find(p => p.id === a.patient_id);
        const patientB = patients.find(p => p.id === b.patient_id);
        
        const nameA = patientA ? patientA.name.toLowerCase() : "";
        const nameB = patientB ? patientB.name.toLowerCase() : "";
        
        return sortDirection === "asc"
          ? nameA.localeCompare(nameB)
          : nameB.localeCompare(nameA);
      }
      
      if (sortField === "hospital" || sortField === "diagnosis") {
        const valueA = a[sortField].toLowerCase();
        const valueB = b[sortField].toLowerCase();
        
        return sortDirection === "asc"
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      }
      
      return 0;
    });
    
    setFilteredReports(results);
  }, [reports, patients, searchQuery, hospitalFilter, sortField, sortDirection]);
  
  const handleSort = (field: "date" | "patient" | "hospital" | "diagnosis") => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };
  
  const getPatientName = (patientId: string): string => {
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.name : "Unknown Patient";
  };
  
  const formatDate = (dateString: string): string => {
    try {
      return format(new Date(dateString), "PPP");
    } catch (error) {
      return dateString;
    }
  };

  return (
    <div className="container max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Medical Reports</h1>
          <p className="text-muted-foreground">
            View and manage all patient medical reports
          </p>
        </div>
        
        <Button onClick={() => navigate("/reports/new")}>
          <FileUp className="mr-2 h-4 w-4" />
          New Report
        </Button>
      </div>
      
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>All Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Hospital filter */}
            <div className="flex items-center space-x-2">
              <Hospital className="h-4 w-4 text-muted-foreground" />
              <Select value={hospitalFilter} onValueChange={setHospitalFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Hospitals" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Hospitals</SelectItem>
                  {hospitals.map(hospital => (
                    <SelectItem key={hospital} value={hospital}>{hospital}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("date")}>
                      <div className="flex items-center">
                        <Calendar className="mr-2 h-4 w-4" />
                        Date
                        <ArrowUpDown className="ml-2 h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("patient")}>
                      <div className="flex items-center">
                        Patient
                        <ArrowUpDown className="ml-2 h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("diagnosis")}>
                      <div className="flex items-center">
                        Diagnosis
                        <ArrowUpDown className="ml-2 h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("hospital")}>
                      <div className="flex items-center">
                        Hospital
                        <ArrowUpDown className="ml-2 h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead>Follow-up</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReports.length > 0 ? (
                    filteredReports.map((report) => (
                      <TableRow 
                        key={report.id} 
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => navigate(`/reports/${report.id}`)}
                      >
                        <TableCell>{formatDate(report.date)}</TableCell>
                        <TableCell className="font-medium">{getPatientName(report.patient_id)}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <FileText className="mr-2 h-4 w-4 text-medical-primary" />
                            {report.diagnosis}
                          </div>
                        </TableCell>
                        <TableCell>{report.hospital}</TableCell>
                        <TableCell>
                          {report.follow_up ? (
                            <Badge variant="outline" className="bg-medical-secondary/10 border-medical-secondary text-medical-secondary">
                              {formatDate(report.follow_up)}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground text-sm">None</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        {searchQuery || hospitalFilter !== "all" ? (
                          <>No reports found matching your search criteria.</>
                        ) : (
                          <>No medical reports have been created yet.</>
                        )}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
