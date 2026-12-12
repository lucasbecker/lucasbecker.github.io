export const COMMANDS = {
  curriculo: {
    label: "Currículo",
    description: "Experiência, stack e formação",
    prompt: "Me conta sobre o Lucas — experiência, stack e formação.",
    response: `Claro! Aqui vai um panorama do **Lucas Becker Felisberto** 👇

**Desenvolvedor Full Stack, especialista em Front-End** — mais de 5 anos
construindo aplicações web para empresas de médio e grande porte.
Foco em **performance** e **usabilidade**.

### 🛠️ Stack
- **Front-end:** React, Next.js, TypeScript — interfaces rápidas, acessíveis e fáceis de manter
- **Back-end:** Node.js, NestJS, PostgreSQL — APIs estruturadas e escaláveis
- **IA:** desenvolvimento assistido por IA para acelerar entregas sem perder qualidade
- **Boas práticas:** Docker, Git, Clean Code, CI/CD

### 💼 Experiência
**InnSpire.dev** — Desenvolvedor Full Stack · 11/2021–Atual
Modernizou o front-end do produto principal com arquitetura escalável; entregou
sistemas end-to-end (financeiro, vendas, locação, apps em React Native) para
+10 clientes; criou o design system (Figma + React).

**Happy Loop** — Frontend Software Engineer · 07/2023–06/2024
Arquitetou a interface de chat com IA em React; criou extensão Chrome de alta
performance; liderou a migração crítica de Vue → React.

**Drift Web** — Desenvolvedor Front-End · 02/2021–11/2021
Landing pages, sites institucionais e e-commerces de alta performance, com SEO,
responsividade e fidelidade pixel-perfect; otimizações (lazy loading, code splitting).

**Freelance** — Desenvolvedor Full Stack · 04/2020–02/2021
Projetos web completos do briefing ao deploy, com foco em UX, SEO e acessibilidade.

### 🎓 Formação
**Tecnologias da Informação e Comunicação** — UFSC · Bacharelado, 2019

### 📜 Certificações
- Dev com IA: Claude Code, Codex e Cursor — Rocketseat (2026)
- Curso Avançado em IA no Front-End — StackX (2025)

### 🌐 Idiomas
Inglês — Intermediário

> Quer ver os **projetos** ou os **contatos**? É só digitar \`/\` 😉`,
  },
  projetos: {
    label: "Projetos",
    description: "Projetos construídos e publicados",
    prompt: "Quais projetos o Lucas já construiu?",
    response: `Em breve! 🚧`,
  },
  contatos: {
    label: "Contatos",
    description: "E-mail, LinkedIn e redes",
    prompt: "Como posso entrar em contato com o Lucas?",
    response: `Aqui estão os contatos do **Lucas Becker Felisberto** 📬

- **E-mail:** lucasbeckerfelisberto@gmail.com
- **LinkedIn:** [linkedin.com/in/lucasbeckerfelisberto](https://linkedin.com/in/lucasbeckerfelisberto)
- **GitHub:** [github.com/lucasbecker](https://github.com/lucasbecker)`,
  },
} as const;

export type CommandKey = keyof typeof COMMANDS;
