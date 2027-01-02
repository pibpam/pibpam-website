/**
 * "Fale com o Pastor": textos e links compartilhados pelo site e pelo app.
 * A voz é a do Pastor Charlin Rosa (primeira pessoa).
 */
export const PASTOR_PATH = "/fale-com-o-pastor";

export const PASTOR = {
  name: "Pastor Charlin Rosa",
  title: "Fale com o Pastor",
  description: "Atendimento, discipulado, visita e pedido de oração com o Pastor Charlin Rosa, da PIB Pará de Minas.",
  question: "Como podemos ajudar?",
};

export type PastorOptionSlug = "atendimento" | "discipulado" | "visita" | "oracao";

export interface PastorOption {
  slug: PastorOptionSlug;
  title: string;
  summary: string;
  heading: string;
  paragraphs: string[];
  verse: { text: string; reference: string };
  /** Informações rápidas, lidas antes de decidir. */
  facts?: string[];
  /** Formas de atendimento, mostradas em destaque. */
  modes?: { type: "gabinete" | "meet" | "ligacao"; title: string; text: string }[];
  topics?: { title: string; text: string }[];
  steps?: string[];
  /** Aviso de urgência, mostrado antes dos tópicos. */
  urgent?: { title: string; phone: { label: string; href: string }; cvv: { label: string; href: string } };
  /** Aviso em destaque logo acima do botão. */
  notice?: { title: string; text: string };
  /** Ajuda curta logo abaixo do botão. */
  help?: { title: string; text: string };
  cta: { label: string; url: string };
  note?: string;
  /** A agenda do Google pode abrir em inglês: tradução dos campos. */
  englishHelp?: [string, string][];
}

const form = (id: string) => `https://docs.google.com/forms/d/e/${id}/viewform?hl=pt-BR`;

