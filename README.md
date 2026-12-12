# Lucas Becker Felisberto — Portfólio

Portfólio pessoal de **Lucas Becker Felisberto**, desenvolvedor Full Stack especialista em Front-End.

A interface imita um chat com IA: na tela inicial há uma saudação, uma caixa de entrada e atalhos. Ao escolher um comando (`/curriculo`, `/projetos`, `/contatos`), a resposta é exibida com efeito de digitação, em Markdown.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, React Compiler, exportação estática)
- [React](https://react.dev) 19 e TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4
- [Framer Motion](https://www.framer.com/motion/)
- [react-markdown](https://github.com/remarkjs/react-markdown) + remark-gfm
- Fontes Inter e Newsreader via `next/font`

## Pré-requisitos

- Node.js 20.9 ou superior (o CI usa Node 24)
- npm

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

| Script          | Descrição                                  |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Servidor de desenvolvimento                |
| `npm run build` | Build de produção (gera a pasta `out/`)    |
| `npm run lint`  | Verificação com ESLint                     |

## Estrutura

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz, fontes e metadata
│   ├── page.tsx            # Tela inicial e visão de chat
│   └── globals.css         # Estilos globais e tokens do Tailwind
├── components/             # Componentes de UI
│   └── icons/              # Ícones SVG
├── hooks/
│   ├── use-chat.ts         # Estado do chat (landing/chat, mensagens, digitação)
│   └── use-typewriter.ts   # Efeito de digitação palavra a palavra
└── lib/
    ├── content.ts          # Comandos e textos humanizados das respostas
    ├── resume.ts           # Busca do currículo no gist, tipos e formatadores
    └── greeting.ts         # Saudação conforme o horário
```

## Editando o conteúdo

Os dados do currículo e dos contatos vêm de um [gist](https://gist.github.com/lucasbecker/c39601803eb0902803933b68b12a1d3c) (`resume.json`), buscado via HTTP no navegador quando uma pergunta é feita (enquanto isso o chat mostra "Pensando..."), sempre na revisão mais recente. Para atualizar experiência, skills, certificações ou contatos, edite o gist: não é preciso novo deploy (o cache do GitHub leva até ~5 min).

A parte "humanizada" (introduções, títulos, emojis) fica em [`src/lib/content.ts`](src/lib/content.ts), no objeto `COMMANDS`. A busca, os tipos e a formatação em Markdown ficam em [`src/lib/resume.ts`](src/lib/resume.ts). Se o gist estiver indisponível, o chat mostra uma mensagem de erro amigável.

## Deploy

O deploy é feito no **GitHub Pages** pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), a cada push na `main` (ou manualmente via `workflow_dispatch`).

- `next.config.ts` usa `output: "export"`, `trailingSlash: true` e `images.unoptimized`.
- `public/.nojekyll` evita o processamento do Jekyll.
- Em *Settings → Pages* do repositório, a fonte deve estar como **GitHub Actions**.

## Roadmap

- [ ] Internacionalização (o currículo no gist já tem conteúdo em `pt` e `en`)
- [ ] Funcionalidades dos botões abaixo das respostas: compartilhar, copiar, ouvir e curtir

## Convenções

- Arquivos em **kebab-case** (`chat-view.tsx`, `use-chat.ts`).
- Commits semânticos: `feat | fix | chore | docs | refactor: título`.
