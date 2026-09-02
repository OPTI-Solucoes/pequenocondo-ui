import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { BellIcon, HomeIcon, WrenchIcon } from "lucide-react"

import { expensesChart, occupancyChart, units } from "@/showcase/data"

const occupancyConfig = {
  ocupacao: { label: "Ocupação", color: "var(--chart-1)" },
} satisfies ChartConfig

const expensesConfig = {
  valor: { label: "Gasto (R$)", color: "var(--chart-2)" },
} satisfies ChartConfig

function statusVariant(status: string) {
  if (status === "Em dia") return "success" as const
  if (status === "Atrasado") return "destructive" as const
  return "warning" as const
}

export function DataDisplaySection() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Ocupação do condomínio</CardTitle>
            <CardDescription>Últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={occupancyConfig}>
              <LineChart data={occupancyChart}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  dataKey="ocupacao"
                  type="monotone"
                  stroke="var(--color-ocupacao)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gastos por categoria</CardTitle>
            <CardDescription>Mês atual</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={expensesConfig}>
              <BarChart data={expensesChart}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="category" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="valor" fill="var(--color-valor)" radius={6} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Unidades</CardTitle>
          <CardDescription>Situação financeira por apartamento.</CardDescription>
          <CardAction>
            <Badge variant="outline">{units.length} unidades</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableCaption>Atualizado hoje às 09:12.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Unidade</TableHead>
                <TableHead>Morador</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Último pagamento</TableHead>
                <TableHead className="text-right">Saldo</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {units.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.unit}</TableCell>
                  <TableCell>{row.resident}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(row.status)}>
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{row.lastPayment}</TableCell>
                  <TableCell className="text-right font-mono">
                    {row.balance}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Avatares & Badges</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>MA</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>CE</AvatarFallback>
            </Avatar>
            <Avatar size="sm">
              <AvatarFallback>FC</AvatarFallback>
            </Avatar>
          </div>
          <AvatarGroup>
            <Avatar>
              <AvatarFallback>MA</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>CE</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>FC</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
          <div className="flex flex-wrap gap-2">
            <Badge>Padrão</Badge>
            <Badge variant="secondary">Secundário</Badge>
            <Badge variant="outline">Contorno</Badge>
            <Badge variant="success">Em dia</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="destructive">Atrasado</Badge>
            <Badge variant="info">Informativo</Badge>
          </div>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Solicitações recentes</CardTitle>
          <CardDescription>Composição com o componente Item.</CardDescription>
        </CardHeader>
        <CardContent>
          <ItemGroup>
            <Item variant="outline">
              <ItemMedia variant="icon">
                <WrenchIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Manutenção do elevador social</ItemTitle>
                <ItemDescription>
                  Aberto por Roberto Lima · Apto 412
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Badge variant="warning">Pendente</Badge>
              </ItemActions>
            </Item>
            <ItemSeparator />
            <Item variant="outline">
              <ItemMedia variant="icon">
                <HomeIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Troca de fechadura do hall</ItemTitle>
                <ItemDescription>
                  Aberto por Marina Alves · Apto 101
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Badge variant="success">Concluído</Badge>
              </ItemActions>
            </Item>
            <ItemSeparator />
            <Item variant="outline">
              <ItemMedia variant="icon">
                <BellIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Barulho fora de horário</ItemTitle>
                <ItemDescription>
                  Aberto por Fernanda Costa · Apto 305
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant="outline" size="sm">
                  Responder
                </Button>
              </ItemActions>
            </Item>
          </ItemGroup>
        </CardContent>
        <CardFooter>
          <Button variant="ghost" size="sm">
            Ver todas as solicitações
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
