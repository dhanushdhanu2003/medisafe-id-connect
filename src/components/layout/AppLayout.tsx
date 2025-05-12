
import { ReactNode } from "react";
import { 
  Sidebar,
  useSidebar
} from "@/components/ui/sidebar";
import { Header } from "./Header";
import { SidebarNav } from "./SidebarNav";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const sidebar = useSidebar();
  const isCollapsed = sidebar.state === "collapsed";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top header bar */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          className={isCollapsed ? "w-16" : "w-64"}
          collapsible="icon"
        >
          <SidebarNav />
        </Sidebar>

        {/* Main content */}
        <main className="flex-1 overflow-auto p-6 bg-gray-50">{children}</main>
      </div>
    </div>
  );
}
