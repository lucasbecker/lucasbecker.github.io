// Currículo hospedado em um gist (sempre a revisão mais recente).
// Os tipos espelham o `resume.d.ts` do gist.
const GIST_BASE = "https://gist.githubusercontent.com/lucasbecker";
export const RESUME_URL = `${GIST_BASE}/c39601803eb0902803933b68b12a1d3c/raw/resume.json`;

export type Locale = "pt" | "en";

export interface Personal {
  name: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  modality: string;
  note: string | null;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: number;
}

export interface Skills {
  languages: string[];
  tools: string[];
  databases: string[];
  cloud: string[];
  practices: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
}

export interface LanguageProficiency {
  language: string;
  proficiency: string;
}

export interface ResumeContent {
  title: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  certifications: Certification[];
  languages: LanguageProficiency[];
}

export interface Resume {
  personal: Personal;
  content: Record<Locale, ResumeContent>;
}

let cached: Promise<Resume> | null = null;

/** Busca o currículo no gist. O resultado é reaproveitado; falhas não ficam em cache. */
export function fetchResume(): Promise<Resume> {
  cached ??= fetch(RESUME_URL)
    .then((res) => {
      if (!res.ok) throw new Error(`Falha ao carregar o currículo (${res.status})`);
      return res.json() as Promise<Resume>;
    })
    .catch((error) => {
      cached = null;
      throw error;
    });
  return cached;
}

const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "");

export function formatSkills(skills: Skills): string {
  return [
    `- **Linguagens:** ${skills.languages.join(", ")}`,
    `- **Frameworks e ferramentas:** ${skills.tools.join(", ")}`,
    `- **Bancos de dados:** ${skills.databases.join(", ")}`,
    `- **Cloud e DevOps:** ${skills.cloud.join(", ")}`,
    `- **Práticas:** ${skills.practices.join(", ")}`,
  ].join("\n");
}

export function formatExperience(experience: Experience[]): string {
  return experience
    .map((job) => {
      const meta = [job.period, job.modality, job.note]
        .filter(Boolean)
        .join(" · ");
      const details = `${job.company} · *${meta}*`;
      const highlights = job.highlights.map((h) => `- ${h}`).join("\n");
      return `**${job.role}**\n${details}\n\n${highlights}`;
    })
    .join("\n\n");
}

export function formatEducation(education: Education[]): string {
  return education
    .map((e) => `- **${e.degree}**, ${e.institution} (${e.year})`)
    .join("\n");
}

export function formatCertifications(certifications: Certification[]): string {
  return certifications
    .map((c) => `- ${c.name}, ${c.issuer} (${c.year})`)
    .join("\n");
}

export function formatLanguages(languages: LanguageProficiency[]): string {
  return languages.map((l) => `${l.language} (${l.proficiency})`).join(" · ");
}

export function formatContacts(personal: Personal): string {
  return [
    `- **E-mail:** ${personal.email}`,
    `- **LinkedIn:** [${stripProtocol(personal.linkedin)}](${personal.linkedin})`,
    `- **GitHub:** [${stripProtocol(personal.github)}](${personal.github})`,
  ].join("\n");
}
