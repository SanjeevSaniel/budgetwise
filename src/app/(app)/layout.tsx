import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { AppHeader } from "@/components/app-header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      {/*
        h-screen + overflow-hidden: the entire viewport is locked.
        Nothing here ever scrolls — each page owns its own scroll behaviour.
      */}
      <SidebarInset className="flex flex-col h-screen overflow-hidden">
        <AppHeader />
        {/*
          flex-1 + min-h-0: fills remaining height after the header.
          overflow-hidden (NOT overflow-y-auto): no scroll here.
          Each page is responsible for its own scroll:
            - Dashboard / Reports: wrap content in overflow-y-auto scrollbar-thin h-full
            - Transactions: table body has its own overflow-y-auto with calc() height
        */}
        <main className="flex-1 min-h-0 overflow-hidden">
          <div className="h-full w-full max-w-7xl mx-auto px-6 py-6 page-enter flex flex-col">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
