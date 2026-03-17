import {
  LayoutDashboard, Bot, Search, Award, CheckCircle, Brain, Radar, Globe,
  Lightbulb, BookOpen, User, LogOut } from
"lucide-react";
import { useState, useEffect } from "react";
import { NavLink } from "@/components/NavLink";
import { useLocation, useNavigate, Link } from "react-router-dom";
import logo from "@/assets/policyai-logo.png";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter, useSidebar } from
"@/components/ui/sidebar";
import { getUserProfile, logout } from "@/lib/auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const items = [
{ title: "Dashboard", url: "/", icon: LayoutDashboard },
{ title: "AI Policy Assistant", url: "/assistant", icon: Bot },
{ title: "Scheme Recommendations", url: "/recommendations", icon: Award },
{ title: "Eligibility Checker", url: "/eligibility", icon: CheckCircle },
{ title: "Policy Library", url: "/library", icon: BookOpen }];


export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(getUserProfile());

  useEffect(() => {
    // Sync profile on mount or after navigation (e.g. from onboarding)
    const currentProfile = getUserProfile();
    if (currentProfile) {
      setProfile(currentProfile);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent className="bg-sidebar pt-4">
        <div className="flex items-center gap-2 px-4 mb-6">
          <img alt="PolicyAI" className="w-12 h-12 rounded-xl" src="/lovable-uploads/24912891-cf5f-4f37-951b-52e4ebb404b6.png" />
          {!collapsed &&
          <div>
              <span className="text-sm font-bold text-sidebar-accent-foreground">PolicyAI</span>
              <p className="text-[10px] text-sidebar-foreground/60">AI Powered Policy Intelligence</p>
            </div>
          }
        </div>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) =>
              <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                    to={item.url}
                    end={item.url === "/"}
                    className="text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                    activeClassName="bg-sidebar-accent text-sidebar-primary font-medium">
                    
                      <item.icon className="h-4 w-4 mr-2 shrink-0" />
                      {!collapsed && <span className="text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-sidebar border-t border-sidebar-accent p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            {collapsed ? (
              <SidebarMenuButton asChild>
                <Link to="/profile">
                  <User className="h-4 w-4" />
                </Link>
              </SidebarMenuButton>
            ) : (
              <div className="flex flex-col gap-4">
                <Link to="/profile" className="flex items-center gap-3 p-2 rounded-xl hover:bg-sidebar-accent transition-colors group">
                  <Avatar className="h-9 w-9 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                      {profile?.name?.split(' ').map(n => n[0]).join('') || 'RS'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-sidebar-accent-foreground truncate">{profile?.name || 'Rahul Sharma'}</span>
                    <span className="text-[10px] text-sidebar-foreground/60 truncate">{profile?.occupation || 'Entrepreneur'} • {profile?.state || 'Maharashtra'}</span>
                  </div>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-xs text-sidebar-foreground/60 hover:text-destructive transition-colors px-2"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>);

}
