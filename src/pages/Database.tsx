
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Progress
} from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Database as DatabaseIcon,
  AlertCircle,
  RefreshCw,
  Shield,
  Download,
  Upload,
  FileText,
  Server,
  X,
  Check,
  Loader2,
  HardDrive
} from "lucide-react";
import { toast } from "sonner";

// Dummy hospital connection data
const hospitalConnections = [
  { 
    id: "hosp1", 
    name: "City General Hospital", 
    status: "online", 
    lastSync: "2025-05-11T08:23:00Z", 
    patients: 1243, 
    records: 5182 
  },
  { 
    id: "hosp2", 
    name: "Memorial Medical Center", 
    status: "online", 
    lastSync: "2025-05-12T07:15:00Z", 
    patients: 892, 
    records: 3671 
  },
  { 
    id: "hosp3", 
    name: "St. Mary's Hospital", 
    status: "offline", 
    lastSync: "2025-05-10T14:45:00Z", 
    patients: 517, 
    records: 2105 
  },
  { 
    id: "hosp4", 
    name: "Central Medical Clinic", 
    status: "online", 
    lastSync: "2025-05-12T02:30:00Z", 
    patients: 386, 
    records: 945 
  },
];

const Database = () => {
  const { user } = useAuth();
  const [isBackupRunning, setIsBackupRunning] = useState(false);
  const [isSyncRunning, setIsSyncRunning] = useState(false);
  const [backupProgress, setBackupProgress] = useState(0);
  const [syncProgress, setIsSyncProgress] = useState(0);
  const [databaseStats, setDatabaseStats] = useState({
    totalPatients: 3038,
    totalReports: 11903,
    dbSize: "1.84",
    lastBackup: "2025-05-11T23:00:00Z",
    version: "3.2.1",
    uptime: "7 days, 14 hours"
  });
  
  // Run backup simulation
  const runBackup = () => {
    setIsBackupRunning(true);
    setBackupProgress(0);
    
    const interval = setInterval(() => {
      setBackupProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBackupRunning(false);
          toast.success("Database backup completed successfully!");
          setDatabaseStats(prev => ({
            ...prev,
            lastBackup: new Date().toISOString()
          }));
          return 100;
        }
        return prev + 5;
      });
    }, 300);
  };
  
  // Run sync simulation
  const runSync = () => {
    setIsSyncRunning(true);
    setIsSyncProgress(0);
    
    const interval = setInterval(() => {
      setIsSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSyncRunning(false);
          toast.success("Database synchronization completed!");
          return 100;
        }
        return prev + 4;
      });
    }, 200);
  };
  
  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };
  
  // If not admin, show error
  if (user?.role !== "admin") {
    return (
      <div className="container max-w-4xl mx-auto py-12">
        <Card className="border-destructive/50">
          <CardHeader className="bg-destructive/10">
            <CardTitle className="flex items-center text-destructive">
              <AlertCircle className="mr-2 h-5 w-5" />
              Access Denied
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="mb-4">You do not have permission to access the database management.</p>
            <p className="text-muted-foreground">
              Only administrative users can manage database settings. If you need database access, please contact your system administrator.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-5xl mx-auto">
      <div className="flex items-center mb-6">
        <div className="mr-4">
          <DatabaseIcon className="h-8 w-8 text-medical-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Database Management</h1>
          <p className="text-muted-foreground">
            Manage and maintain the MediAssist distributed database system
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold">{databaseStats.totalPatients}</div>
              <div className="p-2 rounded-full bg-medical-primary/10 text-medical-primary">
                <User className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Medical Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold">{databaseStats.totalReports}</div>
              <div className="p-2 rounded-full bg-medical-secondary/10 text-medical-secondary">
                <FileText className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Database Size</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold">{databaseStats.dbSize} GB</div>
              <div className="p-2 rounded-full bg-medical-accent/10 text-medical-accent">
                <HardDrive className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="hospitals" className="space-y-6">
        <TabsList className="grid grid-cols-3">
          <TabsTrigger value="hospitals">Connected Hospitals</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="logs">System Logs</TabsTrigger>
        </TabsList>
        
        {/* Connected Hospitals */}
        <TabsContent value="hospitals">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Server className="mr-2 h-5 w-5" />
                Connected Hospitals
              </CardTitle>
              <CardDescription>
                Status of all connected hospital databases in the distributed system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="h-10 px-4 text-left font-medium">Hospital</th>
                      <th className="h-10 px-4 text-left font-medium">Status</th>
                      <th className="h-10 px-4 text-left font-medium">Last Sync</th>
                      <th className="h-10 px-4 text-left font-medium">Patients</th>
                      <th className="h-10 px-4 text-left font-medium">Records</th>
                      <th className="h-10 px-4 text-left font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hospitalConnections.map(hospital => (
                      <tr key={hospital.id} className="border-b">
                        <td className="p-4 font-medium">{hospital.name}</td>
                        <td className="p-4">
                          {hospital.status === "online" ? (
                            <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                              <Check className="mr-1 h-3 w-3" /> Online
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
                              <X className="mr-1 h-3 w-3" /> Offline
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-muted-foreground">{formatDate(hospital.lastSync)}</td>
                        <td className="p-4">{hospital.patients}</td>
                        <td className="p-4">{hospital.records}</td>
                        <td className="p-4">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            disabled={hospital.status !== "online"}
                            onClick={() => {
                              toast.success(`Synchronizing with ${hospital.name}...`);
                              setTimeout(() => {
                                toast.success(`Sync with ${hospital.name} complete`);
                              }, 2000);
                            }}
                          >
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="text-sm text-muted-foreground">
                Last system-wide sync: {formatDate(new Date().toISOString())}
              </div>
              <Button 
                onClick={runSync} 
                disabled={isSyncRunning}
              >
                {isSyncRunning ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Syncing... ({syncProgress}%)
                  </>
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Sync All Hospitals
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
          
          {isSyncRunning && (
            <Progress value={syncProgress} className="h-2 mt-2" />
          )}
        </TabsContent>
        
        {/* Database Maintenance */}
        <TabsContent value="maintenance">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Backup & Restore</CardTitle>
                <CardDescription>Create and manage database backups</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm">
                  <div className="font-medium">Last Backup:</div>
                  <div>{formatDate(databaseStats.lastBackup)}</div>
                </div>
                
                <div className="rounded-md border p-4">
                  <div className="font-medium mb-2">Backup Settings</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Automatic daily backups</span>
                      <span className="text-green-600 font-medium">Enabled</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Backup retention</span>
                      <span>30 days</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Compression</span>
                      <span>Enabled (Level 3)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Encryption</span>
                      <span>AES-256</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline">Restore Backup</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action will restore the database from the latest backup. 
                        Any data created since the last backup will be lost. This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => {
                          toast.info("Database restore initiated");
                          setTimeout(() => {
                            toast.success("Database successfully restored from backup");
                          }, 3000);
                        }}
                        className="bg-destructive hover:bg-destructive/90"
                      >
                        Restore
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                
                <Button 
                  onClick={runBackup}
                  disabled={isBackupRunning}
                >
                  {isBackupRunning ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Backing Up... ({backupProgress}%)
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Create Backup
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Database Information</CardTitle>
                <CardDescription>System information and maintenance options</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="font-medium">Database Version:</div>
                    <div>{databaseStats.version}</div>
                    
                    <div className="font-medium">Uptime:</div>
                    <div>{databaseStats.uptime}</div>
                    
                    <div className="font-medium">Storage Used:</div>
                    <div>{databaseStats.dbSize} GB</div>
                    
                    <div className="font-medium">Storage Capacity:</div>
                    <div>10.00 GB</div>
                    
                    <div className="font-medium">Storage Usage:</div>
                    <div>{Math.round((parseFloat(databaseStats.dbSize) / 10) * 100)}%</div>
                  </div>
                  
                  <Progress value={(parseFloat(databaseStats.dbSize) / 10) * 100} />
                  
                  <div className="rounded-md border p-4 bg-amber-50 border-amber-200">
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 mr-3" />
                      <div>
                        <div className="font-medium text-amber-800">Maintenance Notice</div>
                        <div className="text-sm text-amber-700">
                          Scheduled maintenance for database optimization is planned for May 15, 2025 at 02:00 AM. Expected downtime: 30 minutes.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => {
                  toast.success("Database verification started");
                  setTimeout(() => {
                    toast.success("Database integrity check passed");
                  }, 2000);
                }}>
                  <Shield className="mr-2 h-4 w-4" />
                  Verify Integrity
                </Button>
                
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                      Optimize Database
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Run database optimization?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will optimize database indices and defragment tables to improve performance.
                        The database will remain available but may be slower during optimization.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => {
                          toast.info("Database optimization started");
                          setTimeout(() => {
                            toast.success("Database optimization completed successfully");
                          }, 3000);
                        }}
                      >
                        Optimize
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardFooter>
            </Card>
          </div>
          
          {isBackupRunning && (
            <Progress value={backupProgress} className="h-2 mt-2" />
          )}
        </TabsContent>
        
        {/* System Logs */}
        <TabsContent value="logs">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>System Logs</CardTitle>
                <CardDescription>
                  Database activity and system logs
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={() => {
                toast.success("Logs exported to CSV");
              }}>
                <Download className="mr-2 h-4 w-4" />
                Export Logs
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border bg-muted/30 font-mono text-xs">
                <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 07:30:15]</span>
                    <span className="text-green-600 font-medium">[INFO]</span>
                    <span className="ml-2">Daily backup completed successfully. Size: 1.84GB, Duration: 124s</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 07:15:02]</span>
                    <span className="text-green-600 font-medium">[INFO]</span>
                    <span className="ml-2">Sync with Memorial Medical Center completed. Transferred 37 records.</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 06:42:18]</span>
                    <span className="text-amber-600 font-medium">[WARN]</span>
                    <span className="ml-2">Connection to St. Mary's Hospital timed out. Retry scheduled.</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 05:17:45]</span>
                    <span className="text-green-600 font-medium">[INFO]</span>
                    <span className="ml-2">New patient registered: ID p1023, Hospital: City General Hospital</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 04:55:10]</span>
                    <span className="text-green-600 font-medium">[INFO]</span>
                    <span className="ml-2">User login: doctor@mediassist.com (IP: 192.168.1.105)</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 03:30:22]</span>
                    <span className="text-red-600 font-medium">[ERROR]</span>
                    <span className="ml-2">Failed to establish secure connection to St. Mary's Hospital. SSL certificate expired.</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 02:45:15]</span>
                    <span className="text-amber-600 font-medium">[WARN]</span>
                    <span className="ml-2">Database storage usage exceeds 75% (7.53/10.00 GB). Consider cleanup.</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 02:30:00]</span>
                    <span className="text-green-600 font-medium">[INFO]</span>
                    <span className="ml-2">Sync with Central Medical Clinic completed. Transferred 12 records.</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 01:15:43]</span>
                    <span className="text-green-600 font-medium">[INFO]</span>
                    <span className="ml-2">New medical report created: ID r534, Patient: p782, Doctor: Dr. Maria Garcia</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 00:45:12]</span>
                    <span className="text-green-600 font-medium">[INFO]</span>
                    <span className="ml-2">System health check completed. All services operational.</span>
                  </div>
                  <div className="flex">
                    <span className="text-muted-foreground w-32">[2025-05-12 00:00:00]</span>
                    <span className="text-green-600 font-medium">[INFO]</span>
                    <span className="ml-2">Daily statistics generated. Total patients: 3038, Total reports: 11903</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Need to import the missing User icon
import { User } from "lucide-react";

export default Database;
