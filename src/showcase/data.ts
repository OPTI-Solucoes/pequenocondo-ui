export const units = [
  {
    id: "101",
    unit: "Apto 101",
    resident: "Marina Alves",
    status: "Em dia",
    lastPayment: "05/08/2026",
    balance: "R$ 0,00",
  },
  {
    id: "203",
    unit: "Apto 203",
    resident: "Carlos Eduardo",
    status: "Atrasado",
    lastPayment: "12/06/2026",
    balance: "R$ 340,00",
  },
  {
    id: "305",
    unit: "Apto 305",
    resident: "Fernanda Costa",
    status: "Em dia",
    lastPayment: "03/08/2026",
    balance: "R$ 0,00",
  },
  {
    id: "412",
    unit: "Apto 412",
    resident: "Roberto Lima",
    status: "Pendente",
    lastPayment: "20/07/2026",
    balance: "R$ 120,00",
  },
]

export const occupancyChart = [
  { month: "Mar", ocupacao: 88 },
  { month: "Abr", ocupacao: 91 },
  { month: "Mai", ocupacao: 94 },
  { month: "Jun", ocupacao: 92 },
  { month: "Jul", ocupacao: 96 },
  { month: "Ago", ocupacao: 98 },
]

export const expensesChart = [
  { category: "Limpeza", valor: 1240 },
  { category: "Manutenção", valor: 2380 },
  { category: "Segurança", valor: 1860 },
  { category: "Jardim", valor: 540 },
  { category: "Água/Luz", valor: 3120 },
]

export const notices = [
  {
    id: 1,
    title: "Manutenção da caixa d'água",
    body: "Vamos limpar a caixa d'água na quinta. Pode faltar água por algumas horas de manhã.",
    tag: "AVISO",
    date: "HOJE",
  },
  {
    id: 2,
    title: "Assembleia de setembro",
    body: "Assembleia geral marcada para o dia 15, às 19h no salão de festas.",
    tag: "NOVO AVISO",
    date: "2 DIAS",
  },
  {
    id: 3,
    title: "Portão da garagem",
    body: "O controle novo já está disponível na portaria para quem ainda não pegou o seu.",
    tag: "AVISO",
    date: "1 SEMANA",
  },
]

export const timezones = [
  {
    label: "Manhã",
    items: ["08:00", "09:00", "10:00", "11:00"],
  },
  {
    label: "Tarde",
    items: ["13:00", "14:00", "15:00", "16:00"],
  },
]

export const buildings = ["Bloco A", "Bloco B", "Bloco C", "Bloco D", "Bloco E"] as const
