import backofficeImg from "./assets/projetos/backoffice.webp";
import oncologiaImg from "./assets/projetos/app-oncologista.webp";
import painelImg from "./assets/projetos/painel-paciente.webp";

/**
 * Todo o texto da página. Regras: sem travessão, sem emoji, sem métrica inventada.
 * Fatos sobre o Michel vêm de dev-playbook/carreira/perfil.md e freelance/contexto.md.
 */

export const contact = {
  whatsapp: "5541997715411",
  whatsappLabel: "(41) 99771-5411",
  whatsappText: "Olá, Michel. Vi sua página de serviços e quero conversar sobre um projeto.",
  email: "michelzulszeski@gmail.com",
  linkedin: "https://www.linkedin.com/in/michel-zulszeski",
  github: "https://github.com/chelzzzs",
  portfolio: "https://chelzzzs.github.io/portifolio/",
};

export const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`;

/** O que eu faço: só o nome, os detalhes ficam para a conversa. */
export const services = [
  "Desenvolvimento de aplicativos",
  "Automações e integrações entre sistemas",
  "ERP e CRM",
  "Modelagem de dados",
];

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

/** Projetos profissionais. Textos adaptados de portfolio-cosmos/src/data/portfolio.ts. */
export const projects: Project[] = [
  {
    id: "backoffice",
    name: "Plataforma BackOffice",
    kind: "Plataforma web · integração com ERP",
    description:
      "Sistema interno de uma rede de clínicas oncológicas. Reúne financeiro, compras, central de guias, telefonia, arquivo e enfermagem em um só lugar, integrado ao ERP hospitalar Tasy.",
    tags: ["React", "TypeScript", "Go", "gRPC", "ERP Tasy"],
    image: backofficeImg,
    imageAlt: "Menu circular da plataforma com os módulos Financeiro, Central de Guias, Compras, Telefonia, Arquivo, Enfermagem e Notificações",
  },
  {
    id: "app-oncologista",
    name: "Aplicativo para médicos",
    kind: "App nativo · iOS e Android",
    description:
      "App para os médicos oncologistas acompanharem a agenda do dia, o faturamento do mês, os pacientes e o NPS, com os dados vindos direto do ERP das clínicas.",
    tags: ["Swift", "Kotlin", "Go", "gRPC"],
    image: oncologiaImg,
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
    image: painelImg,
    imageAlt: "Painel de enfermagem numa TV: tempo de espera, paciente com o nome borrado, classificação e horários de agenda e atendimento",
  },
];

export type Impact = { title: string; text: string };

export const impacts: Impact[] = [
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
];

/** Exemplo ilustrativo do caminho de um pedido. Não é caso de cliente. */
export const manualSteps = [
  "Copiar o pedido do e-mail",
  "Digitar no sistema",
  "Atualizar a planilha",
  "Conferir os valores",
  "Avisar o cliente",
  "Montar o relatório do mês",
];

export const steps = [
  { title: "Diagnóstico", text: "Conversamos sobre o processo atual: onde trava, o que toma mais tempo e o que vale resolver primeiro." },
  { title: "Proposta", text: "Escopo, prazo e preço definidos por escrito antes de começar. Sem surpresa no meio do caminho." },
  { title: "Pronto para uso", text: "Entrego o sistema funcionando, testado e no ar, pronto para a sua equipe usar desde o primeiro dia." },
  { title: "Acompanhamento", text: "Depois da entrega continuo disponível para ajustes, manutenção e novas funcionalidades." },
];

export const partnerFormats = [
  { title: "Por projeto", text: "Escopo fechado, prazo e valor definidos antes." },
  { title: "Por hora", text: "Para demandas pontuais ou ainda sem escopo claro." },
  { title: "Pacote mensal", text: "Horas reservadas todo mês para a sua equipe." },
];
