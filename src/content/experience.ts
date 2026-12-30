import type { Localized } from "./projects";

export type Job = {
  id: string;
  company: string;
  period: Localized;
  current?: boolean;
  role: Localized;
  summary: Localized;
  tags: string[];
};

const same = (text: string) => ({ es: text, en: text });

/** Oldest first: the order of the timeline. */
export const jobs: Job[] = [
  {
    id: "espoch",
    company: "ESPOCH",
    period: same("2018 – 2021"),
    role: { es: "Técnico de Investigación", en: "Research Technician" },
    summary: {
      es: "APIs REST y aplicaciones que conectan a estudiantes y profesores.",
      en: "REST APIs and applications that connect students and teachers.",
    },
    tags: ["Java Spring Boot", "React", "MySQL"],
  },
  {
    id: "cne",
    company: "Consejo Nacional Electoral",
    period: same("2022 – 2023"),
    role: {
      es: "Especialista de Sistemas e Informática Electoral",
      en: "Electoral Systems and IT Specialist",
    },
    summary: {
      es: "Portal de candidatos, certificado de votación en línea e interconexión de datos.",
      en: "Candidate portal, online voting certificate and data integration.",
    },
    tags: ["C#", ".NET Core", "Oracle", "Azure"],
  },
  {
    id: "freelance",
    company: "Freelance",
    period: { es: "2022 – hoy", en: "2022 – now" },
    current: true,
    role: { es: "Producto propio y clientes", en: "Own product and clients" },
    summary: {
      es: "Plataforma de citas médicas con IA, y la aplicación de negocio de la empresa de logística #1 en México.",
      en: "A medical appointment platform with AI, and the business application of Mexico's #1 logistics company.",
    },
    tags: ["React", "Angular", ".NET Core", "Node.js", "MongoDB", "AWS"],
  },
  {
    id: "seibe",
    company: "SEIBE",
    period: same("2024 – 2025"),
    role: { es: "Analista de Tecnologías de Información", en: "IT Analyst" },
    summary: {
      es: "Sistema de turnos: frontend, backend, bases de datos y despliegue.",
      en: "Queue management system: frontend, backend, databases and deployment.",
    },
    tags: ["Java", "Angular", "Docker", "PostgreSQL"],
  },
  {
    id: "hitss",
    company: "Hitss Ecuador",
    period: { es: "2026 – hoy", en: "2026 – now" },
    current: true,
    role: same("Fullstack Developer"),
    summary: {
      es: "Notificaciones masivas para un cliente de telecomunicaciones y sistemas para consumo masivo.",
      en: "Mass notifications for a telecom client and systems for a consumer goods company.",
    },
    tags: ["Java Spring Boot", "Oracle", ".NET Core", "Next.js"],
  },
];

export const education: { id: string; year: string; title: Localized }[] = [
  {
    id: "master",
    year: "2021",
    title: {
      es: "Máster en Dirección e Ingeniería de Sitios Web · UNIR, España",
      en: "Master's in Web Site Management and Engineering · UNIR, Spain",
    },
  },
  {
    id: "degree",
    year: "2016",
    title: {
      es: "Ingeniero en Sistemas Informáticos · ESPOCH",
      en: "Computer Systems Engineer · ESPOCH",
    },
  },
];
