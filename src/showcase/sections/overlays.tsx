import { toast } from "sonner"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  MoreHorizontalIcon,
  PencilIcon,
  TrashIcon,
  UserIcon,
  SettingsIcon,
  LogOutIcon,
} from "lucide-react"

export function OverlaysSection() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Dialog, Alert Dialog, Sheet & Drawer</CardTitle>
          <CardDescription>Camadas modais para ações e formulários.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Editar unidade</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Editar unidade</DialogTitle>
                <DialogDescription>
                  Atualize os dados da unidade e do morador responsável.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="edit-unit">Unidade</FieldLabel>
                  <Input id="edit-unit" defaultValue="Apto 101" />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancelar</Button>
                </DialogClose>
                <Button
                  onClick={() => toast("Unidade atualizada")}
                >
                  Salvar
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">Remover morador</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Remover morador?</AlertDialogTitle>
                <AlertDialogDescription>
                  Essa ação não pode ser desfeita. O morador perderá acesso
                  ao aplicativo do condomínio.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => toast("Morador removido")}
                >
                  Remover
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Novo aviso</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Novo aviso</SheetTitle>
                <SheetDescription>
                  Publique um comunicado para todos os moradores.
                </SheetDescription>
              </SheetHeader>
              <FieldGroup className="px-4">
                <Field>
                  <FieldLabel htmlFor="notice-title">Título</FieldLabel>
                  <Input id="notice-title" placeholder="Manutenção do elevador" />
                </Field>
              </FieldGroup>
              <SheetFooter>
                <Button onClick={() => toast("Aviso publicado")}>
                  Publicar
                </Button>
                <SheetClose asChild>
                  <Button variant="outline">Cancelar</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Registrar visitante</Button>
            </DrawerTrigger>
            <DrawerContent>
              <div className="mx-auto w-full max-w-sm">
                <DrawerHeader>
                  <DrawerTitle>Registrar visitante</DrawerTitle>
                  <DrawerDescription>
                    Informe os dados para liberar a entrada.
                  </DrawerDescription>
                </DrawerHeader>
                <FieldGroup className="px-4">
                  <Field>
                    <FieldLabel htmlFor="visitor-name">Nome do visitante</FieldLabel>
                    <Input id="visitor-name" placeholder="Nome completo" />
                  </Field>
                </FieldGroup>
                <DrawerFooter>
                  <Button onClick={() => toast("Visitante registrado")}>
                    Liberar entrada
                  </Button>
                  <DrawerClose asChild>
                    <Button variant="outline">Cancelar</Button>
                  </DrawerClose>
                </DrawerFooter>
              </div>
            </DrawerContent>
          </Drawer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Popover, Hover Card & Tooltip</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Filtros</Button>
            </PopoverTrigger>
            <PopoverContent className="flex flex-col gap-2">
              <p className="text-sm font-medium">Filtrar unidades</p>
              <p className="text-sm text-muted-foreground">
                Escolha status e bloco para refinar a lista.
              </p>
            </PopoverContent>
          </Popover>

          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="link">@marina.alves</Button>
            </HoverCardTrigger>
            <HoverCardContent className="flex gap-3">
              <Avatar>
                <AvatarFallback>MA</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Marina Alves</p>
                <p className="text-sm text-muted-foreground">
                  Apto 101 · moradora desde 2022
                </p>
              </div>
            </HoverCardContent>
          </HoverCard>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Mais opções">
                <MoreHorizontalIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Mais opções</TooltipContent>
          </Tooltip>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dropdown Menu & Context Menu</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-6">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Minha conta</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Síndico</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <UserIcon />
                  Perfil
                  <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SettingsIcon />
                  Configurações
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOutIcon />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ContextMenu>
            <ContextMenuTrigger className="flex h-20 w-56 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
              Clique com o botão direito
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem>
                <PencilIcon />
                Editar
              </ContextMenuItem>
              <ContextMenuItem variant="destructive">
                <TrashIcon />
                Excluir
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>Duplicar</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </CardContent>
      </Card>
    </div>
  )
}
