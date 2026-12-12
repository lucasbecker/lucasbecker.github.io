# Lucas Becker — Portfólio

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
    ├── content.ts          # Comandos e respostas em Markdown
    └── greeting.ts         # Saudação conforme o horário
```

## Editando o conteúdo

Os comandos, prompts e respostas ficam em [`src/lib/content.ts`](src/lib/content.ts), no objeto `COMMANDS`. Para alterar currículo, projetos ou contatos, edite o campo `response` (Markdown) do comando correspondente.

## Deploy

O deploy é feito no **GitHub Pages** pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), a cada push na `main` (ou manualmente via `workflow_dispatch`).

- `next.config.ts` usa `output: "export"`, `trailingSlash: true` e `images.unoptimized`.
- `public/.nojekyll` evita o processamento do Jekyll.
- Em *Settings → Pages* do repositório, a fonte deve estar como **GitHub Actions**.

## Convenções

- Arquivos em **kebab-case** (`chat-view.tsx`, `use-chat.ts`).
- Commits semânticos: `feat | fix | chore | docs | refactor: título`.
