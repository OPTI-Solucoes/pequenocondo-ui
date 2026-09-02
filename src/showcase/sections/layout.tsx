import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import { ChevronsUpDownIcon } from "lucide-react"

import { notices } from "@/showcase/data"

export function LayoutSection() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Separator</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm">Painel do síndico</p>
          <Separator />
          <p className="text-sm text-muted-foreground">Financeiro</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resizable</CardTitle>
          <CardDescription>Painéis redimensionáveis lado a lado.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResizablePanelGroup
            orientation="horizontal"
            className="h-40 rounded-lg border"
          >
            <ResizablePanel defaultSize={35}>
              <div className="flex h-full items-center justify-center bg-muted/40 text-sm text-muted-foreground">
                Lista de unidades
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={65}>
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Detalhes da unidade selecionada
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Scroll Area</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-40 w-full rounded-lg border p-4">
            <div className="flex flex-col gap-3">
              {notices.map((notice) => (
                <div key={notice.id} className="text-sm">
                  <p className="font-medium">{notice.title}</p>
                  <p className="text-muted-foreground">{notice.body}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Accordion & Collapsible</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Como funciona o rateio?</AccordionTrigger>
              <AccordionContent>
                O valor total das despesas é dividido igualmente entre as
                unidades, salvo acordo diferente em assembleia.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Como registro uma manutenção?</AccordionTrigger>
              <AccordionContent>
                Abra uma solicitação na aba Manutenção e acompanhe o status
                pelo aplicativo.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Collapsible className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Histórico de avisos (3)</p>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="icon-sm">
                  <ChevronsUpDownIcon />
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="flex flex-col gap-2 text-sm text-muted-foreground">
              {notices.map((notice) => (
                <p key={notice.id}>{notice.title}</p>
              ))}
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Aspect Ratio & Carousel</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">
            <div className="flex size-full items-center justify-center bg-linear-to-br from-primary/20 to-accent/40 text-sm text-muted-foreground">
              Foto da fachada · 16:9
            </div>
          </AspectRatio>

          <Carousel className="w-full max-w-md">
            <CarouselContent>
              {notices.map((notice) => (
                <CarouselItem key={notice.id}>
                  <div className="flex h-32 flex-col justify-center gap-1 rounded-lg border p-4">
                    <p className="text-xs font-bold tracking-widest text-primary uppercase">
                      {notice.tag}
                    </p>
                    <p className="text-sm font-medium">{notice.title}</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </CardContent>
      </Card>
    </div>
  )
}
