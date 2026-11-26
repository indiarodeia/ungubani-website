# Passagem de contexto do website Ungubani

Atualizado em 26 de novembro de 2026. A Ungubani atua na construção civil e em obras públicas nos Açores. O website institucional apresenta a empresa, os serviços, a tecnologia LSF e o portefólio. O ponto de retoma é a **revisão visual da Iteração 02** da homepage. [Repositório](https://github.com/indiarodeia/ungubani-website)

## Estado do Git

- A branch de referência e integração é `dev`. A branch de trabalho local é `design/creative-direction-v2`, com base no commit `7d57475` da fase de portefólio.
- As iterações 01 e 02 da V2 estão na árvore de trabalho local, ainda por registar em Git. Para continuar com essa versão, abre o mesmo checkout e consulta `git status --short --branch`. Inclui na revisão os ficheiros novos, como `docs/ART_DIRECTION.md`, os componentes editoriais e as imagens em `public/images/services/`.
- O PR #1, de `docs/dev-integration` para `dev`, estava aberto e sem conflitos na verificação de 26 de novembro. O seu último commit, `fe54158`, inclui a correção que exclui as galerias internas de todos os idiomas do ZIP estático. O PR reúne LSF, francês, exportação estática e a documentação inicial. A V2 está no checkout local. [PR #1](https://github.com/indiarodeia/ungubani-website/pull/1)
- Preserva as alterações locais. O âmbito atual é a avaliação local. Merge, deploy e publicação ficam sujeitos a autorização explícita. O GitHub está ligado à Vercel e já gerou uma pré-visualização automática do PR #1.

## Trabalho realizado e decisões

| Área | Estado a preservar |
| --- | --- |
| Direção visual | Editorial arquitetónica, com Instrument Serif e Manrope, paleta Atlantic, Steel, Concrete, Paper e Ink, grelha de 12 colunas em desktop e 4 em mobile. Os tokens estão em `app/globals.css`. |
| Iteração 01 | A navegação e a composição assimétrica do hero foram bem recebidas. O hero usa um render identificado do Prime Infinity Residences, otimizado em WebP e carregado com prioridade. Preservar o hero e a navegação na próxima revisão. |
| Iteração 02 | O Quem Somos da homepage tem composição editorial assimétrica e um espaço vertical de 4:5 identificado para a fotografia de formação em obra. Os Serviços têm cabeçalho independente, seis opções numeradas e um painel de imagem. A seleção funciona por rato, teclado e toque, com transição desativada em movimento reduzido. |
| Imagens | As seis maquetes em `public/images/services/` foram geradas com ImageGen e estão legendadas como ilustrativas. Para o Quem Somos, falta uma fotografia vertical real de formação em obra e autorização de utilização. Identificar sempre renders e ilustrações. |
| Portefólio | Prime Infinity Residences tem uma ficha pública em PT, EN e FR na rota `/{pt,en,fr}/projects/prime-infinity-residences`. O conteúdo apresenta a Ungubani como construtora e promotora, com créditos de projeto para Projectangra e Nieta Atelier. Os restantes projetos identificados ficam no inventário de rascunhos até terem dados e imagens autorizados. |
| Contactos e publicação | O formulário simula a submissão. Email, telefone, mapa, destino das mensagens, domínio canónico e ambiente final de publicação continuam por confirmar. |

## Como retomar

1. Lê as instruções em [AGENTS.md](../AGENTS.md), o [contexto do projeto](PROJECT_CONTEXT.md), a [direção artística](ART_DIRECTION.md) e o [roadmap](ROADMAP.md).
2. Mantém o App Router de Next.js 16, os dicionários PT, EN e FR em `content/` e a exportação estática para Hostinger. Antes de escrever código, consulta a documentação da versão instalada em `node_modules/next/dist/docs/`.
3. Para avaliação local, corre `npm run dev -- --hostname 127.0.0.1` e abre a homepage. A porta 3000 estava livre na verificação de 26 de novembro. [Homepage local](http://127.0.0.1:3000/pt) · [Serviços](http://127.0.0.1:3000/pt#servicos)
4. Na Iteração 02, `npm run build` e `npm run build:static` passaram. O ZIP foi verificado nos três idiomas. O `npm run lint` passou com zero erros e um aviso preexistente em `components/shared/reveal.tsx`. Foram validados o alinhamento e os H2 da homepage, a seleção dos serviços e o movimento reduzido.

## Próxima decisão

Recolher feedback visual sobre o Quem Somos e os Serviços da homepage e integrar a fotografia vertical autorizada quando estiver disponível. A revisão das restantes secções, da página dedicada Quem Somos e do portefólio fica para as fases seguintes. Sustentabilidade e a experiência de animação do processo construtivo continuam no roadmap.
