import React from "react";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Home, MessageSquare, AlertTriangle, LayoutDashboard, User, LogOut, Bell, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { title: "Feed", url: "/feed", icon: Home, roles: ["student", "teacher", "admin"] as UserRole[] },
  { title: "Complaints", url: "/complaints", icon: AlertTriangle, roles: ["student", "teacher", "admin"] as UserRole[] },
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard, roles: ["admin"] as UserRole[] },
  { title: "Assigned", url: "/assigned", icon: MessageSquare, roles: ["teacher"] as UserRole[] },
  { title: "Notifications", url: "/notifications", icon: Bell, roles: ["student", "teacher", "admin"] as UserRole[] },
  { title: "Profile", url: "/profile", icon: User, roles: ["student", "teacher", "admin"] as UserRole[] },
];

export function AppSidebar() {
  const { user, logout } = useAuth();
  const { unreadCount } = useData();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  if (!user) return null;

  const filteredItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent className="glass-subtle">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 py-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-primary-foreground" />
              </div>
              {!collapsed && <span className="text-base font-bold gradient-text">Campus Connect</span>}
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && (
                        <span className="flex-1">{item.title}</span>
                      )}
                      {!collapsed && item.title === "Notifications" && unreadCount > 0 && (
                        <Badge className="gradient-primary text-primary-foreground text-xs px-1.5 py-0 h-5 min-w-5 flex items-center justify-center border-0">
                          {unreadCount}
                        </Badge>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="glass-subtle p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold shrink-0">
            {user.name.charAt(0)}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          )}
          {!collapsed && (
            <button onClick={logout} className="p-1.5 rounded-md hover:bg-muted transition-colors" title="Logout">
              <LogOut className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
