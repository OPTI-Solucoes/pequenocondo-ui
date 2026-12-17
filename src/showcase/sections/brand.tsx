import { useState } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AppHeader } from "@/components/brand/app-header"
import { BottomNav } from "@/components/brand/bottom-nav"
import { Icon } from "@/components/brand/icon"
import { iconNames, type IconName } from "@/components/brand/icon-registry"
import { IconTile } from "@/components/brand/icon-tile"

const tiles: { key: string; label: string; icon: IconName }[] = [
  { key: "moradores", label: "Moradores", icon: "building-2" },
  { key: "reservas", label: "Reservas", icon: "key" },
  { key: "votacao", label: "Votação", icon: "vote" },
  { key: "financas", label: "Finanças", icon: "trending-up" },
]

export function BrandSection() {
  const [tab, setTab] = useState("home")
  const [tile, setTile] = useState("moradores")

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Icon</CardTitle>
          <CardDescription>
            Ícones Lucide de contorno (traço 2px) que seguem a cor do texto.
            Os quatro atalhos principais ficam sempre dentro de um IconTile.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-9">
            {iconNames.map((name) => (
              <div key={name} className="flex flex-col items-center gap-1">
                <Icon name={name} size={24} />
                <span className="text-center text-[10px] text-muted-foreground">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>IconTile</CardTitle>
          <CardDescription>
            Atalho da tela inicial. O tile ativo é laranja; os demais são
            creme.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          {tiles.map((item) => (
            <IconTile
              key={item.key}
              label={item.label}
              icon={item.icon}
              active={tile === item.key}
              onClick={() => setTile(item.key)}
            />
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AppHeader e BottomNav</CardTitle>
          <CardDescription>
            Barra superior e barra de abas do app do morador.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mx-auto flex max-w-sm flex-col overflow-hidden rounded-lg border">
            <AppHeader
              title="Início"
              subtitle="Condomínio Jardim das Acácias"
              right={<Icon name="bell" size={22} title="Avisos" />}
            />
            <div className="h-24 bg-surface-app-raised" />
            <BottomNav active={tab} onChange={setTab} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Botões, badges e campo</CardTitle>
          <CardDescription>
            Hover clareia (brightness 1.1), pressionar encolhe para 0.97, foco
            é um anel orange-400. Sem movimento com prefers-reduced-motion.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Cadastrar unidade</Button>
            <Button variant="secondary">Nova reserva</Button>
            <Button variant="outline">Ver avisos</Button>
            <Button variant="ghost">Cancelar</Button>
            <Button disabled>Indisponível</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Em aberto</Badge>
            <Badge variant="secondary">Neutro</Badge>
            <Badge variant="success">Pago</Badge>
            <Badge variant="destructive">Vencido</Badge>
          </div>
          <div className="grid max-w-sm gap-3">
            <Input placeholder="Número da unidade" />
            <Input placeholder="Com erro" aria-invalid />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
