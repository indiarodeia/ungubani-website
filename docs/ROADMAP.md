# Roadmap do website Ungubani

`dev` é a branch de integração. A fase atual está em `feature/project-portfolio`, com base em `fe54158`, o estado verificado do PR #1. Os estados indicam a branch em que o trabalho está disponível. [Contexto do projeto](PROJECT_CONTEXT.md#referência-e-colaboração)

## Estado de implementação

| Área | Estado | Evidência |
| --- | --- | --- |
| Página LSF, francês e exportação estática | Em revisão no PR #1 | O PR leva a base trilingue e o empacotamento para `dev`. A correção `fe54158` exclui as galerias de todos os idiomas exportados. |
| Homepage e Quem Somos | Revisão editorial implementada na branch de trabalho | Textos PT, EN e FR com especialidades e conteúdo sustentado pelo projeto confirmado. A direção artística da homepage aguarda referências. |
| Portefólio e ficha de projeto | Implementado na branch de trabalho | A listagem e a ficha trilingue apresentam Prime Infinity Residences. Os restantes projetos ficam em rascunho editorial. |
| Contactos e mapa | Parcial | Na base do PR, o formulário simula a submissão. Email, telefone, mapa e entrega de mensagens aguardam confirmação. |
| Documentação de continuidade | Atualizada | Contexto, auditoria editorial, decisões de publicação e materiais em falta registados. |

## Próximas tarefas

| Prioridade | Tarefa | Estado e condição de conclusão |
| --- | --- | --- |
| Alta | Definir a direção artística da homepage | A aguardar análise de referências, fotografia própria e decisões de mensagem e composição. |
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
