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
      <h1>{item.label}</h1>
      {item.items.map((subitem)=>(
        <SidebarMenuButton key={subitem.label} render={<a href={subitem.href} />}>
        {/* <project.icon /> */}
         <subitem.icon />
        <span>{subitem.label}</span>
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