import type { ShapeName } from "@/components/motion/shapes";

import type { Localized } from "./projects";

export type Service = {
  id: string;
  figure: ShapeName;
  name: Localized;
  title: Localized;
  lead: Localized;
  items: Localized[];
  tags: Localized[];
};

const same = (text: string) => ({ es: text, en: text });

/** What a client can ask for, in the order shown; the first one starts open. */
export const clientServices: Service[] = [
  {
    id: "ai",
    figure: "ai",
    name: { es: "IA aplicada", en: "Applied AI" },
    title: { es: "IA que te ahorra trabajo", en: "AI that saves you work" },
    lead: {
      es: "Para ti si respondes lo mismo cada día.",
      en: "For you if you answer the same thing every day.",
    },
    items: [
      {
        es: "Asistente de WhatsApp que atiende y agenda",
        en: "A WhatsApp assistant that replies and books",
      },
      { es: "Tareas repetidas automatizadas", en: "Repetitive tasks automated" },
    ],
    tags: [],
  },
  {
    id: "website",
    figure: "browser",
    name: { es: "Tu web", en: "Your website" },
    title: { es: "Tu negocio en internet", en: "Your business online" },
    lead: {
      es: "Para ti si no tienes web, o no trae clientes.",
      en: "For you if you have no website, or it brings no clients.",
    },
    items: [
      { es: "Sitio a medida, en español e inglés", en: "A custom site, in English and Spanish" },
      { es: "Rápido en el celular y listo para Google", en: "Fast on phones and ready for Google" },
    ],
    tags: [],
  },
  {
    id: "systems",
    figure: "app",
    name: { es: "Sistemas", en: "Systems" },
    title: { es: "Sistemas a tu medida", en: "Systems built for you" },
    lead: {
      es: "Para ti si tu operación vive en hojas de cálculo y mensajes.",
      en: "For you if your operation lives in spreadsheets and chats.",
    },
    items: [
      { es: "Reservas, inventarios y reportes", en: "Bookings, stock and reports" },
      {
        es: "Conectados con tus pagos, correo y calendario",
        en: "Connected to your payments, email and calendar",
      },
    ],
    tags: [],
  },
];

/** What a recruiter looks for. */
export const recruiterSkills: Service[] = [
  {
    id: "frontend",
    figure: "browser",
    name: { es: "Frontend", en: "Frontend" },
    title: { es: "Interfaces con Angular y React", en: "Interfaces with Angular and React" },
    lead: {
      es: "Aplicaciones web adaptables y accesibles.",
      en: "Responsive, accessible web applications.",
    },
    items: [
      { es: "Angular", en: "Angular" },
      { es: "React y Next.js", en: "React and Next.js" },
    ],
    tags: [same("Angular"), same("React"), same("Next.js"), same("TypeScript")],
  },
  {
    id: "backend",
    figure: "nodes",
    name: { es: "Backend y datos", en: "Backend and data" },
    title: { es: "APIs y bases de datos", en: "APIs and databases" },
    lead: {
      es: "Servicios REST, SOAP y gRPC, y datos en tiempo real.",
      en: "REST, SOAP and gRPC services, and real-time data.",
    },
    items: [
      {
        es: ".NET Core, Java con Spring Boot y Node.js",
        en: ".NET Core, Java with Spring Boot and Node.js",
      },
      {
        es: "SQL Server, Oracle, MySQL, PostgreSQL y MongoDB",
        en: "SQL Server, Oracle, MySQL, PostgreSQL and MongoDB",
      },
    ],
    tags: [same(".NET Core"), same("Spring Boot"), same("Node.js"), same("Kafka")],
  },
  {
    id: "applied-ai",
    figure: "ai",
    name: { es: "IA aplicada", en: "Applied AI" },
    title: { es: "IA dentro del producto", en: "AI inside the product" },
    lead: {
      es: "Asistentes y agentes que hacen tareas reales.",
      en: "Assistants and agents that do real tasks.",
    },
    items: [
      { es: "Claude y OpenAI", en: "Claude and OpenAI" },
      {
        es: "Agentes con MCP y WhatsApp Business API",
        en: "MCP agents and the WhatsApp Business API",
      },
    ],
    tags: [same("Claude"), same("OpenAI"), same("MCP")],
  },
  {
    id: "architecture",
    figure: "layers",
    name: { es: "Arquitectura", en: "Architecture" },
    title: { es: "Arquitectura en AWS", en: "Architecture on AWS" },
    lead: { es: "Del diseño al despliegue.", en: "From design to deployment." },
    items: [
      {
        es: "Diseño de sistemas y elección de tecnología",
        en: "System design and technology choices",
      },
      { es: "CI/CD y despliegue en la nube", en: "CI/CD and cloud deployment" },
    ],
    tags: [same("AWS"), same("Cloudflare"), same("CI/CD")],
  },
];
