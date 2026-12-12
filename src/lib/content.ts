import {
  fetchResume,
  formatCertifications,
  formatContacts,
  formatEducation,
  formatExperience,
  formatLanguages,
  formatSkills,
} from "@/lib/resume";

// A parte "humanizada" das respostas fica aqui; os dados reais vêm do gist
// (ver `lib/resume.ts`).
export const COMMANDS = {
  curriculo: {
    label: "Currículo",
    description: "Experiência, stack e formação",
    prompt: "Me conta sobre o Lucas — experiência, stack e formação.",
    respond: async () => {
      const { personal, content } = await fetchResume();
      const pt = content.pt;

      return `Claro! Aqui vai um panorama do **${personal.name}** 👇

**${pt.title}** — ${pt.summary}

### 🛠️ Stack
${formatSkills(pt.skills)}

### 💼 Experiência
${formatExperience(pt.experience)}

### 🎓 Formação
${formatEducation(pt.education)}

### 📜 Certificações
${formatCertifications(pt.certifications)}

### 🌐 Idiomas
${formatLanguages(pt.languages)}

> Quer ver os **projetos** ou os **contatos**? É só digitar \`/\` 😉`;
    },
  },
  projetos: {
    label: "Projetos",
    description: "Projetos construídos e publicados",
    prompt: "Quais projetos o Lucas já construiu?",
    respond: async () => `Em breve! 🚧`,
  },
  contatos: {
    label: "Contatos",
    description: "E-mail, LinkedIn e redes",
    prompt: "Como posso entrar em contato com o Lucas?",
    respond: async () => {
      const { personal } = await fetchResume();

      return `Aqui estão os contatos do **${personal.name}** 📬

${formatContacts(personal)}`;
    },
  },
} as const;

export type CommandKey = keyof typeof COMMANDS;

export const ERROR_RESPONSE =
  "Poxa, não consegui carregar essas informações agora 😕 Tenta de novo em instantes.";
