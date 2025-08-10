import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Home, Calculator, Workflow, BookOpen, User } from "lucide-react";
import { Link } from "react-router";

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="p-4">
          <h2 className="text-lg font-semibold group-data-[collapsible=icon]:hidden">
            Teach AI
          </h2>
          <div className="group-data-[collapsible=icon]:block hidden">
            <h2 className="text-lg font-semibold">TA</h2>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Home">
                <Link to="/">
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Dashboard">
                <Link to="/app">
                  <Calculator className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Workflow">
                <Link to="/app/workflow">
                  <Workflow className="w-4 h-4" />
                  <span>Workflow</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Lessons">
                <Link to="/app/lesson">
                  <BookOpen className="w-4 h-4" />
                  <span>Lessons</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="p-4 flex items-center justify-between text-sm text-gray-500 group-data-[collapsible=icon]:hidden">
          <span>© 2024 Teach AI</span>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <User className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 flex items-center justify-center text-sm text-gray-500 group-data-[collapsible=icon]:block hidden">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <User className="w-4 h-4" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
