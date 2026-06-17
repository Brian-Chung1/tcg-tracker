import Link from "next/link";
import Image from "next/image";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import tcgIcon from "@/public/icons/tcg.png";
import { LibraryBig, ScanSearch, Trophy } from "lucide-react";

const sidebarItems = [
  {
    title: "My Collection",
    url: "/",
    icon: LibraryBig,
  },
  {
    title: "Card Search",
    url: "/search",
    icon: ScanSearch,
  },
  {
    title: "Tournaments",
    url: "/tournaments",
    icon: Trophy,
  },
];

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      {/* header */}
      <SidebarHeader className="py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="h-14">
              <Link href="/" className="flex items-center gap-4">
                <Image
                  src={tcgIcon}
                  alt="logo"
                  width={40}
                  height={40}
                  loading="eager"
                  className="group-data-[collapsible=icon]:scale-200 transition-transform"
                />

                <span className="truncate text-2xl font-bold tracking-tight group-data-[collapsible=icon]:hidden">
                  TCG Tracker
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      {/* content */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="justify-center">
            {sidebarItems.map((item) => (
              <SidebarMenuItem key={item.title} className="p-1">
                <SidebarMenuButton
                  asChild
                  className="h-14 text-lg font-semibold pl-4"
                >
                  <Link href={item.url}>
                    <item.icon className="h-6 w-6" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
