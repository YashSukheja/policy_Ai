import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <AppHeader />
          <main className="flex-1 overflow-auto p-6">{children}</main>
          <footer className="border-t border-border py-4 px-6 text-center text-xs text-muted-foreground">
            PolicyAI – Making Government Policies Accessible through Artificial Intelligence.
          </footer>
        </div>
      </div>
    </SidebarProvider>
  );
}
