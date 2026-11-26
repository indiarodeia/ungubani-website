# Contexto do projeto Ungubani

## Referência e colaboração

O código em `dev` é a referência técnica e a base de integração. A análise de 25 de novembro de 2026 confirmou no GitHub `dev` em `fca9fc5` e `main` em `b143883`. Nesse ponto, `main` tem dois commits adicionais e `dev` é a branch predefinida do repositório. [Repositório](https://github.com/indiarodeia/ungubani-website) · [Comparação entre os commits analisados](https://github.com/indiarodeia/ungubani-website/compare/fca9fc5...b143883)

Este documento reúne o contexto e as decisões confirmadas que podem ser partilhadas publicamente. O [roadmap](ROADMAP.md) acompanha prioridades, dependências e estado das tarefas. As [instruções de trabalho](../AGENTS.md) aplicam-se a quem editar o repositório.

### Integração em revisão

O [PR #1](https://github.com/indiarodeia/ungubani-website/pull/1), de `docs/dev-integration` para `dev`, reúne os dois commits adicionais de `main` e a documentação. Na verificação desta fase estava aberto e sem conflitos, com o commit `fe54158`. A branch local `feature/project-portfolio` parte desse commit e inclui LSF, francês, exportação estática e documentação. Os detalhes de `dev` abaixo descrevem a base anterior à integração. A Vercel cria automaticamente uma pré-visualização da branch do PR. A publicação em produção continua por autorizar.

Na branch do PR, o empacotador foi corrigido para remover a pasta `preview` de todos os diretórios exportados antes de criar o ZIP, incluindo FR e futuros idiomas. Esta correção substitui a limitação PT/EN descrita no histórico de `main` abaixo.

Validação da correção: `npm run lint` terminou sem erros e com os dois avisos existentes de dependências de `useEffect`; `npm run build` e `npm run build:static` passaram. O ZIP gerado contém as 15 páginas públicas em PT, EN e FR, `.htaccess` e o redirecionamento para PT, sem diretórios `preview`. Uma verificação isolada com um quarto idioma confirmou a mesma exclusão sem remover as páginas públicas.

Para retomar trabalho entre ChatGPT e Codex, usa estes documentos e indica a branch ou o commit em análise. Quando forem validados materiais preparados no ChatGPT, regista aqui os requisitos e decisões autorizados para divulgação, com a data e a referência de origem quando for partilhável. Mantém os textos do site nos dicionários e atualiza a tarefa correspondente no roadmap. Materiais privados, dados pessoais e credenciais ficam nos canais autorizados.

### Redesign V2 em `design/creative-direction-v2`

A branch local parte de `7d57475`, que preserva a fase de portefólio e inclui o trabalho do PR #1 até `fe54158`. A primeira proposta V2 aplica os tokens experimentais, o novo cabeçalho e o hero editorial à homepage. A ficha do Prime Infinity Residences e a estrutura de projetos já existem. A sua revisão visual pertence a uma fase posterior. [Direção artística V2](ART_DIRECTION.md)

A iteração 02 mantém o hero e a navegação e aplica a sua grelha ao Quem Somos e aos Serviços da homepage. A fotografia de formação em obra continua pendente. Os Serviços usam seis imagens provisórias legendadas como ilustrativas e mantêm a ligação à página LSF. [Iteração 02](ART_DIRECTION.md#iteração-02--quem-somos-e-serviços)

## Âmbito e requisitos conhecidos

Os conteúdos atuais apresentam a Ungubani como empresa de construção civil e obras públicas nos Açores. O site institucional apresenta a empresa, as suas áreas de atuação e o portefólio, e encaminha visitantes para contacto. O LSF (Light Steel Framing) já aparece entre as especialidades em `dev`. A página dedicada está em `main`. [Conteúdo da empresa](../content/about.ts) · [Serviços](../content/services.ts)

Na base histórica de `dev`, o portefólio tem um projeto registado sob a designação anterior, Prime Infinity Residence. A grelha usa cartões de preenchimento. A fase de portefólio atualiza a designação para Prime Infinity Residences e liga o destaque a uma ficha individual. [Portefólio na base de `dev`](https://github.com/indiarodeia/ungubani-website/blob/fca9fc5/content/projects.ts) · [Catálogo da fase atual](../content/project-catalog.ts)

## Fase de portefólio em `feature/project-portfolio`

- **Homepage.** A apresentação genérica repetia promessas de rigor, qualidade e cumprimento de prazos. A revisão centra o texto na atuação a partir de Angra do Heroísmo e no papel de construtora e promotora. A fotografia de stock saiu da página. A classe de alvará fica pendente de confirmação documental e saiu da homepage e dos rodapés. A repetição das especialidades entre o índice e a faixa animada fica sinalizada para a revisão da direção artística.
- **Quem Somos.** A história, a missão e os valores continham afirmações sobre equipa própria, processos certificados e durabilidade sem documentação de apoio. A página passa a apresentar a atividade, as especialidades e o papel da Ungubani num projeto confirmado.
- **Portefólio.** A listagem e a homepage usam os projetos do catálogo público. A galeria interna usa esses mesmos registos. Saíram os cartões de preenchimento e as fichas fictícias de demonstração. Os quatro projetos identificados estão num inventário editorial de rascunhos, fora da listagem, das rotas e do sitemap. [Catálogo público](../content/project-catalog.ts) · [Inventário editorial](../content/project-drafts.ts)
- **Ficha de projeto.** A rota `/{pt,en,fr}/projects/[slug]` combina os dados comuns com os textos nos dicionários PT, EN e FR. Gera parâmetros estáticos apenas para os projetos completos do catálogo público. A ficha usa a mesma rota em cada idioma, com metadados e ligações alternativas. Os renders têm legenda visível. A nova direção artística da homepage fica para uma fase posterior à análise de referências.

A validação local incluiu `npm run lint` com zero erros e um aviso existente em `reveal.tsx`, `npm run build` e `npm run build:static`. O ZIP foi verificado com um URL de teste sob `/ungubani`. As 18 páginas, as ligações por idioma, as imagens e o sitemap correspondem ao catálogo público. As três fichas responderam com HTTP 200 em desenvolvimento e o endereço de teste de um rascunho devolveu 404.

### Prime Infinity Residences

Empreendimento residencial na Terra-Chã, Angra do Heroísmo. A Ungubani assume a promoção e a construção. O projeto é de Projectangra e Nieta Atelier. O conjunto tem seis frações T3 e T4, áreas brutas de construção de 209 a 217 m² e áreas exteriores privativas de 44 a 103 m².

O projeto prevê estrutura em LSF, isolamento térmico e acústico, ar condicionado, ventilação mecânica controlada (VMC), pré-instalação para painéis solares e utilização de madeiras de origem endógena e selecionada. A piscina modular e a pérgula em madeira são opcionais. A ficha apresenta estas escolhas na perspetiva da construtora e promotora. O ficheiro de imagem existente é apresentado como render ilustrativo. [Conteúdo da ficha](../content/projects.ts)

### Materiais por página

| Página | Materiais a recolher ou validar |
| --- | --- |
| Homepage | Referências para a direção artística, fotografia original da empresa ou de obra com autorização de utilização, mensagem principal e especialidades a destacar. |
| Quem Somos | História e marcos confirmados, equipa e papéis, fotografias próprias, exemplos do método de trabalho e documentação para eventuais referências a alvará ou certificações. |
| Portefólio | Ordem e critérios de seleção dos projetos, imagem de capa autorizada para cada entrada e distinção entre fotografia de obra e render. |
| Prime Infinity Residences | Renders e fotografias de obra autorizados, autoria e créditos das imagens. Plantas, desenhos técnicos e estado de obra podem ser acrescentados quando forem disponibilizados e aprovados. |
| Regatos Infinity, Moradia na Ribeirinha, Gaming Hub e Ampliação de moradia unifamiliar com piscina | Para cada ficha, recolher localização, tipo e âmbito da intervenção, papel da Ungubani, autoria, estado da obra, dados técnicos confirmados e imagens próprias ou renders autorizados com créditos. |

## Arquitetura em `dev`

| Área | Implementação |
| --- | --- |
| Base técnica | Next.js 16.2.10 com App Router, React 19.2.4, TypeScript 5 e npm com `package-lock.json`. Tailwind CSS 4, shadcn/ui com Radix UI, ícones Lucide e ESLint 9. |
| Rotas e layouts | `app/[locale]/layout.tsx` define o idioma HTML, fontes, metadados e dados estruturados. `app/[locale]/(site)/layout.tsx` inclui `Header`, área principal e `Footer`. |
| Componentes | `components/layout/` contém a navegação e o rodapé. `components/sections/` agrupa secções por página. `components/shared/` contém `Hero`, `Cta`, cartões, seletor de idioma, formulário e elementos de animação. `components/ui/` contém as primitivas de interface. |
| Conteúdo | Módulos TypeScript por tema em `content/` e `content/en/`, reunidos por `content/dictionaries.ts` e tipados em `content/types.ts`. O código analisado guarda o conteúdo editorial no repositório. |
| Identidade e recursos | `app/globals.css` concentra os tokens. `public/brand/` contém as variantes do símbolo usadas no site. `brand/logo-original.png` guarda o original. `public/images/` reúne imagens. |
| SEO | `lib/metadata.ts` compõe títulos, descrições, URL canónica, alternâncias de idioma e Open Graph. O layout inclui JSON-LD de `GeneralContractor`. `app/sitemap.ts` e `app/robots.ts` geram os ficheiros para motores de pesquisa. |

### Páginas e idiomas

Em `dev`, a raiz `/` redireciona permanentemente para `/pt` por configuração em `next.config.ts`. Português de Portugal (`pt`) é o idioma predefinido e inglês (`en`) é o segundo idioma. `lib/locale.ts` define os códigos e `generateStaticParams()` enumera os idiomas. O seletor liga à página equivalente usando o mesmo segmento de rota. O erro 404 geral tem texto em português.

| Rotas em `dev` | Função |
| --- | --- |
| `/pt` e `/en` | Página inicial com apresentação, serviços, projeto em destaque e contacto. |
| `/{pt,en}/about` | Empresa, filosofia, especialidades e valores. |
| `/{pt,en}/projects` | Grelha de portefólio com um projeto e lugares provisórios. |
| `/{pt,en}/contact` | Formulário, dados de contacto e espaço reservado para o mapa. |
| `/{pt,en}/preview` | Galeria interna de componentes. O código indica `noindex` e exclui-a em `robots.txt`. |

Em `dev`, o formulário faz validação no navegador. A Server Action regista os dados submetidos no log do servidor e devolve sucesso. O envio para email ou CRM continua por integrar. O email público, o telefone e o mapa apresentam indicações provisórias.

### Identidade visual da base histórica em `dev`

- **Tipografia.** Work Sans para texto e navegação. Source Serif 4 para títulos de destaque, incluindo variantes em itálico. Ambas são carregadas por `next/font/google`.
- **Paleta.** Azul-marinho `#0a1a2f` e `#0f2643`, azul de realce `#21556e` e `#2f6c86`, texto carvão `#1c1d1f`, branco e neutros frios. Os componentes aplicam tokens semânticos como `primary`, `accent`, `muted` e `border`.
- **Composição.** Cabeçalho fixo com versão transparente no topo da página inicial, navegação móvel em painel lateral, imagens de grande formato, grelhas de projetos e ilustrações técnicas. Efeitos de entrada e parallax estão em componentes reutilizáveis.

Estas escolhas descrevem a implementação atual. A validação da identidade final, das regras de aplicação da marca e da fotografia faz parte do trabalho editorial e de design. [Tokens](../app/globals.css) · [Cabeçalho](../components/layout/header.tsx) · [Hero](../components/shared/hero.tsx)

## Desenvolvimento e publicação

### Desenvolvimento e execução de `dev`

O mínimo documentado pelo Next.js instalado é Node.js 20.9. Com um checkout de `dev`, usa `npm ci` para instalar as dependências do lockfile e `npm run dev` para pré-visualizar em `http://localhost:3000`. Usa `npm run lint` e `npm run build` para validar, e `npm run start` para servir localmente o build Next.js.

Em `dev`, o caminho implementado é um build Next.js com runtime Node.js. `NEXT_PUBLIC_SITE_URL` define a URL pública usada nos metadados, no `sitemap.xml` e no `robots.txt`. O valor predefinido no código é provisório. O `robots.txt` de `dev` permite o rastreio geral e exclui as galerias `/preview`. O procedimento específico de publicação e a eventual automação de CI/CD estão por documentar em `dev`. A referência a Vercel no README vem do modelo inicial do Next.js. [Configuração Next.js em `dev`](https://github.com/indiarodeia/ungubani-website/blob/fca9fc5/next.config.ts) · [URL e metadados em `dev`](https://github.com/indiarodeia/ungubani-website/blob/fca9fc5/lib/site-url.ts) · [README](../README.md)

### Trabalho de publicação disponível em `main`

- `b130c9b` acrescenta `npm run build:static` e um empacotador para upload em alojamento Hostinger. O build exporta HTML, CSS e JavaScript. O script prepara uma pasta e um ZIP com `.htaccess`, remove as galerias PT e EN da exportação e cria um redirecionamento fixo para PT. `STATIC_BASE_PATH` define o subdiretório público (por omissão, `/ungubani`) e `HOSTINGER_OUT` define o destino local do pacote. O script substitui o destino local e o ZIP existentes. Um carregador de imagens acrescenta o subdiretório aos caminhos dos recursos.
- `b143883` acrescenta os dicionários e as rotas FR, o seletor trilingue e a estrutura da página LSF em PT, EN e FR. No modo com servidor, `proxy.ts` encaminha `/` conforme o idioma do navegador. Na exportação estática aplica-se o redirecionamento fixo para PT. A indexação fica desativada por omissão e pode ser ativada com `NEXT_PUBLIC_ALLOW_INDEXING=true`. O formulário usa uma simulação no navegador. O empacotador ainda só remove as galerias PT e EN, pelo que a exclusão da galeria FR precisa de revisão.

Estes commits documentam a preparação do pacote. A publicação efetiva e o ambiente em produção estão por confirmar. Se a exportação estática for adotada, o fluxo a validar é gerar o pacote na branch que contém o script, conferir os ficheiros e carregar o conteúdo, incluindo `.htaccess`, para o diretório correspondente a `STATIC_BASE_PATH`. Antes de abrir a indexação, verifica o redirecionamento inicial, as rotas por idioma, as imagens, as URLs canónicas, o sitemap e o comportamento do contacto no destino. A publicação requer autorização. [Commit do pacote](https://github.com/indiarodeia/ungubani-website/commit/b130c9b) · [Commit LSF e FR](https://github.com/indiarodeia/ungubani-website/commit/b143883)

## Informação por confirmar

| Área | Informação necessária |
| --- | --- |
| Estratégia | Briefing aprovado, públicos prioritários, objetivos, mensagens-chave e ação de contacto principal. |
| Conteúdos e idiomas | Textos finais, terminologia das especialidades, revisão das traduções e confirmação de quais idiomas devem entrar no lançamento. |
| Marca e imagens | Referência de design aprovada, variantes finais do logótipo, regras de aplicação e imagem definitiva da página inicial. |
| Portefólio | Lista de obras autorizadas, informação de cada obra e direitos de utilização das imagens. |
| Contacto | Email e telefone públicos, indicação para o mapa, destino das mensagens e requisitos de privacidade aplicáveis ao formulário. |
| Publicação | Domínio canónico, alojamento e ambiente de pré-visualização, método de publicação, responsável e versão atualmente servida, se existir. |
