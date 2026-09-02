import { useState } from "react"
import { format } from "date-fns"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { CalendarIcon, MailIcon, SearchIcon } from "lucide-react"

import { buildings } from "@/showcase/data"

const questionnaireItems = [
  {
    choices: [
      { value: "atrasos" },
      { value: "manutencao" },
      { value: "avisos" },
    ],
    name: "prioridade",
    required: true,
  },
  {
    choices: [{ value: "app" }, { value: "whatsapp" }, { value: "mural" }],
    name: "canal",
    required: true,
  },
] as const

export function FormsSection() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Cadastro de morador</CardTitle>
          <CardDescription>
            Field, FieldGroup, FieldSet, Input, Textarea, Checkbox,
            RadioGroup, Switch e Slider compostos em um formulário real.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="mx-auto flex max-w-lg flex-col gap-6"
            onSubmit={(event) => {
              event.preventDefault()
              toast("Cadastro salvo", {
                description: "O morador foi adicionado à unidade.",
              })
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="resident-name">Nome completo</FieldLabel>
                <Input id="resident-name" placeholder="Marina Alves" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="resident-email">E-mail</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MailIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="resident-email"
                    type="email"
                    placeholder="morador@email.com"
                  />
                </InputGroup>
              </Field>
              <Field data-invalid>
                <FieldLabel htmlFor="resident-unit">Unidade</FieldLabel>
                <Input id="resident-unit" aria-invalid defaultValue="" />
                <FieldDescription>Informe o número da unidade.</FieldDescription>
                <FieldError errors={[{ message: "Campo obrigatório." }]} />
              </Field>
              <Field>
                <FieldLabel htmlFor="resident-notes">Observações</FieldLabel>
                <Textarea
                  id="resident-notes"
                  placeholder="Alguma informação extra sobre o morador…"
                />
              </Field>

              <FieldSeparator>Preferências</FieldSeparator>

              <FieldSet>
                <FieldLegend variant="label">Notificações</FieldLegend>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <Switch id="notify-atrasos" defaultChecked />
                    <FieldLabel htmlFor="notify-atrasos" className="font-normal">
                      Avisar sobre atrasos
                    </FieldLabel>
                  </Field>
                  <Field orientation="horizontal">
                    <Switch id="notify-avisos" />
                    <FieldLabel htmlFor="notify-avisos" className="font-normal">
                      Avisar sobre novos comunicados
                    </FieldLabel>
                  </Field>
                </FieldGroup>
              </FieldSet>

              <FieldSet>
                <FieldLegend>Forma de contato preferida</FieldLegend>
                <RadioGroup defaultValue="whatsapp">
                  <Field orientation="horizontal">
                    <RadioGroupItem value="app" id="contact-app" />
                    <FieldLabel htmlFor="contact-app" className="font-normal">
                      Aplicativo
                    </FieldLabel>
                  </Field>
                  <Field orientation="horizontal">
                    <RadioGroupItem value="whatsapp" id="contact-whatsapp" />
                    <FieldLabel htmlFor="contact-whatsapp" className="font-normal">
                      WhatsApp
                    </FieldLabel>
                  </Field>
                  <Field orientation="horizontal">
                    <RadioGroupItem value="email" id="contact-email" />
                    <FieldLabel htmlFor="contact-email" className="font-normal">
                      E-mail
                    </FieldLabel>
                  </Field>
                </RadioGroup>
              </FieldSet>

              <Field orientation="horizontal">
                <Checkbox id="terms" defaultChecked />
                <FieldLabel htmlFor="terms" className="font-normal">
                  Autorizo o uso dos dados para comunicados do condomínio.
                </FieldLabel>
              </Field>

              <Field>
                <FieldLabel htmlFor="quiet-hours">
                  Horário de silêncio (a partir de)
                </FieldLabel>
                <Slider
                  id="quiet-hours"
                  defaultValue={[22]}
                  max={24}
                  step={1}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="otp">Código de acesso à portaria</FieldLabel>
                <InputOTP maxLength={4} id="otp">
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                  </InputOTPGroup>
                </InputOTP>
              </Field>
            </FieldGroup>

            <Button type="submit">Salvar morador</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seleção</CardTitle>
          <CardDescription>
            NativeSelect, Select, Combobox e busca.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-6">
          <Field className="w-56">
            <FieldLabel htmlFor="native-block">Bloco (nativo)</FieldLabel>
            <NativeSelect id="native-block" defaultValue="Bloco A">
              {buildings.map((b) => (
                <NativeSelectOption key={b} value={b}>
                  {b}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>

          <Field className="w-56">
            <FieldLabel htmlFor="select-block">Bloco</FieldLabel>
            <Select defaultValue="Bloco B">
              <SelectTrigger id="select-block" className="w-full">
                <SelectValue placeholder="Selecione um bloco" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Blocos</SelectLabel>
                  {buildings.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>

          <Field className="w-56">
            <FieldLabel htmlFor="combobox-block">Bloco (busca)</FieldLabel>
            <Combobox items={buildings}>
              <ComboboxInput id="combobox-block" placeholder="Buscar bloco" />
              <ComboboxContent>
                <ComboboxEmpty>Nenhum bloco encontrado.</ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>

          <Field className="w-56">
            <FieldLabel htmlFor="search-resident">Buscar morador</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput id="search-resident" placeholder="Nome ou unidade" />
            </InputGroup>
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Calendar & Date Picker</CardTitle>
          <CardDescription>
            Calendário embutido e seletor de data em Popover.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-start gap-6">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="mx-auto w-fit rounded-xl border"
          />
          <Field className="w-64">
            <FieldLabel htmlFor="date-picker">Data da assembleia</FieldLabel>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  id="date-picker"
                  className="justify-start px-2.5 font-normal"
                >
                  <CalendarIcon data-icon="inline-start" />
                  {date ? format(date, "PPP") : <span>Escolha uma data</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={date} onSelect={setDate} />
              </PopoverContent>
            </Popover>
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Questionnaire</CardTitle>
          <CardDescription>
            Fluxo de perguntas passo a passo para coletar preferências.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Questionnaire
            className="mx-auto max-w-lg"
            defaultItem="prioridade"
            items={questionnaireItems}
            onSubmit={(event) => {
              event.preventDefault()
              toast("Respostas registradas")
            }}
          >
            <QuestionnaireProgress />
            <QuestionnaireItem name="prioridade" required>
              <QuestionnaireTitle>
                O que merece mais atenção esse mês?
              </QuestionnaireTitle>
              <QuestionnaireDescription>
                Escolha a prioridade do síndico.
              </QuestionnaireDescription>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="atrasos">
                  <span className="font-medium">Atrasos de pagamento</span>
                  <QuestionnaireChoiceDescription>
                    Cobrar unidades com boleto em aberto.
                  </QuestionnaireChoiceDescription>
                </QuestionnaireChoice>
                <QuestionnaireChoice value="manutencao">
                  <span className="font-medium">Manutenção</span>
                  <QuestionnaireChoiceDescription>
                    Reparos pendentes nas áreas comuns.
                  </QuestionnaireChoiceDescription>
                </QuestionnaireChoice>
                <QuestionnaireChoice value="avisos">
                  <span className="font-medium">Avisos</span>
                  <QuestionnaireChoiceDescription>
                    Comunicar novidades aos moradores.
                  </QuestionnaireChoiceDescription>
                </QuestionnaireChoice>
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>
            <QuestionnaireItem name="canal" required>
              <QuestionnaireTitle>Canal preferido para avisos?</QuestionnaireTitle>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="app">Aplicativo</QuestionnaireChoice>
                <QuestionnaireChoice value="whatsapp">WhatsApp</QuestionnaireChoice>
                <QuestionnaireChoice value="mural">Mural físico</QuestionnaireChoice>
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>
            <QuestionnaireActions>
              <QuestionnairePrevious />
              <QuestionnaireNext>Próxima</QuestionnaireNext>
              <QuestionnaireSubmit>Concluir</QuestionnaireSubmit>
            </QuestionnaireActions>
          </Questionnaire>
        </CardContent>
      </Card>
    </div>
  )
}
