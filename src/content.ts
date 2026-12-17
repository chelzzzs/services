import backofficeImg from "./assets/projetos/backoffice.webp";
import oncologiaImg from "./assets/projetos/app-oncologista.webp";
import painelImg from "./assets/projetos/painel-paciente.webp";

/**
 * Todo o texto da página, nos três idiomas. Regras: sem travessão, sem emoji, sem métrica inventada,
 * mesmos fatos em todos os idiomas. Fatos sobre o Michel vêm de dev-playbook/carreira/perfil.md e
 * freelance/contexto.md.
 *
 * Cada idioma é uma página HTML própria (index.html, pt-pt/index.html, en/index.html) com o `lang`
 * certo no <html>; o idioma é lido dali, então o link compartilhado já abre no idioma certo.
 */

export type Locale = "pt-BR" | "pt-PT" | "en";

/** `short` é o rótulo no celular, onde nome, idioma e botão dividem 375px. */
export const locales: { id: Locale; label: string; short: string; path: string; name: string }[] = [
  { id: "pt-BR", label: "PT-BR", short: "BR", path: "", name: "Português (Brasil)" },
  { id: "pt-PT", label: "PT-PT", short: "PT", path: "pt-pt/", name: "Português (Portugal)" },
  { id: "en", label: "EN", short: "EN", path: "en/", name: "English" },
];

const detect = (): Locale => {
  const lang = typeof document === "undefined" ? "" : document.documentElement.lang.toLowerCase();
  if (lang === "pt-pt") return "pt-PT";
  if (lang.startsWith("en")) return "en";
  return "pt-BR";
};

export const locale: Locale = detect();

export type Project = {
  id: string;
  name: string;
  kind: string;
  description: string;
  tags: string[];
  /** Print real. Sem print, `art` diz qual ilustração a seção desenha. */
  image?: string;
  imageAlt?: string;
  art?: "ponto";
};

type Step = { title: string; text: string };

type Dict = {
  whatsappLabel: string;
  whatsappText: string;
  ui: {
    skip: string;
    navLabel: string;
    role: string;
    nav: { servicos: string; projetos: string; impacto: string; processo: string; agencias: string };
    navCta: string;
    langLabel: string;
  };
  hero: {
    titleStart: string;
    titleEm: string;
    lead: string;
    ctaWhatsapp: string;
    ctaServices: string;
    diagramLabel: string;
    hub: string;
    nodes: string[];
  };
  servicesSection: { eyebrow: string; title: string; items: string[] };
  projectsSection: { eyebrow: string; title: string; tagsLabel: string; items: Project[] };
  impactSection: {
    eyebrow: string;
    title: string;
    items: Step[];
    caption: string;
    manualLeft: (n: number) => string;
    tagAuto: string;
    tagManual: string;
    steps: string[];
  };
  ponto: {
    label: string;
    greeting: (hour: number) => string;
    name: string;
    button: string;
    marks: { label: string; time: string; done: boolean }[];
    teamTitle: string;
    team: { initials: string; name: string; status: string; tone: "on" | "pause" | "off" }[];
    weekTitle: string;
    weekDays: string[];
    note: string;
  };
  process: { eyebrow: string; title: string; steps: Step[] };
  partners: { eyebrow: string; title: string; lead: string; formats: Step[] };
  about: { eyebrow: string; title: string; paragraphs: string[]; portfolio: string };
  contactSection: { title: string; lead: string; place: string };
};

const projectImages = {
  backoffice: { image: backofficeImg },
  oncologia: { image: oncologiaImg },
  painel: { image: painelImg },
};

