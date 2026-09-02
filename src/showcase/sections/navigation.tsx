import { useState } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  BellIcon,
  CalendarIcon,
  HomeIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react"

import { units } from "@/showcase/data"

export function NavigationSection() {
  const [commandOpen, setCommandOpen] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Breadcrumb & Pagination</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Painel</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Unidades</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Apto 101</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tabs</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="unidades">
            <TabsList>
              <TabsTrigger value="unidades">Unidades</TabsTrigger>
              <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
              <TabsTrigger value="avisos">Avisos</TabsTrigger>
            </TabsList>
            <TabsContent value="unidades" className="pt-4 text-sm text-muted-foreground">
              {units.length} unidades cadastradas neste condomínio.
            </TabsContent>
            <TabsContent value="financeiro" className="pt-4 text-sm text-muted-foreground">
              Saldo consolidado atualizado diariamente às 06h.
            </TabsContent>
            <TabsContent value="avisos" className="pt-4 text-sm text-muted-foreground">
              3 avisos publicados nos últimos 7 dias.
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Menubar & Navigation Menu</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>Unidades</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  Nova unidade <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>Importar planilha</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Exportar relatório</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Financeiro</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Lançar despesa</MenubarItem>
                <MenubarItem>Conciliar boletos</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Portaria</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-64 gap-1 p-2">
                    <li>
                      <NavigationMenuLink href="#">
                        Visitantes
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink href="#">
                        Encomendas
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink href="#">
                        Ocorrências
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#">Reservas</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Command Palette</CardTitle>
          <CardDescription>Busca rápida com atalhos de teclado.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button
            variant="outline"
            className="w-fit justify-between gap-3"
            onClick={() => setCommandOpen(true)}
          >
            <span className="flex items-center gap-2 text-muted-foreground">
              <SearchIcon data-icon="inline-start" />
              Buscar unidade, morador ou aviso…
            </span>
            <Kbd>⌘K</Kbd>
          </Button>

          <Command className="w-full max-w-md rounded-lg border">
            <CommandInput placeholder="Digite um comando…" />
            <CommandList>
              <CommandEmpty>Nada encontrado.</CommandEmpty>
              <CommandGroup heading="Navegação">
                <CommandItem>
                  <HomeIcon />
                  <span>Painel</span>
                </CommandItem>
                <CommandItem>
                  <UsersIcon />
                  <span>Moradores</span>
                </CommandItem>
                <CommandItem>
                  <WalletIcon />
                  <span>Financeiro</span>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Ações">
                <CommandItem>
                  <BellIcon />
                  <span>Novo aviso</span>
                  <CommandShortcut>⌘A</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <CalendarIcon />
                  <span>Agendar assembleia</span>
                </CommandItem>
                <CommandItem>
                  <SettingsIcon />
                  <span>Configurações</span>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>

          <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
            <Command>
              <CommandInput placeholder="Digite um comando…" />
              <CommandList>
                <CommandEmpty>Nada encontrado.</CommandEmpty>
                <CommandGroup heading="Navegação">
                  <CommandItem onSelect={() => setCommandOpen(false)}>
                    <HomeIcon />
                    <span>Painel</span>
                  </CommandItem>
                  <CommandItem onSelect={() => setCommandOpen(false)}>
                    <UsersIcon />
                    <span>Moradores</span>
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </CommandDialog>
        </CardContent>
      </Card>
    </div>
  )
}
