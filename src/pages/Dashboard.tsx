
import { useAuth } from "@/contexts/AuthContext";
import { usePatients, Patient } from "@/contexts/PatientContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Users, User, FileText, Fingerprint, Activity, Search } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from "recharts";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Dashboard = () => {
  const { user } = useAuth();
  const { patients, reports, isLoading } = usePatients();
  const navigate = useNavigate();
  
  const [recentPatients, setRecentPatients] = useState<Patient[]>([]);
  const [patientStats, setPatientStats] = useState({
    total: 0,
    newThisMonth: 0,
    totalReports: 0
  });
  
  useEffect(() => {
    if (patients.length) {
      // Calculate stats
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();
      
      const newPatientsThisMonth = patients.filter(patient => {
        const patientDate = new Date(patient.created_at);
        return patientDate.getMonth() === currentMonth && patientDate.getFullYear() === currentYear;
      }).length;
      
      setPatientStats({
        total: patients.length,
        newThisMonth: newPatientsThisMonth,
        totalReports: reports.length
      });
      
      // Get 5 most recent patients
      const sorted = [...patients].sort((a, b) => 
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      ).slice(0, 5);
      
      setRecentPatients(sorted);
    }
  }, [patients, reports]);

  // Gender distribution data for pie chart
  const genderData = [
    { name: 'Male', value: patients.filter(p => p.gender === 'male').length },
    { name: 'Female', value: patients.filter(p => p.gender === 'female').length },
    { name: 'Other', value: patients.filter(p => p.gender === 'other').length }
  ];
  
  const COLORS = ['#1A7DC4', '#41B6E6', '#00B388'];

  // Hospital distribution for bar chart
  const getHospitalData = () => {
    const hospitals: { [key: string]: number } = {};
    
    patients.forEach(patient => {
      if (hospitals[patient.hospital]) {
        hospitals[patient.hospital]++;
      } else {
        hospitals[patient.hospital] = 1;
      }
    });
    
    return Object.keys(hospitals).map(hospital => ({
      name: hospital,
      patients: hospitals[hospital]
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome back, {user?.name}
          </h1>
          <p className="text-muted-foreground mt-1">
            {user?.hospital} • {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button 
            className="bg-medical-accent hover:bg-medical-accent/80"
            onClick={() => navigate("/patients/fingerprint")}
          >
            <Fingerprint className="mr-2 h-4 w-4" />
            Fingerprint Search
          </Button>
          
          <Button 
            onClick={() => navigate("/patients/register")}
          >
            <User className="mr-2 h-4 w-4" />
            Register Patient
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Patients</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-12 w-20" />
            ) : (
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">{patientStats.total}</div>
                <div className="icon bg-medical-primary">
                  <Users className="h-5 w-5" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">New Patients (This Month)</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-12 w-20" />
            ) : (
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">{patientStats.newThisMonth}</div>
                <div className="icon bg-medical-secondary">
                  <User className="h-5 w-5" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Medical Reports</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-12 w-20" />
            ) : (
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">{patientStats.totalReports}</div>
                <div className="icon bg-medical-accent">
                  <FileText className="h-5 w-5" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Gender Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            {isLoading ? (
              <div className="w-full h-full flex items-center justify-center">
                <Skeleton className="h-40 w-40 rounded-full" />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Patients by Hospital</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            {isLoading ? (
              <div className="w-full h-full space-y-3">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-11/12" />
                <Skeleton className="h-8 w-10/12" />
                <Skeleton className="h-8 w-9/12" />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={getHospitalData()}
                  margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="patients" fill="#1A7DC4" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Patients */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Patients</CardTitle>
            <CardDescription>Recently registered patients in the system</CardDescription>
          </div>
          <Button variant="outline" onClick={() => navigate("/patients")}>
            <Users className="mr-2 h-4 w-4" />
            View All
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {recentPatients.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between p-3 hover:bg-muted rounded-lg cursor-pointer" onClick={() => navigate(`/patients/${patient.id}`)}>
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-full bg-medical-light text-medical-primary grid place-items-center font-medium">
                      {patient.name[0]}
                    </div>
                    <div>
                      <p className="font-medium">{patient.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}, {patient.age} yrs, {patient.bloodType}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">{patient.hospital}</div>
                    <div className="text-xs text-muted-foreground">
                      ID: {patient.id}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
