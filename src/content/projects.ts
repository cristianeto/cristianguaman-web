import type { ShapeName } from "@/components/motion/shapes";
import type { Locale } from "@/i18n/routing";

export type Localized = Record<Locale, string>;

type BaseProject = {
  id: string;
  name: Localized;
  /** One or two words shown beside the name. */
  kind: Localized;
  figure: ShapeName;
  /** Screenshot under public/; without one the figure is drawn. No client data in it. */
  image?: string;
};

export type Project = BaseProject &
  (
    | {
        role?: Localized;
        problem: Localized;
        solution: Localized;
        tags: string[];
        url?: string;
      }
    | { works: { years: string; description: Localized }[] }
  );

const owner = { es: "Dueño del producto y desarrollador", en: "Product owner and developer" };
const product = { es: "producto", en: "product" };
const same = (text: string) => ({ es: text, en: text });

/** In the order they are shown; the first one starts open. */
export const projects: Project[] = [
  {
    id: "citiomed",
    name: same("Citiomed"),
    kind: product,
    figure: "calendar",
    image: "/projects/citiomed.jpg",
    role: owner,
    problem: {
      es: "Las clínicas agendan y recuerdan citas a mano.",
      en: "Clinics book and remind appointments by hand.",
    },
    solution: {
      es: "Plataforma multiclínica de citas médicas: reservas en línea y un asistente de WhatsApp con IA (OpenAI), agentes con MCP, recordatorios automáticos y portal del paciente.",
      en: "Multi-clinic medical appointment platform: online booking and a WhatsApp assistant with AI (OpenAI), MCP agents, automatic reminders and a patient portal.",
    },
    tags: ["Next.js", "Supabase", "OpenAI", "MCP", "WhatsApp API"],
    url: "https://citiomed.com",
  },
  {
    id: "localfino",
    name: same("Localfino"),
    kind: product,
    figure: "scissors",
    role: owner,
    problem: {
      es: "Una peluquería o barbería gestiona citas, cobros y horarios por separado.",
      en: "A hair salon or barbershop handles appointments, payments and schedules separately.",
    },
    solution: {
      es: "Reservas en línea y panel de gestión: agenda por estilista, anticipos, caja del día y correos con reintentos.",
      en: "Online booking and a management panel: a calendar per stylist, deposits, daily cash and emails with retries.",
    },
    tags: ["Next.js", "Supabase", "Cloudflare Workers"],
    url: "https://localfino.com",
  },
  {
    id: "tracking",
    name: { es: "Rastreo vehicular", en: "Vehicle tracking" },
    kind: { es: "tiempo real", en: "real time" },
    figure: "pin",
    problem: {
      es: "Saber en tiempo real dónde está cada vehículo a partir de su GPS.",
      en: "Knowing where each vehicle is, in real time, from its GPS.",
    },
    solution: {
      es: "Servicios en Node.js y .NET que decodifican el protocolo Teltonika, capturan cambios de PostgreSQL con Debezium y Kafka y los llevan al mapa por gRPC y WebSockets.",
      en: "Node.js and .NET services that decode the Teltonika protocol, capture PostgreSQL changes with Debezium and Kafka and push them to the map over gRPC and WebSockets.",
    },
    tags: ["Node.js", ".NET", "Kafka", "PostgreSQL", "gRPC"],
  },
  {
    id: "other",
    name: { es: "Otros trabajos", en: "Other work" },
    kind: { es: "para terceros", en: "for third parties" },
    figure: "brackets",
    works: [
      {
        years: "2022",
        description: {
          es: "Desarrollo y mantenimiento de la plataforma de negocio de la empresa número uno en logística de México, y de la web principal de su operación en Argentina.",
          en: "Built and maintained the business platform of Mexico's number one logistics company, and the main website of its operation in Argentina.",
        },
      },
      {
        years: "2022 – 2023",
        description: {
          es: "Sistemas interconectados con servicios web REST y SOAP, y portales de consulta ciudadana, en una importante institución pública del Ecuador.",
          en: "Systems connected through REST and SOAP web services, and citizen lookup portals, at a major public institution in Ecuador.",
        },
      },
      {
        years: "2018 – 2021",
        description: {
          es: "Soluciones de software y APIs REST para una universidad ecuatoriana, que conectan a estudiantes y profesores desde la web y Android.",
          en: "Software solutions and REST APIs for an Ecuadorian university, connecting students and professors from the web and Android.",
        },
      },
    ],
  },
];
