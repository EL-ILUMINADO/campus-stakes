"use client";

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
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Wallet,
  History,
  Settings,
  LogOut,
  Flame,
  Users,
  DollarSign,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { Badge } from "@/components/ui/badge";

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    showAdminBadge: true,
  },
  {
    title: "Wallet",
    url: "/dashboard/wallet",
    icon: Wallet,
  },
  {
    title: "Bet History",
    url: "/dashboard/history",
    icon: History,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

// Admin-only items
const adminItems = [
  {
    title: "Manage Users",
    url: "/dashboard/admin/users",
    icon: Users,
  },
  {
    title: "Payouts",
    url: "/dashboard/admin/payouts",
    icon: DollarSign,
  },
  {
    title: "All Matches",
    url: "/dashboard/admin/matches",
    icon: Trophy,
  },
];

// Strict user type for component props
interface AppSidebarProps {
  user: {
    given_name: string | null;
    family_name: string | null;
    email: string | null;
    picture: string | null;
  };
  isAdmin: boolean;
}

export function AppSidebar({ user, isAdmin }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <Sidebar
      variant="sidebar"
      collapsible="offcanvas"
      className="border-r border-zinc-800 bg-zinc-950"
    >
      <SidebarHeader className="bg-zinc-950 border-b border-zinc-800 p-4">
        <Link href="/" className="flex items-center gap-2 px-2">
          <div className="bg-green-500 rounded-md p-1">
            <Flame className="text-zinc-950 size-5 fill-zinc-950" />
          </div>
          <span className="font-space-grotesk font-bold text-lg text-white tracking-tight">
            CAMPUS<span className="text-green-500">STAKES</span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="bg-zinc-950 text-zinc-400">
        <SidebarGroup>
          <SidebarGroupLabel className="text-zinc-500 uppercase tracking-widest text-xs font-bold px-4 py-2">
            Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2 px-2">
              {items.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className="hover:bg-zinc-900 hover:text-white data-[active=true]:bg-green-500/10 data-[active=true]:text-green-500 transition-all duration-200"
                    >
                      <Link href={item.url} className="flex items-center gap-3">
                        <item.icon className="h-4 w-4" />
                        <span className="font-medium">{item.title}</span>
                        {item.showAdminBadge && isAdmin && (
                          <Badge className="ml-auto bg-linear-to-r from-orange-500 to-red-500 text-white text-[10px] px-2 py-0.5 font-bold border-0">
                            ADMIN
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Admin Section */}
        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-zinc-500 uppercase tracking-widest text-xs font-bold px-4 py-2">
              Admin
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-2 px-2">
                {adminItems.map((item) => {
                  const isActive = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className="hover:bg-zinc-900 hover:text-white data-[active=true]:bg-orange-500/10 data-[active=true]:text-orange-500 transition-all duration-200"
                      >
                        <Link
                          href={item.url}
                          className="flex items-center gap-3"
                        >
                          <item.icon className="h-4 w-4" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="bg-zinc-950 border-t border-zinc-800 p-4">
        {/* User Info */}
        <div className="flex items-center gap-3 px-2 py-3 mb-2 rounded-lg bg-zinc-900/50 border border-zinc-800/50">
          <div className="h-9 w-9 rounded-full bg-zinc-800 overflow-hidden shrink-0">
            {user.picture ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.picture}
                alt="User Avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-zinc-500 font-bold bg-zinc-900 text-xs">
                {user.given_name?.[0] || "U"}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white truncate">
              {user.given_name} {user.family_name}
            </p>
            <p className="text-xs text-zinc-500 truncate">{user.email}</p>
          </div>
        </div>

        <LogoutLink className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors justify-center">
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </LogoutLink>
      </SidebarFooter>
    </Sidebar>
  );
}
