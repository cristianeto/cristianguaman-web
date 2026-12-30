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
        /** The same story for a client: how things were, and how they are now. */
        before: Localized;
        after: Localized;
        problem: Localized;
        solution: Localized;
        tags: string[];
        url?: string;
      }
    | { works: { years: string; description: Localized; plain: Localized }[] }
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
    before: {
      es: "Citas anotadas y recordadas a mano.",
      en: "Appointments written down and reminded by hand.",
    },
    after: {
      es: "El paciente reserva solo, por web o WhatsApp.",
      en: "Patients book by themselves, on the web or WhatsApp.",
    },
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
    before: {
      es: "Citas, cobros y horarios, cada uno por su lado.",
      en: "Appointments, payments and schedules, each on its own.",
    },
    after: {
      es: "Se reserva en línea y todo se ve en un panel.",
      en: "Booking is online and everything shows in one panel.",
    },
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
    before: { es: "No saber dónde está cada vehículo.", en: "Not knowing where each vehicle is." },
    after: {
      es: "Cada uno se ve en el mapa, en tiempo real.",
      en: "Each one shows on the map, in real time.",
    },
    problem: {
      es: "Saber en tiempo real dónde está cada vehículo a partir de su GPS.",
      en: "Knowing where each vehicle is, in real time, from its GPS.",
    },
    solution: {
      es: "Servicios en Node.js y .NET Core que decodifican el protocolo Teltonika, capturan cambios de PostgreSQL con Debezium y Kafka y los llevan al mapa por gRPC y WebSockets.",
      en: "Node.js and .NET Core services that decode the Teltonika protocol, capture PostgreSQL changes with Debezium and Kafka and push them to the map over gRPC and WebSockets.",
    },
    tags: ["Node.js", ".NET Core", "Kafka", "PostgreSQL", "gRPC"],
  },
  {
    id: "other",
    name: { es: "Otros trabajos", en: "Other work" },
    kind: { es: "para terceros", en: "for third parties" },
    figure: "brackets",
    works: [
      {
        years: "2022",
        plain: {
          es: "La plataforma de negocio de la empresa número uno en logística de México, y su web en Argentina.",
          en: "The business platform of Mexico's number one logistics company, and its website in Argentina.",
        },
        description: {
          es: "Desarrollo y mantenimiento de la plataforma de negocio de la empresa número uno en logística de México, y de la web principal de su operación en Argentina.",
          en: "Built and maintained the business platform of Mexico's number one logistics company, and the main website of its operation in Argentina.",
        },
      },
      {
        years: "2022 – 2023",
        plain: {
          es: "Sistemas conectados y consultas para ciudadanos en una institución pública del Ecuador.",
          en: "Connected systems and citizen lookups at a public institution in Ecuador.",
        },
        description: {
          es: "Sistemas interconectados con servicios web REST y SOAP, y portales de consulta ciudadana, en una importante institución pública del Ecuador.",
          en: "Systems connected through REST and SOAP web services, and citizen lookup portals, at a major public institution in Ecuador.",
        },
      },
      {
        years: "2018 – 2021",
        plain: {
          es: "Software para conectar a estudiantes y profesores de una universidad, desde la web y el celular.",
          en: "Software connecting students and professors of a university, on the web and on phones.",
        },
        description: {
          es: "Soluciones de software y APIs REST para una universidad ecuatoriana, que conectan a estudiantes y profesores desde la web y Android.",
          en: "Software solutions and REST APIs for an Ecuadorian university, connecting students and professors from the web and Android.",
        },
      },
    ],
  },
];
