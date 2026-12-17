import { useState } from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Logo } from "@/components/brand/logo"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import {
  LayoutGridIcon,
  MousePointerClickIcon,
  FormInputIcon,
  TableIcon,
  CompassIcon,
  SquareStackIcon,
  BellRingIcon,
  Rows3Icon,
  MessageCircleIcon,
  ShapesIcon,
} from "lucide-react"

import { FoundationsSection } from "@/showcase/sections/foundations"
import { BrandSection } from "@/showcase/sections/brand"
import { ActionsSection } from "@/showcase/sections/actions"
import { FormsSection } from "@/showcase/sections/forms"
import { DataDisplaySection } from "@/showcase/sections/data-display"
import { NavigationSection } from "@/showcase/sections/navigation"
import { OverlaysSection } from "@/showcase/sections/overlays"
import { FeedbackSection } from "@/showcase/sections/feedback"
import { LayoutSection } from "@/showcase/sections/layout"
import { ChatSection } from "@/showcase/sections/chat"

const sections = [
  { id: "foundations", label: "Fundamentos", icon: LayoutGridIcon, Component: FoundationsSection },
  { id: "brand", label: "Marca", icon: ShapesIcon, Component: BrandSection },
  { id: "actions", label: "Ações", icon: MousePointerClickIcon, Component: ActionsSection },
  { id: "forms", label: "Formulários", icon: FormInputIcon, Component: FormsSection },
  { id: "data", label: "Dados", icon: TableIcon, Component: DataDisplaySection },
  { id: "navigation", label: "Navegação", icon: CompassIcon, Component: NavigationSection },
  { id: "overlays", label: "Overlays", icon: SquareStackIcon, Component: OverlaysSection },
  { id: "feedback", label: "Feedback", icon: BellRingIcon, Component: FeedbackSection },
  { id: "layout", label: "Layout", icon: Rows3Icon, Component: LayoutSection },
  { id: "chat", label: "Conversas", icon: MessageCircleIcon, Component: ChatSection },
] as const

export function App() {
  const [active, setActive] = useState<(typeof sections)[number]["id"]>(
    "foundations"
  )
  const current = sections.find((section) => section.id === active) ?? sections[0]
  const Active = current.Component

  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 px-2 py-1.5">
              <Logo variant="mark" tone="on-dark" height={32} />
              <div className="flex flex-col">
                <span className="font-heading text-sm font-bold">
                  PequenoCondo
                </span>
                <span className="text-xs text-sidebar-foreground/60">
                  UI Kit
                </span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Componentes</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sections.map((section) => (
                    <SidebarMenuItem key={section.id}>
                      <SidebarMenuButton
                        isActive={section.id === active}
                        onClick={() => setActive(section.id)}
                      >
                        <section.icon />
                        <span>{section.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center justify-between px-2 py-1.5 text-xs text-sidebar-foreground/60">
              <span>62 componentes shadcn/ui</span>
              <Badge variant="outline" className="border-sidebar-border text-sidebar-foreground">
                d = tema
              </Badge>
            </div>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>{current.label}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>
          <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
            <Active />
          </div>
        </SidebarInset>
      </SidebarProvider>
      <Toaster position="bottom-right" />
    </TooltipProvider>
  )
}

export default App
