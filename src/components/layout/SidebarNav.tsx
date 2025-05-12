
import { NavLink } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { 
  SidebarContent, 
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  User, 
  Users, 
  FileText, 
  Search, 
  Settings, 
  Database,
  LogOut,
  Fingerprint,
  Activity
} from "lucide-react";

export function SidebarNav() {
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
  );
}
