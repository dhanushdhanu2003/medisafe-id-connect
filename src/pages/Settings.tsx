
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Switch
} from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Settings as SettingsIcon,
  Server,
  UserCog,
  Lock,
  Fingerprint,
  Save,
  RefreshCw,
  Mail,
  AlertCircle,
  Clock,
  Shield,
  Loader2
} from "lucide-react";
import { toast } from "sonner";

const Settings = () => {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  
  // Mock settings states
  const [generalSettings, setGeneralSettings] = useState({
    hospitalName: user?.hospital || "MediAssist Hospital",
    adminEmail: "admin@mediassist.com",
    systemTheme: "light",
    defaultLanguage: "english",
    autoLogoutTime: "30"
  });
  
  const [securitySettings, setSecuritySettings] = useState({
    enableTwoFactor: true,
    requirePasswordChange: 90,
    minPasswordLength: 8,
    fingerprintTimeout: 15,
    sessionTimeout: 30
  });
  
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    emergencyAlerts: true,
    dailyReports: false,
    systemUpdates: true
  });
  
  const handleGeneralChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setGeneralSettings(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSecurityChange = (name: string, value: boolean | number | string) => {
    setSecuritySettings(prev => ({ ...prev, [name]: value }));
  };
  
  const handleNotificationChange = (name: string, value: boolean) => {
    setNotificationSettings(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSaveSettings = (settingType: string) => {
    setIsSaving(true);
    
    // Simulate saving to the server
    setTimeout(() => {
      toast.success(`${settingType} settings saved successfully`);
      setIsSaving(false);
    }, 1000);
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
            <p className="mb-4">You do not have permission to access the system settings.</p>
            <p className="text-muted-foreground">
              Only administrative users can manage system settings. If you need to change settings, please contact your system administrator.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <div className="mr-4">
          <SettingsIcon className="h-8 w-8 text-medical-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">System Settings</h1>
          <p className="text-muted-foreground">
            Configure the MediAssist system preferences and security
          </p>
        </div>
      </div>
      
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid grid-cols-3">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        
        {/* General Settings */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>Configure basic system settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <FormLabel htmlFor="hospitalName">Hospital Name</FormLabel>
                <Input
                  id="hospitalName"
                  name="hospitalName"
                  value={generalSettings.hospitalName}
                  onChange={handleGeneralChange}
                />
                <FormDescription>The name of your healthcare facility</FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel htmlFor="adminEmail">Administrator Email</FormLabel>
                <Input
                  id="adminEmail"
                  name="adminEmail"
                  type="email"
                  value={generalSettings.adminEmail}
                  onChange={handleGeneralChange}
                />
                <FormDescription>Primary contact for system notifications</FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel htmlFor="systemTheme">System Theme</FormLabel>
                <Select 
                  value={generalSettings.systemTheme}
                  onValueChange={(value) => setGeneralSettings(prev => ({ ...prev, systemTheme: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select theme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System Default</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>Default appearance theme for all users</FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel htmlFor="defaultLanguage">Default Language</FormLabel>
                <Select 
                  value={generalSettings.defaultLanguage}
                  onValueChange={(value) => setGeneralSettings(prev => ({ ...prev, defaultLanguage: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="spanish">Spanish</SelectItem>
                    <SelectItem value="french">French</SelectItem>
                    <SelectItem value="german">German</SelectItem>
                    <SelectItem value="chinese">Chinese</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>Default language for the interface</FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel htmlFor="autoLogoutTime">Auto Logout Time (minutes)</FormLabel>
                <Select 
                  value={generalSettings.autoLogoutTime}
                  onValueChange={(value) => setGeneralSettings(prev => ({ ...prev, autoLogoutTime: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                    <SelectItem value="never">Never (not recommended)</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>Time of inactivity before automatic logout</FormDescription>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button 
                onClick={() => handleSaveSettings('General')} 
                disabled={isSaving}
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
                    Save Settings
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2 h-5 w-5" />
                Security Settings
              </CardTitle>
              <CardDescription>Configure system security and access controls</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <FormLabel htmlFor="enableTwoFactor">Two-Factor Authentication</FormLabel>
                  <FormDescription>Require 2FA for all administrative users</FormDescription>
                </div>
                <Switch
                  id="enableTwoFactor"
                  checked={securitySettings.enableTwoFactor}
                  onCheckedChange={(checked) => handleSecurityChange("enableTwoFactor", checked)}
                />
              </div>
              
              <div className="space-y-2">
                <FormLabel htmlFor="requirePasswordChange">Password Expiry (days)</FormLabel>
                <Select 
                  value={securitySettings.requirePasswordChange.toString()}
                  onValueChange={(value) => handleSecurityChange("requirePasswordChange", parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select days" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 days</SelectItem>
                    <SelectItem value="60">60 days</SelectItem>
                    <SelectItem value="90">90 days</SelectItem>
                    <SelectItem value="180">180 days</SelectItem>
                    <SelectItem value="0">Never expire</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>Days before users are required to change passwords</FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel htmlFor="minPasswordLength">Minimum Password Length</FormLabel>
                <Select 
                  value={securitySettings.minPasswordLength.toString()}
                  onValueChange={(value) => handleSecurityChange("minPasswordLength", parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select minimum length" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="6">6 characters</SelectItem>
                    <SelectItem value="8">8 characters</SelectItem>
                    <SelectItem value="10">10 characters</SelectItem>
                    <SelectItem value="12">12 characters</SelectItem>
                    <SelectItem value="16">16 characters</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>Minimum required length for user passwords</FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel htmlFor="fingerprintTimeout">Fingerprint Scanner Timeout (seconds)</FormLabel>
                <Select 
                  value={securitySettings.fingerprintTimeout.toString()}
                  onValueChange={(value) => handleSecurityChange("fingerprintTimeout", parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeout" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10 seconds</SelectItem>
                    <SelectItem value="15">15 seconds</SelectItem>
                    <SelectItem value="30">30 seconds</SelectItem>
                    <SelectItem value="60">60 seconds</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>Time before fingerprint scanner session expires</FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel htmlFor="sessionTimeout">Session Timeout (minutes)</FormLabel>
                <Select 
                  value={securitySettings.sessionTimeout.toString()}
                  onValueChange={(value) => handleSecurityChange("sessionTimeout", parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeout" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">60 minutes</SelectItem>
                    <SelectItem value="120">120 minutes</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>Time before user sessions expire due to inactivity</FormDescription>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={() => {
                setSecuritySettings({
                  enableTwoFactor: true,
                  requirePasswordChange: 90,
                  minPasswordLength: 8,
                  fingerprintTimeout: 15,
                  sessionTimeout: 30
                });
                toast.success("Security settings reset to defaults");
              }}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Reset to Defaults
              </Button>
              <Button 
                onClick={() => handleSaveSettings('Security')} 
                disabled={isSaving}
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
                    Save Settings
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure system notifications and alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <FormLabel htmlFor="emailNotifications">Email Notifications</FormLabel>
                  <FormDescription>Send system notifications via email</FormDescription>
                </div>
                <Switch
                  id="emailNotifications"
                  checked={notificationSettings.emailNotifications}
                  onCheckedChange={(checked) => handleNotificationChange("emailNotifications", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <FormLabel htmlFor="smsNotifications">SMS Notifications</FormLabel>
                  <FormDescription>Send urgent notifications via SMS</FormDescription>
                </div>
                <Switch
                  id="smsNotifications"
                  checked={notificationSettings.smsNotifications}
                  onCheckedChange={(checked) => handleNotificationChange("smsNotifications", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <FormLabel htmlFor="emergencyAlerts">Emergency Alerts</FormLabel>
                  <FormDescription>Receive emergency and critical patient notifications</FormDescription>
                </div>
                <Switch
                  id="emergencyAlerts"
                  checked={notificationSettings.emergencyAlerts}
                  onCheckedChange={(checked) => handleNotificationChange("emergencyAlerts", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <FormLabel htmlFor="dailyReports">Daily Reports</FormLabel>
                  <FormDescription>Receive daily activity summary reports</FormDescription>
                </div>
                <Switch
                  id="dailyReports"
                  checked={notificationSettings.dailyReports}
                  onCheckedChange={(checked) => handleNotificationChange("dailyReports", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <FormLabel htmlFor="systemUpdates">System Updates</FormLabel>
                  <FormDescription>Notifications about system maintenance and updates</FormDescription>
                </div>
                <Switch
                  id="systemUpdates"
                  checked={notificationSettings.systemUpdates}
                  onCheckedChange={(checked) => handleNotificationChange("systemUpdates", checked)}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button 
                onClick={() => handleSaveSettings('Notification')} 
                disabled={isSaving}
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
                    Save Settings
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
