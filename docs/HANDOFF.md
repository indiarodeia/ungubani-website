# Passagem de contexto do website Ungubani

Atualizado em 16 de dezembro de 2026. A Ungubani atua na construção civil e em obras públicas nos Açores. O website institucional apresenta a empresa, os serviços, a tecnologia LSF, a sustentabilidade e o portefólio. O ponto de retoma é a **revisão da V2 aplicada a todo o site** e a decisão sobre a entrega do formulário de contacto. [Repositório](https://github.com/indiarodeia/ungubani-website)

## Estado do Git

- A branch de referência e integração é `dev`. A branch de trabalho é `design/creative-direction-v2`, com commits locais ainda **não enviados** para o GitHub. Consultar `git log --oneline dev..HEAD` para a lista.
- O PR #1, de `docs/dev-integration` para `dev`, reúne LSF, francês, exportação estática e documentação inicial. [PR #1](https://github.com/indiarodeia/ungubani-website/pull/1)
- Push, merge, deploy e publicação só com autorização explícita. Preservar alterações locais.

## Trabalho realizado e decisões

| Área | Estado a preservar |
| --- | --- |
| Direção visual | Editorial arquitetónica: Instrument Serif + Manrope, tokens Atlantic, Steel, Concrete, Paper e Ink, grelha de 12 colunas em desktop e 4 em mobile (`app/globals.css`). O hero da homepage e a navegação foram bem recebidos: não redesenhar. |
| Tom de voz | Tratamento formal, sem a palavra "você" nem "tu". Usar imperativos formais ("Conheça", "Fale connosco") ou construções impessoais ("Vamos falar sobre o projeto"). EN e FR no registo equivalente (FR "vous"). Decisão de 30 nov 2026. |
| Homepage | Hero, Quem Somos (foto real de formação), Serviços interativos, destaque LSF (fundo Atlantic, 4 pilares), projeto em destaque Prime Infinity, Sustentabilidade e CTA final partilhado. |
| Páginas interiores | Hero de página editorial partilhado (`components/shared/hero.tsx`). Quem Somos com introdução, equipa, apresentação e competências. Projetos com cartões editoriais e ficha com factos fixos, secções numeradas e galeria. Sustentabilidade com abordagem, pilares e exemplo Prime Infinity. CTA editorial partilhado (`components/shared/cta.tsx`) em todas as páginas. |
| Imagens | Fotos reais da formação em Quem Somos. Renders do Prime Infinity identificados como tal. As maquetes dos Serviços são ilustrativas e legendadas. Fotos de stock aceites provisoriamente só em secções genéricas (sustentabilidade, materiais), nunca como obras ou equipa da Ungubani. Imagens fictícias antigas foram removidas. |
| Formulário de contacto | Já **não simula sucesso**. Envia JSON por POST para `NEXT_PUBLIC_CONTACT_ENDPOINT`. Sem essa variável, mostra uma mensagem de indisponibilidade. Tem honeypot e foco no primeiro erro. |
| Qualidade | Lint sem avisos. `reveal.tsx` mostra conteúdo sem JavaScript (`<noscript>`). 404 trilingue com estilos. Seletor de idioma do rodapé mantém a página equivalente. Sem overflow horizontal em 5 larguras × 3 idiomas × 7 páginas. |

## Material da cliente integrado (16 dez 2026)

Origem: `00.assets/08_WEBSITE`. Grafia do lugar: **Terra-chã** (indicação da India), aplicada nos três idiomas.

- **Prime Infinity**: ficha com localização (a cerca de 3 km do mar), quatro secções a partir do dossier de 01.09.2026, logótipo do empreendimento, plantas da fração tipo A/D, galeria de 9 renders legendados e nota legal resumida. A mediadora não aparece (por decidir).
- **Vídeo LSF real** (`public/videos/lsf-ribeirinha.mp4`, 11 s, sem som, 464 px): substitui a imagem de stock no hero da página LSF e no destaque LSF da homepage. Componente `components/shared/loop-video.tsx` (pausa fora do ecrã e respeita movimento reduzido).
- **Gaming Hub, São Mateus**: secção "Em obra" com 2 fotografias na página de Obras públicas. Sem ficha de projeto até haver dados confirmados.
- **Formação**: fotos de Quem Somos e da homepage trocadas pelos originais em alta resolução.

## Depois da reunião de 17 dez 2026

- **Regatos Infinity** publicado como projeto concluído e vendido: 7 fotografias de obra na página, vídeo curto da estrutura LSF e galeria completa com 8 renders da fase de projeto. Sem localização nem número de frações (não confirmados).
- **Prime Infinity**: a comercialização é da Arlindo Teles Azores Real Estate (nome do dossier; o site deles usa "Arlindo Teles Azores Consulting"). Galeria com 6 renders na página e 25 em "Ver galeria completa"; plantas no fim.
- Falta para publicar: contactos finais (a enviar pela Beatriz).

## Como retomar

1. Ler [AGENTS.md](../AGENTS.md), [contexto do projeto](PROJECT_CONTEXT.md), [direção artística](ART_DIRECTION.md) e [roadmap](ROADMAP.md).
2. Manter o App Router de Next.js 16, os dicionários PT, EN e FR em `content/` e a exportação estática para Hostinger.
3. Avaliação local: `npm run dev -- --hostname 127.0.0.1` e abrir `/pt`. Para pré-visualizar a build, correr `npm run build` (e não `build:static`) antes de `npx next start`.
4. Antes de entregar: `npm run lint`, `npm run build` e `npm run build:static`.

## Decisões pendentes

- Entrega do formulário: handler PHP no Hostinger ou serviço de formulários, e email de destino.
- Email e telefone públicos, domínio final e mapa.
- Prime Infinity: mostrar ou não a mediadora; validar os textos da ficha. Autorizar a publicação das fotografias da formação (o colete mostra o nome da formadora).
- Ribeirinha e Gaming Hub: autorização para publicar, dados para fichas próprias e vídeo/fotos em maior resolução.
