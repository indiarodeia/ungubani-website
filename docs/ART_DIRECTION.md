# Ungubani · Direção artística V2

## Diretrizes do briefing

A direção **High-end Architectural Editorial** combina a linguagem de um atelier de arquitetura com a presença institucional de uma construtora. A escala da tipografia, a geometria da grelha e o enquadramento de cada imagem dão personalidade à composição. O logótipo da Ungubani é a assinatura da marca.

A primeira iteração abrange a fundação visual, a navegação e o hero da homepage. Preserva PT, EN e FR, o catálogo de projetos confirmados e a exportação estática para Hostinger. A revisão das páginas seguintes depende da avaliação visual desta proposta.

### Referências consultadas

| Referência | Critério a aplicar na Ungubani |
| --- | --- |
| [Mota-Engil](https://www.mota-engil.com/) | Equilibrar comunicação institucional, projetos, sustentabilidade, inovação e pessoas. Usar estes temas como referência editorial. |
| [Atelier Verrone](https://www.framer.com/marketplace/templates/verrone/), [Detal](https://www.framer.com/marketplace/templates/detal/) e [Arris](https://www.framer.com/marketplace/templates/arris/) | Dar escala à imagem arquitetónica, construir hierarquia com tipografia e ligar os materiais às escolhas de cada projeto. |
| [STRUKT](https://www.framer.com/marketplace/templates/strukt/), [Modu](https://www.framer.com/marketplace/templates/modu/), [Cordon](https://www.framer.com/marketplace/templates/cordon/) e [Dunmore](https://www.framer.com/marketplace/templates/dunmore/) | Observar a clareza da navegação, a apresentação do processo e a organização de dados técnicos em páginas de construção. |
| [Construction Désourdy](https://locomotive.ca/en/work/desourdy) | Dar espaço a imagens e conteúdo sobre o ofício. Usar movimento contido e coerente com a leitura. |

As referências informam decisões de escala, enquadramento, ritmo e hierarquia. A solução da Ungubani usa composição, tipografia e recursos próprios. [Framer Marketplace](https://www.framer.com/marketplace/templates/categories/construction/)

## Proposta experimental implementada

### Tipografia e grelha

Instrument Serif dá escala ao discurso editorial. Manrope serve navegação, texto corrido e informação técnica. As fontes são carregadas pelo Next.js e expostas em duas variáveis. Os componentes usam `--font-family-editorial` e `--font-family-ui`. A substituição de famílias pode ser feita no layout sem editar cada componente.

| Nível | Referência em desktop |
| --- | --- |
| H1 | 88–112 px |
| H2 | 56–72 px |
| H3 | 28–36 px |
| Introdução | 22–26 px |
| Corpo | 16–18 px |
| Navegação | 14 px |
| Eyebrows e legendas | 12 px |

Os títulos, a introdução e o corpo usam `clamp()` com um mínimo adaptado a ecrãs estreitos. A grelha editorial tem doze colunas em desktop e quatro em mobile, com margens e intervalos fluidos. O hero distribui texto e imagem em cinco e sete colunas no desktop. Em mobile, os dois blocos ocupam a largura disponível. As divisórias são finas e os cantos das novas superfícies são retos. [Tokens e grelha](../app/globals.css)

### Cor

| Token | Valor | Aplicação |
| --- | --- | --- |
| Atlantic | `#142B43` | Cor primária, controlos e ênfase editorial. |
| Steel | `#416E95` | Acentos, foco e linhas de referência. |
| Concrete | `#E4E6E7` | Superfícies secundárias. |
| Paper | `#F7F7F5` | Fundo de leitura e texto sobre Atlantic. |
| Ink | `#202326` | Texto principal. |

### Navegação e hero

- O cabeçalho usa a margem editorial do hero. O logótipo leva ao início. Empresa, Serviços, Tecnologia LSF, Projetos e Contactos apontam para destinos existentes. Serviços liga à secção da homepage. O seletor de idiomas conserva a rota equivalente. Em mobile, os links e os idiomas ficam num painel com foco gerido e fecho por teclado.
- O hero usa as duas frases do briefing, com a segunda em itálico. A fotografia ou o render pertence a um projeto identificado e recebe uma legenda quando é uma representação ilustrativa. Nesta fase, o Prime Infinity Residences ocupa o plano principal de imagem e a identificação liga à ficha já existente.
- O hero usa uma variante WebP do render existente. A imagem tem espaço reservado e prioridade alta de carregamento. O texto e a imagem aparecem sem animação de opacidade. O movimento de entrada está limitado à linha do eyebrow e aos CTAs e respeita `prefers-reduced-motion`.

### Validação local da iteração

O hero foi verificado em PT, EN e FR entre 320 e 1440 px. O menu mobile fechou com `Escape` e devolveu o foco ao botão. A troca de idioma levou à rota equivalente e fechou o painel. O modo de movimento reduzido desativou a animação de entrada. Os builds Next.js e Hostinger passaram, com as 18 páginas públicas e a variante WebP incluídas no ZIP. O lint manteve um aviso já existente em `Reveal`.

## Pontos a validar

- A iteração 01 definiu a composição do hero e a navegação. A iteração 02 preserva Instrument Serif, Manrope e a paleta aprovada para esta fase.
- Validar a proporção da fotografia vertical e a leitura em desktop e mobile das novas secções Quem Somos e Serviços.
- Recolher fotografias próprias autorizadas da equipa, formação e obras. Confirmar autoria e direitos de utilização dos renders. Identificar imagens ilustrativas de forma visível.
- Definir o lugar da página de Sustentabilidade na navegação quando houver conteúdo aprovado e rota disponível. Preparar um destaque editorial para a tecnologia LSF com evidência técnica.

## Iteração 02 · Quem Somos e Serviços

As duas secções adotam as margens, intervalos e grelha de doze colunas do hero. Os H2 usam a escala editorial fluida como base, mantendo a hierarquia acima do corpo de texto. Esta grelha fica como referência para as secções a redesenhar em fases futuras.

No Quem Somos, a fotografia vertical ocupa cinco colunas à esquerda e a apresentação institucional fica à direita. O enquadramento de 4:5 assinala a fotografia de formação em obra que falta receber. Para integrar o material autorizado, a secção aceita uma imagem com texto alternativo e legenda opcional.

Nos Serviços, o cabeçalho tem espaço próprio acima da lista numerada e da imagem. A lista apresenta os seis serviços em PT, EN e FR. As setas percorrem as opções com teclado. A imagem correspondente muda ao selecionar ou passar com o rato e a transição é desativada com movimento reduzido.

### Imagens provisórias dos Serviços

Foram geradas com a ferramenta integrada ImageGen e otimizadas em WebP em `public/images/services/`. Cada painel apresenta uma legenda localizada de imagem ilustrativa. As maquetes representam conceitos e materiais de construção.

<details>
<summary>Prompts de geração</summary>

Combinar o bloco comum com o assunto de cada imagem.

```text
Use case: stylized-concept. Asset type: illustrative service visual for a high-end architecture editorial website. Landscape 3:2 composition. {subject} Art direction: physically plausible editorial photography of a detailed industrial design maquette or material sample, at a 3/4 oblique angle, centred and filling about 80% of the image. A continuous matte warm concrete-grey studio background and base, soft side-lit shadows, subtle depth, and a restrained palette of real concrete and steel with a quiet graphite or Atlantic blue accent. Precise geometry, highly legible large shapes, authentic material texture. One subject only, with a little breathing room on every side. No text, logos, diagrams, annotations, people, photographs of real sites, decorative frames, collage, or watermarks.
```

- `construcao-civil.webp` — A contemporary two-storey building cutaway model with pale precast concrete, precise slabs, a timber screen, and a deliberate open corner exposing room volumes. An unbuilt architecture maquette floating slightly on its plinth, without landscape or people.
- `obras-publicas.webp` — A single sectional civil-engineering maquette of an elevated road span with two concrete piers, a clean deck, and exposed aggregate beneath the foundation. Show the infrastructure as a compact stand-alone model, without vehicles, water, traffic markings or landscape.
- `lsf.webp` — A single architectural maquette of a light steel framing wall and roof junction, made of slender galvanized C-section steel studs, aligned tracks and a clearly defined window opening. The repeated fine framing members and precise connections dominate the image. No finished wall.
- `betao-celular.webp` — A tactile wall assembly of light autoclaved aerated concrete blocks laid in a staggered bond, with one separate block in front turned to expose fine porous texture. Clean architectural sample, emphatically solid blocks without hollow cores.
- `projecao-espumas.webp` — An architectural wall cutaway sample, with a thin matte blue steel support frame, a pale rough-textured layer of sprayed insulation foam and a single detached neutral lining panel. Let the foam fill and texture be the main subject. No tools, application instructions or people.
- `impermeabilizacoes.webp` — A single flat-roof material cutaway sitting on a small concrete substrate, with a charcoal waterproofing sheet pulled neatly around the corner and a short portion curling upward to reveal the layered joint. Clean professional architectural sample without water imagery.

</details>

## Experiência futura do processo construtivo

Estudar uma animação por scroll baseada numa moradia do Prime Infinity Residences. As cinco etapas são esboço arquitetónico, desenho técnico, estrutura LSF, isolamento e revestimentos, e resultado arquitetónico. A moradia, a escala, a perspetiva e a posição da câmara devem permanecer consistentes. A hipótese técnica combina WebP, Canvas e GSAP ScrollTrigger. A representação depende de plantas, desenhos LSF, detalhes de envolvente e renders validados. [Roadmap](ROADMAP.md)
