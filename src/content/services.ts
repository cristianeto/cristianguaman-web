import type { ShapeName } from "@/components/motion/shapes";

import type { Localized } from "./projects";

export type Service = {
  id: string;
  figure: ShapeName;
  name: Localized;
  title: Localized;
  forWhom: Localized;
  items: Localized[];
  tags: Localized[];
};

const same = (text: string) => ({ es: text, en: text });

/** In the order they are shown; the first one starts open. */
export const services: Service[] = [
  {
    id: "ai",
    figure: "ai",
    name: { es: "IA aplicada", en: "Applied AI" },
    title: { es: "IA que te ahorra trabajo", en: "AI that saves you work" },
    forWhom: {
      es: "Para ti si respondes lo mismo cada día o pierdes horas en tareas repetidas.",
      en: "For you if you answer the same thing every day or lose hours on repetitive tasks.",
    },
    items: [
      {
        es: "Asistentes por WhatsApp que atienden y agendan",
        en: "WhatsApp assistants that reply and book",
      },
      { es: "Agentes que consultan tu información", en: "Agents that look up your information" },
      { es: "Tareas repetidas automatizadas", en: "Repetitive tasks automated" },
    ],
    tags: [same("OpenAI"), same("MCP"), same("WhatsApp API")],
  },
  {
    id: "presence",
    figure: "browser",
    name: { es: "Presencia", en: "Presence" },
    title: { es: "Tu negocio en internet", en: "Your business online" },
    forWhom: {
      es: "Para ti si no tienes web, o la que tienes no trae clientes.",
      en: "For you if you have no website, or yours brings no clients.",
    },
    items: [
      { es: "Landing pages y sitios a medida", en: "Custom sites and landing pages" },
      { es: "En español e inglés", en: "In English and Spanish" },
      {
        es: "Rápidos en el celular y listos para Google",
        en: "Fast on phones and ready for Google",
      },
    ],
    tags: [same("Next.js"), same("React"), same("TypeScript")],
  },
  {
    id: "systems",
    figure: "app",
    name: { es: "Sistemas", en: "Systems" },
    title: { es: "Deja de hacerlo a mano", en: "Stop doing it by hand" },
    forWhom: {
      es: "Para ti si tu operación vive en hojas de cálculo y mensajes.",
      en: "For you if your operation lives in spreadsheets and chats.",
    },
    items: [
      {
        es: "Paneles, reservas, inventarios y reportes",
        en: "Dashboards, bookings, stock and reports",
      },
      { es: "Usuarios y permisos", en: "Users and permissions" },
      { es: "Avisos automáticos por correo", en: "Automatic email notices" },
    ],
    tags: [same("Node.js"), same("PostgreSQL")],
  },
  {
    id: "integrations",
    figure: "nodes",
    name: { es: "Integraciones", en: "Integrations" },
    title: { es: "Que tus herramientas se hablen", en: "Make your tools talk" },
    forWhom: {
      es: "Para ti si copias datos de un programa a otro.",
      en: "For you if you copy data from one program to another.",
    },
    items: [
      { es: "APIs propias", en: "Custom APIs" },
      { es: "Pagos, correo y calendarios", en: "Payments, email and calendars" },
    ],
    tags: [same("APIs"), same("Webhooks")],
  },
  {
    id: "improvement",
    figure: "speed",
    name: { es: "Mejora", en: "Improvement" },
    title: { es: "Arreglo lo que ya tienes", en: "I fix what you have" },
    forWhom: {
      es: "Para ti si tu sistema va lento o cuesta cambiarlo.",
      en: "For you if your system is slow or hard to change.",
    },
    items: [
      { es: "Rendimiento y experiencia de usuario", en: "Performance and user experience" },
      { es: "Orden del código y pruebas", en: "Code cleanup and tests" },
      { es: "Despliegues automáticos", en: "Automated deployments" },
    ],
    tags: [same("CI/CD"), same("Testing"), same("UI/UX")],
  },
  {
    id: "architecture",
    figure: "layers",
    name: { es: "Arquitectura", en: "Architecture" },
    title: { es: "Arquitectura de soluciones", en: "Solution architecture" },
    forWhom: {
      es: "Para ti si vas a construir algo grande y no quieres rehacerlo en un año.",
      en: "For you if you are building something big and don't want to redo it next year.",
    },
    items: [
      {
        es: "Diseño de la arquitectura y elección de tecnología",
        en: "Architecture design and technology choices",
      },
      { es: "Plan por etapas, con costos y riesgos", en: "Staged plan with costs and risks" },
      { es: "Revisión de sistemas existentes", en: "Review of existing systems" },
    ],
    tags: [same("Cloud"), same("APIs"), { es: "Datos", en: "Data" }],
  },
];
