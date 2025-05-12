
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usePatients, Patient } from "@/contexts/PatientContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Card, 
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Search,
  User,
  FileText,
  MoreHorizontal,
  Fingerprint,
  ArrowUpDown,
  Plus
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const PatientsList = () => {
  const { patients, isLoading } = usePatients();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<"name" | "age" | "hospital" | "created_at">("created_at");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([]);
  
  const patientsPerPage = 10;
  
  // Filter and sort patients
  useEffect(() => {
    let results = [...patients];
    
    // Filter by search query
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      results = results.filter(patient => 
        patient.name.toLowerCase().includes(lowerQuery) ||
        patient.id.toLowerCase().includes(lowerQuery) ||
        patient.hospital.toLowerCase().includes(lowerQuery) ||
        (patient.medical_conditions && patient.medical_conditions.some(c => c.toLowerCase().includes(lowerQuery)))
      );
    }
    
    // Sort results
    results.sort((a, b) => {
      if (sortField === 'age') {
        return sortDirection === 'asc' ? a.age - b.age : b.age - a.age;
      }
      
      if (sortField === 'created_at') {
        return sortDirection === 'asc' 
          ? new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
          : new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      
      // String fields (name, hospital)
      const valueA = a[sortField].toLowerCase();
      const valueB = b[sortField].toLowerCase();
      
      if (sortDirection === 'asc') {
        return valueA.localeCompare(valueB);
      } else {
        return valueB.localeCompare(valueA);
      }
    });
    
    setFilteredPatients(results);
  }, [patients, searchQuery, sortField, sortDirection]);
  
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);
  const currentPatients = filteredPatients.slice(
    (currentPage - 1) * patientsPerPage,
    currentPage * patientsPerPage
  );
  
  const handleSort = (field: "name" | "age" | "hospital" | "created_at") => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="container max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Patient Registry</h1>
          <p className="text-muted-foreground">
            View and manage all patients in the system
          </p>
        </div>
        
        <div className="flex gap-4">
          <Button variant="outline" onClick={() => navigate("/patients/fingerprint")}>
            <Fingerprint className="mr-2 h-4 w-4" />
            Fingerprint Search
          </Button>
          <Button onClick={() => navigate("/patients/register")}>
            <Plus className="mr-2 h-4 w-4" />
            Register Patient
          </Button>
        </div>
      </div>
      
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>All Patients</CardTitle>
              <CardDescription>
                {filteredPatients.length} {filteredPatients.length === 1 ? 'patient' : 'patients'} found
              </CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">#ID</TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort('name')}>
                        <div className="flex items-center">
                          Name
                          <ArrowUpDown className="ml-2 h-3 w-3" />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort('age')}>
                        <div className="flex items-center">
                          Age
                          <ArrowUpDown className="ml-2 h-3 w-3" />
                        </div>
                      </TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Blood Type</TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort('hospital')}>
                        <div className="flex items-center">
                          Hospital
                          <ArrowUpDown className="ml-2 h-3 w-3" />
                        </div>
                      </TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentPatients.length > 0 ? (
                      currentPatients.map((patient) => (
                        <TableRow 
                          key={patient.id} 
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => navigate(`/patients/${patient.id}`)}
                        >
                          <TableCell className="font-mono text-xs">{patient.id}</TableCell>
                          <TableCell className="font-medium">{patient.name}</TableCell>
                          <TableCell>{patient.age}</TableCell>
                          <TableCell>{patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}</TableCell>
                          <TableCell>{patient.bloodType}</TableCell>
                          <TableCell>{patient.hospital}</TableCell>
                          <TableCell>
                            {patient.medical_conditions && patient.medical_conditions.some(c => 
                              c.toLowerCase().includes("chronic") || 
                              c.toLowerCase().includes("critical")
                            ) ? (
                              <Badge variant="outline" className="bg-medical-alert/10 text-medical-alert border-medical-alert">
                                Chronic
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-medical-accent/10 text-medical-accent border-medical-accent">
                                Stable
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell onClick={(e) => e.stopPropagation()}>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => navigate(`/patients/${patient.id}`)}>
                                  <User className="mr-2 h-4 w-4" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => navigate(`/reports/new/${patient.id}`)}>
                                  <FileText className="mr-2 h-4 w-4" />
                                  New Medical Report
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          No patients found matching your search criteria.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
              
              {totalPages > 1 && (
                <Pagination className="mt-4">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                    
                    {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                      let pageNum = i + 1;
                      
                      // Adjust pagination display for many pages
                      if (totalPages > 5) {
                        if (currentPage > 3 && currentPage < totalPages - 2) {
                          pageNum = currentPage + i - 2;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        }
                      }
                      
                      if (pageNum > totalPages) return null;
                      
                      return (
                        <PaginationItem key={pageNum}>
                          <PaginationLink
                            onClick={() => handlePageChange(pageNum)}
                            isActive={pageNum === currentPage}
                          >
                            {pageNum}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    })}
                    
                    {totalPages > 5 && currentPage < totalPages - 2 && (
                      <>
                        <PaginationItem>
                          <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationLink onClick={() => handlePageChange(totalPages)}>
                            {totalPages}
                          </PaginationLink>
                        </PaginationItem>
                      </>
                    )}
                    
                    <PaginationItem>
                      <PaginationNext 
                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientsList;
