import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const colorSwatches = [
  { name: "background", label: "Background" },
  { name: "foreground", label: "Foreground" },
  { name: "card", label: "Card" },
  { name: "primary", label: "Primary · Terracota" },
  { name: "secondary", label: "Secondary · Areia" },
  { name: "accent", label: "Accent · Verde-mata" },
  { name: "muted", label: "Muted" },
  { name: "destructive", label: "Destructive" },
  { name: "success", label: "Success" },
  { name: "warning", label: "Warning" },
  { name: "info", label: "Info · OPTI blue" },
  { name: "brand", label: "Brand" },
]

const typeScale = [
  { tag: "h1", label: "Heading 1", size: "3rem" },
  { tag: "h2", label: "Heading 2", size: "2.25rem" },
  { tag: "h3", label: "Heading 3", size: "1.75rem" },
  { tag: "h4", label: "Heading 4", size: "1.375rem" },
]

export function FoundationsSection() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-display text-3xl">
            PequenoCondo × shadcn/ui
          </CardTitle>
          <CardDescription>
            Quem cuida do prédio sozinho merece um sistema que parece feito
            por gente. Este ui-kit reúne todos os componentes do shadcn/ui
            traduzidos para a marca PequenoCondo — terracota, verde-mata,
            areia e grafite.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cores</CardTitle>
          <CardDescription>
            Tokens semânticos do shadcn mapeados para a paleta PequenoCondo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {colorSwatches.map((swatch) => (
              <div key={swatch.name} className="flex flex-col gap-2">
                <div
                  className="h-16 rounded-lg border"
                  style={{ background: `var(--${swatch.name})` }}
                />
                <span className="text-xs text-muted-foreground">
                  {swatch.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tipografia</CardTitle>
          <CardDescription>
            Syne (wordmark) · Bricolage Grotesque (títulos) · Manrope (corpo)
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="font-display text-4xl">PequenoCondo</p>
          <Separator />
          {typeScale.map((item) => (
            <div key={item.tag} className="flex items-baseline gap-3">
              <Badge variant="outline" className="font-mono">
                {item.tag}
              </Badge>
              <span
                className="font-heading font-bold"
                style={{ fontSize: item.size }}
              >
                Cuidar do prédio, com leveza
              </span>
            </div>
          ))}
          <Separator />
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            HOJE
          </p>
          <p className="text-lg font-medium text-foreground">
            Frases curtas, uma ideia por vez.
          </p>
          <p className="text-muted-foreground">
            Tom caloroso e direto, nunca corporativo — sem jargão de
            software, sem emoji.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Forma</CardTitle>
          <CardDescription>
            Cantos bem arredondados (raio 10–28px), pills em botões e badges.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {["radius-sm", "radius-md", "radius-lg", "radius-xl", "radius-2xl"].map(
              (token) => (
                <div key={token} className="flex flex-col items-center gap-2">
                  <div
                    className="size-16 border-2 border-primary bg-primary/10"
                    style={{ borderRadius: `var(--${token})` }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {token}
                  </span>
                </div>
              )
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
