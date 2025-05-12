
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usePatients, Patient } from "@/contexts/PatientContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  AlertTriangle, 
  Search, 
  Activity, 
  User, 
  FileText, 
  Fingerprint,
  Phone,
  Clock,
  ArrowRight, 
  AlertCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const Emergency = () => {
  const navigate = useNavigate();
  const { patients } = usePatients();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Patient[]>([]);
  const [recentPatients, setRecentPatients] = useState<Patient[]>([]);
  const [criticalPatients, setCriticalPatients] = useState<Patient[]>([]);
  
  // Setup the initial patients data
  useEffect(() => {
    // Sort patients by most recent first
    const sorted = [...patients].sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    
    // Get 5 most recent patients
    setRecentPatients(sorted.slice(0, 5));
    
    // Find patients with critical conditions
    const critical = patients.filter(patient => 
      patient.medical_conditions?.some(condition => 
        condition.toLowerCase().includes("critical") || 
        condition.toLowerCase().includes("emergency") ||
        condition.toLowerCase().includes("severe") ||
        condition.toLowerCase().includes("chronic")
      )
    );
    
    setCriticalPatients(critical);
  }, [patients]);
  
  // Handle search
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    
    const query = searchQuery.toLowerCase();
    const results = patients.filter(patient => 
      patient.name.toLowerCase().includes(query) ||
      patient.id.toLowerCase().includes(query) ||
      patient.hospital.toLowerCase().includes(query) ||
      (patient.medical_conditions && patient.medical_conditions.some(c => c.toLowerCase().includes(query))) ||
      (patient.allergies && patient.allergies.some(a => a.toLowerCase().includes(query)))
    );
    
    setSearchResults(results);
  };
  
  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
  };
  
  return (
    <div className="container max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="mr-4 relative">
            <div className="emergency-pulse">
              <AlertTriangle className="h-8 w-8 text-medical-alert" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Emergency Module</h1>
            <p className="text-muted-foreground">
              Quick access to critical patient information
            </p>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <Button variant="outline" onClick={() => navigate("/patients/fingerprint")}>
            <Fingerprint className="mr-2 h-4 w-4" />
            Fingerprint Search
          </Button>
          <Button className="bg-medical-alert hover:bg-medical-alert/90">
            <Activity className="mr-2 h-4 w-4" />
            Emergency Response
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Patient Search</CardTitle>
            <CardDescription>
              Find patient information quickly in emergency situations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-2 mb-6">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, ID, condition, or hospital..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-10"
                />
              </div>
              <Button onClick={handleSearch}>Search</Button>
              {searchResults.length > 0 && (
                <Button variant="ghost" onClick={clearSearch}>
                  Clear
                </Button>
              )}
            </div>
            
            {searchResults.length > 0 ? (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                  Found {searchResults.length} {searchResults.length === 1 ? 'patient' : 'patients'}
                </h3>
                
                {searchResults.map((patient) => (
                  <Card key={patient.id} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate(`/patients/${patient.id}`)}>
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex items-center space-x-4">
                          <div className="h-12 w-12 rounded-full bg-medical-primary text-white grid place-items-center">
                            {patient.name[0]}
                          </div>
                          <div>
                            <div className="font-medium">{patient.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}, {patient.age} yrs • {patient.bloodType}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col md:items-end">
                          <div className="text-sm">{patient.hospital}</div>
                          <div className="text-xs text-muted-foreground">ID: {patient.id}</div>
                        </div>
                      </div>
                      
                      {(patient.medical_conditions && patient.medical_conditions.length > 0) || 
                       (patient.allergies && patient.allergies.length > 0) ? (
                        <>
                          <Separator className="my-3" />
                          <div className="flex flex-wrap gap-2">
                            {patient.medical_conditions?.map((condition, i) => (
                              <Badge 
                                key={`cond-${i}`} 
                                variant="secondary"
                                className={condition.toLowerCase().includes("critical") ? 
                                  "bg-medical-alert/20 text-medical-alert" : undefined}
                              >
                                {condition}
                              </Badge>
                            ))}
                            
                            {patient.allergies?.map((allergy, i) => (
                              <Badge 
                                key={`allergy-${i}`} 
                                variant="outline" 
                                className="border-medical-alert text-medical-alert"
                              >
                                Allergy: {allergy}
                              </Badge>
                            ))}
                          </div>
                        </>
                      ) : null}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : searchQuery ? (
              <div className="text-center py-8">
                <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground opacity-30 mb-4" />
                <h3 className="text-lg font-medium mb-2">No Patients Found</h3>
                <p className="text-muted-foreground">
                  No patients match your search criteria. Try searching with different terms.
                </p>
              </div>
            ) : null}
          </CardContent>
        </Card>
        
        {/* Emergency Info Panel */}
        <Card className="border-medical-alert">
          <CardHeader className="bg-medical-alert/10">
            <CardTitle className="flex items-center text-medical-alert">
              <AlertTriangle className="mr-2 h-5 w-5" />
              Critical Patients
            </CardTitle>
            <CardDescription>
              Patients requiring special attention
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {criticalPatients.length > 0 ? (
              <div className="divide-y">
                {criticalPatients.slice(0, 5).map((patient) => (
                  <div 
                    key={patient.id}
                    className="p-3 hover:bg-muted/50 cursor-pointer flex items-center justify-between"
                    onClick={() => navigate(`/patients/${patient.id}`)}
                  >
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="h-5 w-5 text-medical-alert" />
                      <div>
                        <div className="font-medium">{patient.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {patient.bloodType} • {patient.hospital}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center">
                <p className="text-muted-foreground">No critical patients at this time</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Quick Actions and Recent Patients */}
      <div className="mt-6">
        <Tabs defaultValue="recent">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="recent">Recent Patients</TabsTrigger>
            <TabsTrigger value="quickactions">Quick Actions</TabsTrigger>
          </TabsList>
          
          <TabsContent value="recent" className="p-4 bg-white border rounded-b-lg">
            <div className="divide-y">
              {recentPatients.map((patient) => (
                <div 
                  key={patient.id}
                  className="py-3 hover:bg-muted/50 cursor-pointer"
                  onClick={() => navigate(`/patients/${patient.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-muted text-muted-foreground grid place-items-center">
                        <User className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium">{patient.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}, {patient.age} yrs • {patient.bloodType}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      {patient.phone && (
                        <Button size="icon" variant="ghost" onClick={(e) => {e.stopPropagation(); window.open(`tel:${patient.phone}`, '_blank')}}>
                          <Phone className="h-4 w-4 text-medical-primary" />
                        </Button>
                      )}
                      <Button size="icon" variant="ghost" onClick={(e) => {e.stopPropagation(); navigate(`/reports/new/${patient.id}`)}}>
                        <FileText className="h-4 w-4 text-medical-secondary" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              
              {recentPatients.length === 0 && (
                <div className="py-6 text-center">
                  <p className="text-muted-foreground">No recent patients</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="quickactions" className="p-6 bg-white border rounded-b-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <Card className="bg-medical-alert/10 border-medical-alert hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/emergency/protocols")}>
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <AlertTriangle className="h-10 w-10 mb-2 text-medical-alert" />
                  <h3 className="font-medium">Emergency Protocols</h3>
                  <p className="text-sm text-muted-foreground">Quick reference for emergency procedures</p>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/patients/fingerprint")}>
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <Fingerprint className="h-10 w-10 mb-2 text-medical-primary" />
                  <h3 className="font-medium">Fingerprint Search</h3>
                  <p className="text-sm text-muted-foreground">Identify patients with fingerprint</p>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/reports/new")}>
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <FileText className="h-10 w-10 mb-2 text-medical-secondary" />
                  <h3 className="font-medium">New Report</h3>
                  <p className="text-sm text-muted-foreground">Create emergency medical report</p>
                </CardContent>
              </Card>
              
              <Card className="bg-medical-secondary/10 border-medical-secondary hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/emergency/contacts")}>
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <Phone className="h-10 w-10 mb-2 text-medical-secondary" />
                  <h3 className="font-medium">Emergency Contacts</h3>
                  <p className="text-sm text-muted-foreground">Quick access to emergency numbers</p>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/patients")}>
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <User className="h-10 w-10 mb-2 text-medical-primary" />
                  <h3 className="font-medium">All Patients</h3>
                  <p className="text-sm text-muted-foreground">View complete patient directory</p>
                </CardContent>
              </Card>
              
              <Card className="bg-medical-accent/10 border-medical-accent hover:shadow-md transition-shadow cursor-pointer" onClick={() => window.open('https://example.com/emergency-api', '_blank')}>
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <Clock className="h-10 w-10 mb-2 text-medical-accent" />
                  <h3 className="font-medium">Response History</h3>
                  <p className="text-sm text-muted-foreground">View emergency response history</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Emergency;
