import { toast } from "sonner"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  CheckCircle2Icon,
  InboxIcon,
  InfoIcon,
  TriangleAlertIcon,
  XCircleIcon,
} from "lucide-react"

export function FeedbackSection() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Alert</CardTitle>
          <CardDescription>
            Estados semânticos alinhados à paleta PequenoCondo.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Alert>
            <InfoIcon />
            <AlertTitle>Assembleia marcada</AlertTitle>
            <AlertDescription>
              A assembleia geral acontece dia 15 às 19h no salão de festas.
            </AlertDescription>
          </Alert>
          <Alert variant="success">
            <CheckCircle2Icon />
            <AlertTitle>Boleto confirmado</AlertTitle>
            <AlertDescription>
              O pagamento do Apto 101 foi identificado.
            </AlertDescription>
          </Alert>
          <Alert variant="warning">
            <TriangleAlertIcon />
            <AlertTitle>Caixa d'água em manutenção</AlertTitle>
            <AlertDescription>
              Pode faltar água na quinta-feira de manhã.
            </AlertDescription>
            <AlertAction>
              <Button size="sm" variant="outline">
                Ver aviso
              </Button>
            </AlertAction>
          </Alert>
          <Alert variant="destructive">
            <XCircleIcon />
            <AlertTitle>Boleto vencido</AlertTitle>
            <AlertDescription>
              O Apto 203 está com pagamento em atraso há 45 dias.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Progress, Skeleton & Spinner</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span>Arrecadação do mês</span>
              <span className="text-muted-foreground">72%</span>
            </div>
            <Progress value={72} />
          </div>
          <div className="flex items-center gap-4">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-40" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Spinner />
            Carregando lançamentos financeiros…
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Toast (Sonner)</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => toast("Aviso publicado com sucesso")}
          >
            Toast padrão
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.success("Pagamento confirmado", {
                description: "Apto 101 · R$ 480,00",
              })
            }
          >
            Toast de sucesso
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.warning("Manutenção agendada", {
                description: "Caixa d'água, quinta-feira 08h",
              })
            }
          >
            Toast de aviso
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error("Falha ao enviar aviso", {
                description: "Tente novamente em instantes.",
              })
            }
          >
            Toast de erro
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Empty State</CardTitle>
        </CardHeader>
        <CardContent>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <InboxIcon />
              </EmptyMedia>
              <EmptyTitle>Nenhum aviso publicado</EmptyTitle>
              <EmptyDescription>
                Quando você publicar um comunicado, ele aparece aqui.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm">Publicar primeiro aviso</Button>
            </EmptyContent>
          </Empty>
        </CardContent>
      </Card>
    </div>
  )
}
