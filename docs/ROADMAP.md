# Roadmap do website Ungubani

`dev` é a branch de integração. O Redesign V2 está na branch local `design/creative-direction-v2`. Parte do commit `7d57475` da fase de portefólio, que inclui `fe54158` do PR #1. [Contexto do projeto](PROJECT_CONTEXT.md#referência-e-colaboração) · [Direção artística V2](ART_DIRECTION.md)

## Estado de implementação

| Área | Estado | Evidência |
| --- | --- | --- |
| Página LSF, francês e exportação estática | Em revisão no PR #1 | O PR leva a base trilingue e o empacotamento para `dev`. A correção `fe54158` exclui as galerias de todos os idiomas exportados. |
| Redesign V2 | Iteração 02 em revisão visual | O hero e a navegação da iteração 01 orientam as novas secções Quem Somos e Serviços. |
| Homepage e Quem Somos | Revisão editorial implementada na branch de trabalho | Textos PT, EN e FR com especialidades e conteúdo sustentado pelo projeto confirmado. A direção artística da homepage aguarda referências. |
| Portefólio e ficha de projeto | Implementado na branch de trabalho | A listagem e a ficha trilingue apresentam Prime Infinity Residences. Os restantes projetos ficam em rascunho editorial. |
| Contactos e mapa | Parcial | Na base do PR, o formulário simula a submissão. Email, telefone, mapa e entrega de mensagens aguardam confirmação. |
| Documentação de continuidade | Atualizada | Contexto, auditoria editorial, decisões de publicação e materiais em falta registados. |

## Próximas tarefas

| Prioridade | Tarefa | Estado e condição de conclusão |
| --- | --- | --- |
| Alta | Validar o Quem Somos e os Serviços da homepage | A aguardar feedback local sobre a composição, a lista interativa e as imagens provisórias. |
| Alta | Integrar fotografia de formação em obra | A aguardar fotografia vertical autorizada e texto alternativo baseado na fotografia escolhida. |
| Alta a seguir | Redesenhar o resto da homepage e a página Quem Somos | A aguardar a avaliação da iteração 02 e a seleção de fotografia própria da equipa e das obras. |
| Média | Desenvolver Sustentabilidade e dar destaque à tecnologia LSF | A aguardar documentação e conteúdo aprovados. Ligar Sustentabilidade à navegação após criação da rota. |
| Média | Aplicar a V2 ao portefólio e à ficha Prime Infinity Residences | A estrutura reutilizável e a ficha trilingue já existem. A revisão passa a usar o sistema visual validado quando estiver aprovado. |
| Exploração | Testar uma animação do processo construtivo por scroll | A aguardar materiais técnicos e renders com a mesma geometria e câmara. Explorar WebP, Canvas e GSAP ScrollTrigger. |
| Alta | Rever os dois commits de `main` para integração em `dev` | Em revisão no [PR #1](https://github.com/indiarodeia/ungubani-website/pull/1), de `docs/dev-integration` para `dev`. A exclusão de `preview` no pacote passou a abranger todos os diretórios exportados, incluindo FR e futuros idiomas. Merge e validação final em `dev` pendentes. |
| Alta | Confirmar domínio, alojamento e modelo de execução | A confirmar. Identificar destino, versão servida, forma de pré-visualizar e publicar, URL canónica e responsável pela publicação. Esta escolha orienta a integração do formulário. |
| Alta | Completar os contactos e a entrega de mensagens | A aguardar contactos públicos, destino das mensagens e decisão sobre alojamento. Validar envio real e tratamento de erros sem escrever dados pessoais no log, ou aprovar um canal de contacto alternativo. Confirmar se o mapa faz parte do lançamento. |
| Média | Completar Quem Somos | A aguardar história, equipa, fotografias e evidência para afirmações sobre métodos, alvará e certificações. |
| Média | Completar Prime Infinity Residences | A aguardar outros renders ou fotografias autorizados, créditos e estado de obra validado. |
| Média | Preparar as quatro fichas em rascunho | A aguardar dados técnicos, papel da Ungubani, autoria, estado e imagens de Regatos Infinity, Moradia na Ribeirinha, Gaming Hub e Ampliação de moradia unifamiliar com piscina. [Materiais por página](PROJECT_CONTEXT.md#materiais-por-página) |
| Média | Fechar conteúdos e revisão por idioma | A aguardar textos aprovados. Rever terminologia, metadados, navegação, 404 e acessibilidade nos idiomas escolhidos. Confirmar a estrutura e os conteúdos da página LSF se entrar no lançamento. |
| Alta antes da publicação | Validar a versão candidata | A validar quando houver conteúdos e destino aprovados. Conferir navegação móvel e por teclado, idiomas, contactos, SEO, imagens e caminhos sob o subdiretório do pacote estático. |
| Alta antes da publicação | Autorizar e verificar a publicação | A aguardar destino, validação e autorização. Registar a versão publicada e verificar no destino o redirecionamento, as páginas, o contacto e as definições de indexação. |

Ao retomar uma tarefa, atualiza o estado e acrescenta a evidência disponível, como um commit, um PR ou a referência partilhável de uma decisão aprovada. [Contexto e informação em falta](PROJECT_CONTEXT.md#informação-por-confirmar)
