import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Logo } from "@/components/brand/logo"

const colorSwatches = [
  { name: "background", label: "Background · cream-100" },
  { name: "foreground", label: "Foreground · green-900" },
  { name: "card", label: "Card · cream-50" },
  { name: "primary", label: "Primary · orange-700" },
  { name: "secondary", label: "Secondary · cream-200" },
  { name: "accent", label: "Accent · orange-100" },
  { name: "muted", label: "Muted · cream-200" },
  { name: "destructive", label: "Destructive · red-600" },
  { name: "success", label: "Success · green-600" },
  { name: "warning", label: "Warning · orange-700" },
  { name: "info", label: "Info · green-700" },
  { name: "brand", label: "Brand · orange-600" },
]

const brandScales = [
  {
    title: "Verde",
    tokens: ["green-950", "green-900", "green-800", "green-700", "green-600"],
  },
  {
    title: "Laranja",
    tokens: ["orange-700", "orange-600", "orange-500", "orange-400", "orange-100"],
  },
  { title: "Creme", tokens: ["cream-200", "cream-100", "cream-50"] },
  { title: "Perigo", tokens: ["red-600", "red-500", "red-300"] },
]

const radii = [
  { token: "radius-sm", value: "6px" },
  { token: "radius-md", value: "10px" },
  { token: "radius-lg", value: "16px" },
  { token: "radius-xl", value: "24px" },
  { token: "radius-pill", value: "999px" },
]

const shadows = ["shadow-card", "shadow-tile", "shadow-raised"]

const typeScale = [
  { tag: "display-xl", size: "var(--text-display-xl)" },
  { tag: "display-lg", size: "var(--text-display-lg)" },
  { tag: "display-md", size: "var(--text-display-md)" },
  { tag: "title", size: "var(--text-title)" },
]

const logoGrounds = [
  { tone: "on-dark", ground: "var(--green-900)", label: "green-900" },
  { tone: "on-light", ground: "var(--cream-100)", label: "cream-100" },
] as const

export function FoundationsSection() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">PequenoCondo UI Kit</CardTitle>
          <CardDescription>
            Pequeno no tamanho, grande na gestão. Os componentes shadcn/ui
            seguem o design system PequenoCondo: verde-floresta, laranja
            queimado e creme, sem azul, sem roxo e sem gradiente.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Logo</CardTitle>
          <CardDescription>
            Escolha o arquivo pelo fundo: nunca use a versão para fundo escuro
            sobre creme. Respeite a área de respiro de metade da largura da
            marca; não recolora, não aplique contorno, sombra ou gradiente.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {logoGrounds.map(({ tone, ground, label }) => (
            <div
              key={tone}
              className="flex flex-col gap-4 rounded-lg border p-6"
              style={{ background: ground }}
            >
              <Logo variant="horizontal" tone={tone} height={40} />
              <Logo variant="mark" tone={tone} height={48} />
              <span
                className="text-xs"
                style={{
                  color:
                    tone === "on-dark"
                      ? "var(--text-on-dark-muted)"
                      : "var(--text-on-light-muted)",
                }}
              >
                tone="{tone}" · fundo {label}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cores</CardTitle>
          <CardDescription>
            Tokens semânticos do shadcn mapeados para a paleta da marca.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {colorSwatches.map((swatch) => (
              <div key={swatch.name} className="flex flex-col gap-2">
                <div
                  className="h-16 rounded-md border"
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
          <CardTitle>Paleta da marca</CardTitle>
          <CardDescription>
            Variáveis CSS (var(--green-900)) e cores Tailwind (bg-green-900).
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {brandScales.map((scale) => (
            <div key={scale.title} className="flex flex-col gap-2">
              <span className="text-xs font-semibold tracking-wide uppercase">
                {scale.title}
              </span>
              <div className="flex flex-wrap gap-3">
                {scale.tokens.map((token) => (
                  <div key={token} className="flex flex-col gap-1">
                    <div
                      className="h-12 w-20 rounded-md border"
                      style={{ background: `var(--${token})` }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {token}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tipografia</CardTitle>
          <CardDescription>
            Syne (somente o wordmark, que já está no logo) · Bricolage
            Grotesque (títulos e rótulos) · Manrope (corpo)
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {typeScale.map((item) => (
            <div key={item.tag} className="flex items-baseline gap-3">
              <Badge variant="outline" className="font-mono normal-case">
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
          <p className="font-heading text-xs font-bold tracking-wide text-primary uppercase">
            Hoje
          </p>
          <p className="text-lg font-medium text-foreground">
            Frases curtas, uma ideia por vez.
          </p>
          <p className="text-muted-foreground">
            Tom simples e administrativo, sem jargão de software, sem emoji.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Forma e profundidade</CardTitle>
          <CardDescription>
            radius-md (10px) em botões, campos e tiles; radius-lg (16px) em
            cards; radius-pill só em badges. Cards sobem com shadow-card.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-4">
            {radii.map(({ token, value }) => (
              <div key={token} className="flex flex-col items-center gap-2">
                <div
                  className="size-16 border-2 border-primary bg-primary/10"
                  style={{ borderRadius: `var(--${token})` }}
                />
                <span className="text-xs text-muted-foreground">
                  {token} · {value}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-6">
            {shadows.map((token) => (
              <div key={token} className="flex flex-col items-center gap-2">
                <div
                  className="size-16 rounded-md bg-card"
                  style={{ boxShadow: `var(--${token})` }}
                />
                <span className="text-xs text-muted-foreground">{token}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