export const PASTOR_OPTIONS: PastorOption[] = [
  {
    slug: "atendimento",
    title: "Atendimento",
    summary: "Marcar uma conversa com o pastor",
    heading: "Vamos conversar?",
    paragraphs: [
      "Você não precisa carregar tudo sozinho. Se algo está pesando no coração, na família, no casamento ou na fé, quero ouvir você com calma e buscar, junto com você, a direção da Palavra de Deus.",
    ],
    verse: { text: "Levai as cargas uns dos outros e, assim, cumprireis a lei de Cristo.", reference: "Gálatas 6.2" },
    facts: ["1 hora de conversa", "Marque com 48 h de antecedência"],
    topics: [
      {
        title: "Conte o motivo",
        text: "Ao marcar, escreva um pequeno texto sobre o que se trata o atendimento. O que você escrever será tratado com sigilo pelo pastor.",
      },
    ],
    urgent: {
      title: "É urgente?",
      phone: { label: "(35) 99277-2112", href: "tel:+5535992772112" },
      cvv: { label: "188", href: "tel:188" },
    },
    notice: {
      title: "Mulheres, em atendimento individual:",
      text: "o presencial é somente na quarta e na sexta, às 8h30. Nos demais horários, será por Google Meet ou ligação.",
    },
    help: {
      title: "Tem dificuldade?",
      text: "Peça a um familiar ou a alguém da igreja para marcar com você.",
    },
    modes: [
      { type: "gabinete", title: "No gabinete", text: "Av. Presidente Vargas, 1840" },
      { type: "meet", title: "Google Meet", text: "Por vídeo, de onde estiver" },
      { type: "ligacao", title: "Ligação", text: "Uma conversa por telefone" },
    ],
    steps: [
      "Toque em “Ver horários livres”.",
      "Escolha o dia e o horário, com pelo menos 48 horas de antecedência.",
      "Preencha seus dados, com telefone e e-mail, e toque em Reservar.",
    ],
    cta: {
      label: "Ver horários livres",
      url: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3SB2201tYAat_e-E6N5P7xQKpWq_9BVtb-R8BIuBvg6OWB6cGpPcM3fPn391WZL56kgNi3WMY2?gv=true&hl=pt-BR",
    },
    englishHelp: [
      ["First name", "Nome"],
      ["Last name", "Sobrenome"],
      ["Email address", "E-mail"],
      ["Phone number", "Telefone"],
      ["Book", "Reservar"],
      ["8:30am", "08:30"],
      ["10:00am", "10:00"],
      ["2:30pm", "14:30"],
      ["7:00pm", "19:00"],
    ],
  },
  {
    slug: "discipulado",
    title: "Discipulado",
    summary: "Crescer no estudo da Palavra",
    heading: "Que bom que você quer crescer na fé!",
    paragraphs: [
      "Discipulado é caminhar junto. É ter alguém ao seu lado, com a Bíblia aberta, ajudando você a conhecer mais a Jesus e a segui-lo no dia a dia.",
      "Todo cristão precisa disso, seja novo na fé ou com muitos anos de igreja. Ninguém foi chamado para andar sozinho.",
      "É assim também que uma igreja multiplicadora cresce: quem foi cuidado aprende a cuidar, e um discípulo ajuda a formar outro.",
    ],
    verse: {
      text: "E o que de minha parte ouviste através de muitas testemunhas, isso mesmo transmite a homens fiéis e também idôneos para instruir a outros.",
      reference: "2 Timóteo 2.2",
    },
    cta: { label: "Quero participar", url: form("1FAIpQLSeqnM7MTPpdiDS_rQFVa9U8S0NmeSxh6th1VJpZIr4FeXtO3w") },
    note: "Preencha seus dados e eu entro em contato para combinarmos o começo.",
  },
  {
    slug: "visita",
    title: "Visita",
    summary: "Pedir uma visita pastoral",
    heading: "Será uma alegria visitar você!",
    paragraphs: [
      "A visita pastoral é uma das formas mais antigas de cuidado da igreja. O apóstolo Paulo ensinava publicamente, mas também de casa em casa (Atos 20.20), porque pastorear é estar perto, conhecer cada família e caminhar com ela.",
      "No lar, temos tempo para o que nem sempre cabe depois do culto: ouvir com calma, abrir a Palavra e orar juntos. É também um jeito de lembrar que você não está só. Você faz parte de uma família que se importa com você.",
      "A visita pode ser para um aconselhamento, em um momento de enfermidade, de luto ou de decisão difícil. Mas também pode ser por gratidão a Deus: um filho que nasceu, uma casa nova, uma oração respondida.",
      "Seja qual for o motivo, me alegrarei no Senhor em estar com você e com a sua família, para ouvir o que Deus tem feito e compartilhar aquilo que Ele pode fazer.",
    ],
    verse: { text: "Alegrai-vos com os que se alegram e chorai com os que choram.", reference: "Romanos 12.15" },
    cta: { label: "Pedir uma visita", url: form("1FAIpQLSeeTLkquLDmEMZWLZ3dXuqc9PZe1M5O_UP0NLMy8IsSXIOB0g") },
    note: "Conte quais dias são melhores e eu entro em contato para combinar.",
  },
  {
    slug: "oracao",
    title: "Pedido de oração",
    summary: "Contar por que podemos orar",
    heading: "Como podemos orar por você?",
    paragraphs: [
      "Pode falar do seu jeito. Não precisa escrever bonito nem encontrar as palavras certas.",
      "Uma preocupação, uma dor, uma decisão difícil ou um motivo de gratidão: Deus ouve, e nós queremos orar com você.",
      "Se preferir, não coloque seu nome. Você também escolhe se o pedido fica só comigo ou se a igreja pode orar junto.",
    ],
    verse: { text: "Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.", reference: "1 Pedro 5.7" },
    facts: ["Pode ser sem nome", "Você decide quem ora"],
    cta: { label: "Enviar meu pedido", url: form("1FAIpQLSdH-fratG2Ol2LcD5bElevcqcvgjL4q2akcdvqNF_uy7E8RsQ") },
    note: "Se quiser que eu fale com você, deixe seu telefone.",
  },
];

