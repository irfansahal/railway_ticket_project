import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Icon, LayoutDashboard, Ticket, TrainFront, Users } from "lucide-react"
import Link from "next/link"

type Role = "OPERATOR" | "ADMIN"

const sections: {
  label: string
  items: {
    href: string
    label: string
    icon: typeof LayoutDashboard
    roles: Role[]
  }[]
}[] = [
  {
    label: "Workspace",
    items: [
      {
        href: "/dashboard",
        label: "Overview",
        icon: LayoutDashboard,
        roles: ["OPERATOR", "ADMIN"],
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        href: "/dashboard/bookings",
        label: "Bookings",
        icon: Ticket,
        roles: ["OPERATOR", "ADMIN"],
      },
      {
        href: "/dashboard/trains",
        label: "Trains",
        icon: TrainFront,
        roles: ["OPERATOR", "ADMIN"],
      },
    ],
  },
  {
    label: "Administration",
    items: [
      {
        href: "/dashboard/users",
        label: "Users & roles",
        icon: Users,
        roles: ["ADMIN"],
      },
    ],
  },
]
export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup >
            <SidebarMenu>
  {sections.map((item , indx) => (
    <SidebarMenuItem key={item.label}>
      <h1 className="p-3 bg-gray-800">{item.label}</h1>
      {item.items.map((subitem)=>(
        <SidebarMenuButton className="p-6" key={subitem.label} render={<Link href={subitem.href} />}>
        {/* <project.icon /> */}
         <div className="">
          <div className="p-5 flex items-center gap-4">
            <subitem.icon />
        <span >{subitem.label}</span>
          </div>
         </div>
      </SidebarMenuButton>
      ))} 
    </SidebarMenuItem>
  ))}
</SidebarMenu>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}