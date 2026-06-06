'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import { LayoutDashboard, ArrowLeftRight, BarChart3 } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

const navItems = [
  { href: '/dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { href: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { href: '/reports',      label: 'Reports',      icon: BarChart3 },
];

/*
  New M logo — clean geometric design:
  - Dark rounded square
  - Two tall outer pillars (left teal, right emerald) — the legs of M
  - Two shorter inner wedges meeting at a valley point — the peaks of M
  - A small violet accent dot at the valley centre
*/
function MintlyLogo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Mintly"
    >
      {/* Background */}
      <rect width="32" height="32" rx="8" fill="#0d1117" />

      {/* Left outer pillar */}
      <rect x="5" y="8" width="3.5" height="16" rx="1.75" fill="#2dd4bf" />

      {/* Right outer pillar */}
      <rect x="23.5" y="8" width="3.5" height="16" rx="1.75" fill="#34d399" />

      {/* Left peak — diagonal bar from top-left inner to valley */}
      <path
        d="M8.5 8.5 L16 17 L16 19.5 L8.5 11 Z"
        fill="#67e8f9"
        rx="1"
      />

      {/* Right peak — diagonal bar from top-right inner to valley */}
      <path
        d="M23.5 8.5 L16 17 L16 19.5 L23.5 11 Z"
        fill="#38bdf8"
        rx="1"
      />

      {/* Valley accent dot */}
      <circle cx="16" cy="18.5" r="2" fill="#a78bfa" />
    </svg>
  );
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      {/* Logo */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/" />}>
              {/* Logo mark — always visible in both states */}
              <span className="shrink-0">
                <MintlyLogo size={32} />
              </span>

              {/*
                Text wordmark — hidden when sidebar collapses to icon mode.
                group-data-[collapsible=icon]:hidden is the shadcn sidebar
                convention for hiding content in collapsed state.
              */}
              <span className="flex flex-col leading-none group-data-[collapsible=icon]:hidden">
                <span className="font-bold text-[15px] tracking-tight">
                  Mint<span className="text-primary">ly</span>
                </span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Nav links */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarMenu className="gap-1">
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  render={<Link href={item.href} />}
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center justify-between px-2 py-1.5 group-data-[collapsible=icon]:justify-center">
              <span className="text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                Theme
              </span>
              <ThemeToggle />
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<a href="https://github.com/SanjeevSaniel" target="_blank" rel="noopener noreferrer" />}
              tooltip="GitHub — SanjeevSaniel"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current shrink-0" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>SanjeevSaniel</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