const ptBR: Dict = {
  whatsappLabel: "(41) 99771-5411",
  whatsappText: "Olá, Michel. Vi sua página de serviços e quero conversar sobre um projeto.",
  ui: {
    skip: "Pular para o conteúdo",
    navLabel: "Principal",
    role: "Desenvolvedor de Software Full Stack",
    nav: { servicos: "Serviços", projetos: "Projetos", impacto: "Impacto", processo: "Como trabalho", agencias: "Agências" },
    navCta: "Conversar",
    langLabel: "Idioma",
  },
  hero: {
    titleStart: "Sistemas que fazem o trabalho repetitivo ",
    titleEm: "pela sua equipe.",
    lead: "Desenvolvo aplicativos, automações e integrações para empresas que ainda dependem de planilha, copia e cola e retrabalho. Sua equipe ganha tempo, os erros diminuem e os dados passam a ser confiáveis.",
    ctaWhatsapp: "Conversar no WhatsApp",
    ctaServices: "Ver serviços",
    diagramLabel: "Diagrama: ERP, CRM, aplicativo, banco de dados, planilhas e e-mail conectados a um ponto central",
    hub: "Seu negócio",
    nodes: ["ERP", "CRM", "Aplicativo", "Banco de dados", "Planilhas", "E-mail"],
  },
  servicesSection: {
    eyebrow: "O que eu faço",
    title: "Software para a sua operação rodar com menos esforço.",
    items: ["Desenvolvimento de aplicativos", "Automações e integrações entre sistemas", "ERP e CRM", "Modelagem de dados"],
  },
  projectsSection: {
    eyebrow: "Projetos reais",
    title: "Sistemas em uso no dia a dia de empresas",
    tagsLabel: "Tecnologias",
    items: [
      {
        id: "backoffice",
        name: "Plataforma BackOffice",
        kind: "Plataforma web · integração com ERP",
        description:
          "Sistema interno que reúne financeiro, compras, central de guias, telefonia, arquivo e enfermagem em um só lugar, integrado ao ERP Tasy.",
        tags: ["React", "TypeScript", "Go", "gRPC", "ERP Tasy"],
        ...projectImages.backoffice,
        imageAlt:
          "Menu circular da plataforma com os módulos Financeiro, Central de Guias, Compras, Telefonia, Arquivo, Enfermagem e Notificações",
      },
      {
        id: "app-oncologista",
        name: "Aplicativo para médicos",
        kind: "App nativo · iOS e Android",
        description:
          "App para os médicos oncologistas acompanharem a agenda do dia, o faturamento do mês, os pacientes e o NPS, com os dados vindos direto do ERP das clínicas.",
        tags: ["Swift", "Kotlin", "Go", "gRPC"],
        ...projectImages.oncologia,
        imageAlt: "Três telas do aplicativo: agenda do dia, NPS com 87 pontos e painel de faturamento e pacientes",
      },
      {
        id: "app-ponto",
        name: "App de gestão de ponto",
        kind: "App mobile · controle de jornada",
        description:
          "Aplicativo para os funcionários registrarem o ponto pelo celular, com as marcações do dia organizadas para a gestão acompanhar a jornada da equipe.",
        tags: ["Go", "gRPC", "Nitro UI"],
        art: "ponto",
      },
      {
        id: "painel-paciente",
        name: "Painel do Paciente",
        kind: "Tela de TV · fila de atendimento",
        description:
          "Painel nas TVs de todas as unidades de uma rede de clínicas oncológicas, com a fila de pacientes de cada setor vinda do ERP Tasy. Avisa com som quando alguém chega e se reconecta sozinho se a rede cair.",
        tags: ["React", "TypeScript", "Go", "gRPC", "ERP Tasy"],
        // print real com nome e código do paciente borrados (LGPD)
        ...projectImages.painel,
        imageAlt:
          "Painel de enfermagem numa TV: tempo de espera, paciente com o nome borrado, classificação e horários de agenda e atendimento",
      },
    ],
  },
  impactSection: {
    eyebrow: "Impacto",
    title: "O que muda para quem contrata",
    items: [
      {
        title: "Menos trabalho manual",
        text: "Tarefas que tomam horas da equipe toda semana passam a rodar sozinhas. As pessoas voltam a cuidar do que realmente precisa de gente.",
      },
      {
        title: "Clientes mais satisfeitos",
        text: "Resposta mais rápida, status sempre atualizado e menos erro em pedido e cobrança. O cliente sente a diferença sem precisar ligar para perguntar.",
      },
      {
        title: "Custo menor no longo prazo",
        text: "Construir uma vez custa menos do que pagar pelo mesmo trabalho repetido todo mês, somado ao custo de corrigir os erros que ele gera.",
      },
    ],
    caption: "Exemplo: o caminho de um pedido",
    manualLeft: (n) => (n === 0 ? "Nenhuma etapa feita à mão" : n === 1 ? "1 etapa feita à mão" : `${n} etapas feitas à mão`),
    tagAuto: "automático",
    tagManual: "manual",
    // Exemplo ilustrativo do caminho de um pedido. Não é caso de cliente.
    steps: [
      "Copiar o pedido do e-mail",
      "Digitar no sistema",
      "Atualizar a planilha",
      "Conferir os valores",
      "Avisar o cliente",
      "Montar o relatório do mês",
    ],
  },
  ponto: {
    label:
      "Ilustração do app de ponto: tela de registro com relógio e marcações do dia, e tela da gestão com a equipe e as horas da semana",
    greeting: (h) => (h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"),
    name: "Ana",
    button: "Registrar saída",
    marks: [
      { label: "Entrada", time: "08:02", done: true },
      { label: "Intervalo", time: "12:00", done: true },
      { label: "Retorno", time: "13:01", done: true },
      { label: "Saída", time: "--:--", done: false },
    ],
    teamTitle: "Equipe hoje",
    team: [
      { initials: "AL", name: "Ana Lima", status: "Em jornada", tone: "on" },
      { initials: "BR", name: "Bruno Reis", status: "Intervalo", tone: "pause" },
      { initials: "CS", name: "Carla Souza", status: "Em jornada", tone: "on" },
      { initials: "DM", name: "Diego Melo", status: "Ainda não registrou", tone: "off" },
    ],
    weekTitle: "Horas na semana",
    weekDays: ["S", "T", "Q", "Q", "S"],
    note: "Ilustração",
  },
  process: {
    eyebrow: "Como eu trabalho",
    title: "Do primeiro contato ao sistema em uso",
    steps: [
      { title: "Diagnóstico", text: "Conversamos sobre o processo atual: onde trava, o que toma mais tempo e o que vale resolver primeiro." },
      { title: "Proposta", text: "Escopo, prazo e preço definidos por escrito antes de começar. Sem surpresa no meio do caminho." },
      { title: "Pronto para uso", text: "Entrego o sistema funcionando, testado e no ar, pronto para a sua equipe usar desde o primeiro dia." },
      { title: "Acompanhamento", text: "Depois da entrega continuo disponível para ajustes, manutenção e novas funcionalidades." },
    ],
  },
  partners: {
    eyebrow: "Para agências e software houses",
    title: "Sua agência atende o cliente. Eu cuido da parte técnica.",
    lead: "Sistemas, painéis, APIs, integrações com CRM e ERP e automações para os projetos dos seus clientes. Atuo como extensão da sua equipe, inclusive em white-label, sem precisar aumentar o time fixo.",
    formats: [
      { title: "Por projeto", text: "Escopo fechado, prazo e valor definidos antes." },
      { title: "Por hora", text: "Para demandas pontuais ou ainda sem escopo claro." },
      { title: "Pacote mensal", text: "Horas reservadas todo mês para a sua equipe." },
    ],
  },
  about: {
    eyebrow: "Quem desenvolve",
    title: "Michel Zulszeski, desenvolvedor de software em Curitiba.",
    paragraphs: [
      "Trabalho com backend em Go, microsserviços, APIs e integração com ERP e bancos Oracle em ambiente corporativo, além de interfaces em React e TypeScript.",
      "Começo sempre pelo problema do negócio: entender quem usa, o que trava e o que vale a pena automatizar primeiro. A tecnologia vem depois.",
    ],
    portfolio: "Portfólio técnico",
  },
  contactSection: {
    title: "Vamos conversar?",
    lead: "Me conte o que hoje toma tempo demais na sua operação. Respondo com uma ideia de caminho e o que seria preciso para resolver.",
    place: "Curitiba, PR",
  },
};

const ptPT: Dict = {
  whatsappLabel: "+55 41 99771-5411",
  whatsappText: "Olá, Michel. Vi a sua página de serviços e gostaria de falar sobre um projeto.",
  ui: {
    skip: "Saltar para o conteúdo",
    navLabel: "Principal",
    role: "Programador de Software Full Stack",
    nav: { servicos: "Serviços", projetos: "Projetos", impacto: "Impacto", processo: "Como trabalho", agencias: "Agências" },
    navCta: "Falar comigo",
    langLabel: "Idioma",
  },
  hero: {
    titleStart: "Sistemas que fazem o trabalho repetitivo ",
    titleEm: "pela sua equipa.",
    lead: "Desenvolvo aplicações, automações e integrações para empresas que ainda dependem de folhas de cálculo, copiar e colar e trabalho repetido. A sua equipa ganha tempo, os erros diminuem e os dados passam a ser fiáveis.",
    ctaWhatsapp: "Falar no WhatsApp",
    ctaServices: "Ver serviços",
    diagramLabel:
      "Diagrama: ERP, CRM, aplicação, base de dados, folhas de cálculo e e-mail ligados a um ponto central",
    hub: "O seu negócio",
    nodes: ["ERP", "CRM", "Aplicação", "Base de dados", "Folhas de cálculo", "E-mail"],
  },
  servicesSection: {
    eyebrow: "O que faço",
    title: "Software para a sua operação funcionar com menos esforço.",
    items: ["Desenvolvimento de aplicações", "Automações e integrações entre sistemas", "ERP e CRM", "Modelação de dados"],
  },
  projectsSection: {
    eyebrow: "Projetos reais",
    title: "Sistemas em uso no dia a dia de empresas",
    tagsLabel: "Tecnologias",
    items: [
      {
        id: "backoffice",
        name: "Plataforma BackOffice",
        kind: "Plataforma web · integração com ERP",
        description:
          "Sistema interno que reúne financeiro, compras, central de guias, telefonia, arquivo e enfermagem num só lugar, integrado com o ERP Tasy.",
        tags: ["React", "TypeScript", "Go", "gRPC", "ERP Tasy"],
        ...projectImages.backoffice,
        imageAlt:
          "Menu circular da plataforma com os módulos Financeiro, Central de Guias, Compras, Telefonia, Arquivo, Enfermagem e Notificações",
      },
      {
        id: "app-oncologista",
        name: "Aplicação para médicos",
        kind: "App nativa · iOS e Android",
        description:
          "Aplicação para os médicos oncologistas acompanharem a agenda do dia, a faturação do mês, os pacientes e o NPS, com os dados a vir diretamente do ERP das clínicas.",
        tags: ["Swift", "Kotlin", "Go", "gRPC"],
        ...projectImages.oncologia,
        imageAlt: "Três ecrãs da aplicação: agenda do dia, NPS com 87 pontos e painel de faturação e pacientes",
      },
      {
        id: "app-ponto",
        name: "App de registo de ponto",
        kind: "App móvel · controlo de horário",
        description:
          "Aplicação para os colaboradores registarem o ponto no telemóvel, com as marcações do dia organizadas para a gestão acompanhar o horário da equipa.",
        tags: ["Go", "gRPC", "Nitro UI"],
        art: "ponto",
      },
      {
        id: "painel-paciente",
        name: "Painel do Paciente",
        kind: "Ecrã de TV · fila de atendimento",
        description:
          "Painel nas TVs de todas as unidades de uma rede de clínicas oncológicas, com a fila de pacientes de cada setor vinda do ERP Tasy. Avisa com som quando alguém chega e volta a ligar-se sozinho se a rede falhar.",
        tags: ["React", "TypeScript", "Go", "gRPC", "ERP Tasy"],
        ...projectImages.painel,
        imageAlt:
          "Painel de enfermagem numa TV: tempo de espera, paciente com o nome desfocado, classificação e horários de agenda e atendimento",
      },
    ],
  },
  impactSection: {
    eyebrow: "Impacto",
    title: "O que muda para quem contrata",
    items: [
      {
        title: "Menos trabalho manual",
        text: "Tarefas que ocupam horas da equipa todas as semanas passam a correr sozinhas. As pessoas voltam a tratar do que realmente precisa de pessoas.",
      },
      {
        title: "Clientes mais satisfeitos",
        text: "Resposta mais rápida, estado sempre atualizado e menos erros em encomendas e cobranças. O cliente sente a diferença sem precisar de ligar a perguntar.",
      },
      {
        title: "Custo menor a longo prazo",
        text: "Construir uma vez custa menos do que pagar pelo mesmo trabalho repetido todos os meses, somado ao custo de corrigir os erros que ele gera.",
      },
    ],
    caption: "Exemplo: o percurso de uma encomenda",
    manualLeft: (n) => (n === 0 ? "Nenhuma etapa feita à mão" : n === 1 ? "1 etapa feita à mão" : `${n} etapas feitas à mão`),
    tagAuto: "automático",
    tagManual: "manual",
    steps: [
      "Copiar a encomenda do e-mail",
      "Introduzir no sistema",
      "Atualizar a folha de cálculo",
      "Conferir os valores",
      "Avisar o cliente",
      "Preparar o relatório do mês",
    ],
  },
  ponto: {
    label:
      "Ilustração da app de registo de ponto: ecrã de registo com relógio e marcações do dia, e ecrã da gestão com a equipa e as horas da semana",
    greeting: (h) => (h < 12 ? "Bom dia" : h < 20 ? "Boa tarde" : "Boa noite"),
    name: "Ana",
    button: "Registar saída",
    marks: [
      { label: "Entrada", time: "08:02", done: true },
      { label: "Intervalo", time: "12:00", done: true },
      { label: "Regresso", time: "13:01", done: true },
      { label: "Saída", time: "--:--", done: false },
    ],
    teamTitle: "Equipa hoje",
    team: [
      { initials: "AL", name: "Ana Lima", status: "Em serviço", tone: "on" },
      { initials: "BR", name: "Bruno Reis", status: "Intervalo", tone: "pause" },
      { initials: "CS", name: "Carla Sousa", status: "Em serviço", tone: "on" },
      { initials: "DM", name: "Diogo Melo", status: "Ainda não registou", tone: "off" },
    ],
    weekTitle: "Horas na semana",
    weekDays: ["S", "T", "Q", "Q", "S"],
    note: "Ilustração",
  },
  process: {
    eyebrow: "Como trabalho",
    title: "Do primeiro contacto ao sistema em uso",
    steps: [
      { title: "Diagnóstico", text: "Falamos sobre o processo atual: onde encrava, o que ocupa mais tempo e o que vale a pena resolver primeiro." },
      { title: "Proposta", text: "Âmbito, prazo e preço definidos por escrito antes de começar. Sem surpresas a meio do caminho." },
      { title: "Pronto a usar", text: "Entrego o sistema a funcionar, testado e online, pronto para a sua equipa usar desde o primeiro dia." },
      { title: "Acompanhamento", text: "Depois da entrega continuo disponível para ajustes, manutenção e novas funcionalidades." },
    ],
  },
  partners: {
    eyebrow: "Para agências e software houses",
    title: "A sua agência trata do cliente. Eu trato da parte técnica.",
    lead: "Sistemas, painéis, APIs, integrações com CRM e ERP e automações para os projetos dos seus clientes. Trabalho como extensão da sua equipa, inclusive em white-label, sem precisar de aumentar a equipa fixa.",
    formats: [
      { title: "Por projeto", text: "Âmbito fechado, prazo e valor definidos antes." },
      { title: "À hora", text: "Para pedidos pontuais ou ainda sem âmbito claro." },
      { title: "Pacote mensal", text: "Horas reservadas todos os meses para a sua equipa." },
    ],
  },
  about: {
    eyebrow: "Quem desenvolve",
    title: "Michel Zulszeski, programador de software em Curitiba, Brasil.",
    paragraphs: [
      "Trabalho com backend em Go, microsserviços, APIs e integração com ERP e bases de dados Oracle em ambiente empresarial, além de interfaces em React e TypeScript.",
      "Começo sempre pelo problema do negócio: perceber quem usa, onde encrava e o que vale a pena automatizar primeiro. A tecnologia vem depois.",
      "Trabalho remotamente, a partir de Curitiba (UTC-3), com 3 a 4 horas de diferença para Lisboa.",
    ],
    portfolio: "Portefólio técnico",
  },
  contactSection: {
    title: "Vamos conversar?",
    lead: "Conte-me o que hoje ocupa tempo demais na sua operação. Respondo com uma ideia de caminho e o que seria preciso para o resolver.",
    place: "Curitiba, Brasil · UTC-3",
  },
};

const en: Dict = {
  whatsappLabel: "+55 41 99771-5411",
  whatsappText: "Hi Michel, I saw your services page and would like to talk about a project.",
  ui: {
    skip: "Skip to content",
    navLabel: "Main",
    role: "Full Stack Software Developer",
    nav: { servicos: "Services", projetos: "Projects", impacto: "Impact", processo: "How I work", agencias: "Agencies" },
    navCta: "Let's talk",
    langLabel: "Language",
  },
  hero: {
    titleStart: "Systems that do the repetitive work ",
    titleEm: "for your team.",
    lead: "I build apps, automations and integrations for companies that still rely on spreadsheets, copy and paste and rework. Your team saves time, errors go down and your data becomes reliable.",
    ctaWhatsapp: "Chat on WhatsApp",
    ctaServices: "See services",
    diagramLabel: "Diagram: ERP, CRM, app, database, spreadsheets and email connected to a central point",
    hub: "Your business",
    nodes: ["ERP", "CRM", "App", "Database", "Spreadsheets", "Email"],
  },
  servicesSection: {
    eyebrow: "What I do",
    title: "Software that makes your operation run with less effort.",
    items: ["App development", "Automations and system integrations", "ERP and CRM", "Data modeling"],
  },
  projectsSection: {
    eyebrow: "Real projects",
    title: "Systems in daily use at real companies",
    tagsLabel: "Technologies",
    items: [
      {
        id: "backoffice",
        name: "BackOffice Platform",
        kind: "Web platform · ERP integration",
        description:
          "Internal system that brings finance, purchasing, medical claims, telephony, records and nursing together in one place, integrated with the Tasy ERP.",
        tags: ["React", "TypeScript", "Go", "gRPC", "Tasy ERP"],
        ...projectImages.backoffice,
        imageAlt:
          "Circular menu of the platform with the Finance, Claims, Purchasing, Telephony, Records, Nursing and Notifications modules",
      },
      {
        id: "app-oncologista",
        name: "App for physicians",
        kind: "Native app · iOS and Android",
        description:
          "App for oncologists to follow their daily schedule, monthly billing, patients and NPS, with data coming straight from the clinics' ERP.",
        tags: ["Swift", "Kotlin", "Go", "gRPC"],
        ...projectImages.oncologia,
        imageAlt: "Three app screens: daily schedule, NPS of 87 points and a billing and patients dashboard",
      },
      {
        id: "app-ponto",
        name: "Time tracking app",
        kind: "Mobile app · work hours",
        description:
          "App for employees to clock in and out on their phones, with each day's entries organized so managers can follow the team's hours.",
        tags: ["Go", "gRPC", "Nitro UI"],
        art: "ponto",
      },
      {
        id: "painel-paciente",
        name: "Patient Queue Display",
        kind: "TV screen · service queue",
        description:
          "Display on the TVs of every unit of an oncology clinic network, showing each department's patient queue from the Tasy ERP. It plays a sound when someone arrives and reconnects on its own if the network drops.",
        tags: ["React", "TypeScript", "Go", "gRPC", "Tasy ERP"],
        ...projectImages.painel,
        imageAlt:
          "Nursing queue on a TV: waiting time, a patient with the name blurred, triage level and schedule and service times",
      },
    ],
  },
  impactSection: {
    eyebrow: "Impact",
    title: "What changes for you",
    items: [
      {
        title: "Less manual work",
        text: "Tasks that take hours of your team's time every week start running on their own. People go back to the work that really needs a person.",
      },
      {
        title: "Happier customers",
        text: "Faster answers, always up-to-date status and fewer mistakes in orders and billing. Customers feel the difference without having to call and ask.",
      },
      {
        title: "Lower cost in the long run",
        text: "Building it once costs less than paying for the same repeated work every month, plus the cost of fixing the errors it causes.",
      },
    ],
    caption: "Example: the path of an order",
    manualLeft: (n) => (n === 0 ? "No manual steps left" : n === 1 ? "1 manual step" : `${n} manual steps`),
    tagAuto: "automated",
    tagManual: "manual",
    steps: [
      "Copy the order from the email",
      "Type it into the system",
      "Update the spreadsheet",
      "Check the amounts",
      "Notify the customer",
      "Build the monthly report",
    ],
  },
  ponto: {
    label:
      "Illustration of the time tracking app: clock-in screen with the time and today's entries, and a manager screen with the team and weekly hours",
    greeting: (h) => (h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"),
    name: "Ana",
    button: "Clock out",
    marks: [
      { label: "Clock in", time: "08:02", done: true },
      { label: "Break", time: "12:00", done: true },
      { label: "Back", time: "13:01", done: true },
      { label: "Clock out", time: "--:--", done: false },
    ],
    teamTitle: "Team today",
    team: [
      { initials: "AL", name: "Ana Lima", status: "Working", tone: "on" },
      { initials: "BR", name: "Bruno Reis", status: "On break", tone: "pause" },
      { initials: "CS", name: "Carla Souza", status: "Working", tone: "on" },
      { initials: "DM", name: "Diego Melo", status: "Not clocked in", tone: "off" },
    ],
    weekTitle: "Hours this week",
    weekDays: ["M", "T", "W", "T", "F"],
    note: "Illustration",
  },
  process: {
    eyebrow: "How I work",
    title: "From first contact to a system in use",
    steps: [
      { title: "Discovery", text: "We talk about the current process: where it gets stuck, what takes the most time and what's worth solving first." },
      { title: "Proposal", text: "Scope, timeline and price agreed in writing before we start. No surprises halfway through." },
      { title: "Ready to use", text: "I deliver the system working, tested and live, ready for your team to use from day one." },
      { title: "Ongoing support", text: "After delivery I stay available for adjustments, maintenance and new features." },
    ],
  },
  partners: {
    eyebrow: "For agencies and software houses",
    title: "Your agency handles the client. I handle the technical side.",
    lead: "Systems, dashboards, APIs, CRM and ERP integrations and automations for your clients' projects. I work as an extension of your team, white-label if you prefer, without you having to grow your in-house team.",
    formats: [
      { title: "Per project", text: "Fixed scope, timeline and price agreed upfront." },
      { title: "Hourly", text: "For one-off requests or work without a clear scope yet." },
      { title: "Monthly retainer", text: "Hours reserved for your team every month." },
    ],
  },
  about: {
    eyebrow: "Who builds it",
    title: "Michel Zulszeski, software developer based in Curitiba, Brazil.",
    paragraphs: [
      "I work on Go back-ends, microservices, APIs and integrations with ERP systems and Oracle databases in a corporate environment, as well as React and TypeScript front-ends.",
      "I always start with the business problem: who uses it, where it gets stuck and what's worth automating first. Technology comes second.",
      "I work remotely from Curitiba (UTC-3), which overlaps well with both UK and US business hours.",
    ],
    portfolio: "Technical portfolio",
  },
  contactSection: {
    title: "Let's talk",
    lead: "Tell me what takes up too much of your team's time today. I'll reply with a possible approach and what it would take to solve it.",
    place: "Curitiba, Brazil · UTC-3",
  },
};

const dicts: Record<Locale, Dict> = { "pt-BR": ptBR, "pt-PT": ptPT, en };

/** Textos do idioma da página atual. */
export const t = dicts[locale];

export const contact = {
  whatsapp: "5541997715411",
  whatsappLabel: t.whatsappLabel,
  email: "michelzulszeski@gmail.com",
  linkedin: "https://www.linkedin.com/in/michel-zulszeski",
  github: "https://github.com/chelzzzs",
  portfolio: "https://chelzzzs.github.io/portifolio/",
};

export const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.whatsappText)}`;

export const services = t.servicesSection.items;
export const projects = t.projectsSection.items;
export const impacts = t.impactSection.items;
export const manualSteps = t.impactSection.steps;
export const steps = t.process.steps;
export const partnerFormats = t.partners.formats;
