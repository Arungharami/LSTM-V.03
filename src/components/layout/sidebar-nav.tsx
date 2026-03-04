'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart2,
  LayoutDashboard,
  Settings,
  ShieldAlert,
  Wallet,
} from 'lucide-react';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '../ui/button';

const menuItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/alerts',
    label: 'Alerts',
    icon: ShieldAlert,
  },
  {
    href: '/analytics',
    label: 'Analytics',
    icon: BarChart2,
  },
  {
    href: '/admin',
    label: 'Settings',
    icon: Settings,
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="h-14 items-center justify-center gap-2 px-2 text-lg font-semibold sm:h-16">
        <Wallet className="size-6 text-primary" />
        <span className="font-headline group-data-[collapsible=icon]:hidden">
          SentinelFlow
        </span>
      </SidebarHeader>

      <SidebarMenu className="flex-1 p-2">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith(item.href)}
              tooltip={{
                children: item.label,
                className: 'group-data-[collapsible=icon]:block hidden',
              }}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      
      <SidebarFooter className="p-2">
        <Button variant="outline" className="w-full justify-start group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:p-0">
          <Settings className="size-4"/>
          <span className="group-data-[collapsible=icon]:hidden ml-2">App Settings</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
