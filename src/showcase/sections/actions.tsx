import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Spinner } from "@/components/ui/spinner"
import {
  PlusIcon,
  TrashIcon,
  BellIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  AlignLeftIcon,
  AlignCenterIcon,
  AlignRightIcon,
  ChevronDownIcon,
} from "lucide-react"

export function ActionsSection() {
  const [saving, setSaving] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Button</CardTitle>
          <CardDescription>Variantes, tamanhos e estados.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="default">Salvar aviso</Button>
            <Button variant="secondary">Secundário</Button>
            <Button variant="outline">Contorno</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Excluir unidade</Button>
            <Button variant="link">Ver detalhes</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" aria-label="Adicionar">
              <PlusIcon />
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button>
              <BellIcon data-icon="inline-start" />
              Avisar moradores
            </Button>
            <Button variant="outline">
              Exportar
              <ChevronDownIcon data-icon="inline-end" />
            </Button>
            <Button disabled={saving} onClick={() => setSaving(true)}>
              {saving && <Spinner data-icon="inline-start" />}
              {saving ? "Salvando…" : "Salvar"}
            </Button>
            <Button variant="outline" disabled>
              Indisponível
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Button Group</CardTitle>
          <CardDescription>
            Ações relacionadas agrupadas visualmente.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <ButtonGroup>
            <Button variant="outline">
              <AlignLeftIcon />
            </Button>
            <Button variant="outline">
              <AlignCenterIcon />
            </Button>
            <Button variant="outline">
              <AlignRightIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline">
              <BoldIcon />
            </Button>
            <Button variant="outline">
              <ItalicIcon />
            </Button>
            <Button variant="outline">
              <UnderlineIcon />
            </Button>
            <ButtonGroupSeparator />
            <ButtonGroupText>Aa</ButtonGroupText>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline">
              <TrashIcon data-icon="inline-start" />
              Remover
            </Button>
          </ButtonGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Toggle & Toggle Group</CardTitle>
          <CardDescription>
            Estados liga/desliga e seleção entre poucas opções.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-6">
          <Toggle aria-label="Favoritar">
            <BellIcon />
          </Toggle>
          <ToggleGroup type="single" defaultValue="week" variant="outline">
            <ToggleGroupItem value="week">Semana</ToggleGroupItem>
            <ToggleGroupItem value="month">Mês</ToggleGroupItem>
            <ToggleGroupItem value="year">Ano</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup type="multiple" variant="outline">
            <ToggleGroupItem value="bold">
              <BoldIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic">
              <ItalicIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline">
              <UnderlineIcon />
            </ToggleGroupItem>
          </ToggleGroup>
        </CardContent>
      </Card>
    </div>
  )
}
