@AGENTS.md

# Protocolo de trabalho — Ungubani

Este projeto é acompanhado no **Quadro de trabalho** da India (artifact Claude com base de dados).

- Artifact: `21f27956-cc2a-4e46-bcc1-1e0adc82d4e4`
- Id deste projeto no quadro: `ungubani`
- Ler e escrever com as ferramentas `db_query`, `db_list`, `db_write` do servidor claude-artifacts (cada escrita num documento existente precisa do `ifVersion` lido antes).

## Coleções

- `tasks/{id}` — `title`, `projectId`, `kind` (`dev` | `design`), `column` (`backlog` | `claude` | `espera` | `feito`), `priority` (`alta` | `media` | `baixa`), `deadline` (AAAA-MM-DD), `note`, `updatedAt` (ISO).
- `decisions/{id}` — `projectId`, `taskId`, `area`, `title`, `context`, `options` (`[{label, detail, link?}]`, `link` só https), `status` (`pendente` | `aprovada` | `alteracoes`), `choice` (índice da opção), `comment`, `createdAt`, `decidedAt`, `appliedAt` (o Claude preenche quando aplica a decisão).

## No início de cada sessão

1. Ler `decisions` com `projectId == "ungubani"` e `status` `aprovada` ou `alteracoes` sem `appliedAt`; aplicar a escolha e o comentário da India.
2. Ler `tasks` deste projeto e pegar na de maior prioridade em `claude` (ou `backlog`, se não houver).

## Durante o trabalho

- Ao começar uma tarefa: `column: "claude"`. Ao abrir o PR: `column: "espera"` com o link do PR na nota (a India aprova fazendo merge). Depois do merge: `column: "feito"`.
- **Parar e criar uma decisão** (cartão amarelo, `status: "pendente"`, tarefa passa para `espera`) sempre que a questão for de:
  - estrutura do site ou da navegação;
  - UI, UX, layout, tipografia, cor ou identidade visual;
  - texto ou conteúdo que o cliente ainda não confirmou.
  Dar 2 ou 3 opções concretas, cada uma com uma frase sobre o que ganha e o que perde. Quando der, juntar um link para uma proposta visual.
- Questões técnicas de implementação decide o Claude, e regista a escolha na nota da tarefa.
- Quando faltar algo que só o cliente pode dar (contactos, fotos, projetos), criar ou atualizar uma tarefa em `espera` a dizer exatamente o que falta.

## Regras fixas

- Nunca inventar dados do cliente: projetos, contactos, números, testemunhos. Usar os estados "a confirmar" que o site já tem.
- Trabalhar sempre num branch `claude/...` criado a partir de `dev` (o branch principal) e abrir o pull request para `dev`. Nunca fazer push direto para `dev` ou `main` nem deploy para produção sem aprovação da India.
- Não mexer nos branches de outras pessoas (por exemplo `Guilherme-V1`, `Margarida`).
- Antes de escrever código Next.js, ler o guia relevante em `node_modules/next/dist/docs/` (ver AGENTS.md).
- Correr `npm run lint` e `npm run build` antes de abrir o PR.
