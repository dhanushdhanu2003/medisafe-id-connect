
import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  User, 
  Users, 
  FileText, 
  Search, 
  Bell, 
  Settings, 
  Database,
  LogOut,
  Fingerprint,
  Hospital,
  Activity
} from "lucide-react";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const sidebar = useSidebar();
  const isCollapsed = sidebar.state === "collapsed";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "hover:bg-sidebar-accent/30";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top header bar */}
      <header className="h-16 border-b bg-white flex items-center justify-between px-4">
        <div className="flex items-center space-x-3">
          <SidebarTrigger className="text-medical-primary" />
          <div className="flex items-center">
            <Hospital className="h-6 w-6 text-medical-primary" />
            <span className="font-semibold text-xl ml-2 text-medical-primary">MediAssist</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-medical-primary text-white grid place-items-center">
              {user?.name[0]}
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.role}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          className={isCollapsed ? "w-16" : "w-64"}
          collapsible="icon"
        >
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <NavLink to="/dashboard" className={navLinkClass}>
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        {!isCollapsed && <span>Dashboard</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            
            <SidebarGroup>
              <SidebarGroupLabel>Patients</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <NavLink to="/patients" className={navLinkClass}>
                        <Users className="mr-2 h-4 w-4" />
                        {!isCollapsed && <span>All Patients</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <NavLink to="/patients/register" className={navLinkClass}>
                        <User className="mr-2 h-4 w-4" />
                        {!isCollapsed && <span>Register Patient</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <NavLink to="/patients/fingerprint" className={navLinkClass}>
                        <Fingerprint className="mr-2 h-4 w-4" />
                        {!isCollapsed && <span>Fingerprint Search</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Medical Records</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <NavLink to="/reports" className={navLinkClass}>
                        <FileText className="mr-2 h-4 w-4" />
                        {!isCollapsed && <span>Reports</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <NavLink to="/emergency" className={navLinkClass}>
                        <Activity className="mr-2 h-4 w-4" />
                        {!isCollapsed && <span>Emergency</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {user?.role === "admin" && (
              <SidebarGroup>
                <SidebarGroupLabel>Administration</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <NavLink to="/settings" className={navLinkClass}>
                          <Settings className="mr-2 h-4 w-4" />
                          {!isCollapsed && <span>Settings</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <NavLink to="/database" className={navLinkClass}>
                          <Database className="mr-2 h-4 w-4" />
                          {!isCollapsed && <span>Database</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
            
            <div className="mt-auto p-4">
              <Button 
                variant="ghost" 
                className={`w-full justify-start text-medical-alert hover:text-medical-alert hover:bg-medical-alert/10`}
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                {!isCollapsed && <span>Logout</span>}
              </Button>
            </div>
          </SidebarContent>
        </Sidebar>

        {/* Main content */}
        <main className="flex-1 overflow-auto p-6 bg-gray-50">{children}</main>
      </div>
    </div>
  );
}
