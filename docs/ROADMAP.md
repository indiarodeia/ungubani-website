# Roadmap do website Ungubani

`dev` é a branch de integração. O Redesign V2 está na branch local `design/creative-direction-v2`. [Contexto do projeto](PROJECT_CONTEXT.md#referência-e-colaboração) · [Direção artística V2](ART_DIRECTION.md) · [Passagem de contexto](HANDOFF.md)

## Estado de implementação (30 nov 2026)

| Área | Estado |
| --- | --- |
| Página LSF, francês e exportação estática | Em revisão no PR #1 |
| Homepage V2 | Implementada: hero, Quem Somos, Serviços, LSF, projeto em destaque, Sustentabilidade, CTA |
| Quem Somos | V2 implementada com fotos reais da formação |
| Projetos e ficha Prime Infinity | V2 implementada |
| Sustentabilidade | Página nova em PT, EN e FR, ligada à navegação e ao sitemap |
| Contactos | V2 implementada. Formulário pronto para endpoint, sem sucesso simulado |
| Tom de voz | Formal, sem "você", nos três idiomas |
| Página LSF | Funcional, ainda com o estilo anterior |

## Próximas tarefas

| Prioridade | Tarefa | Condição de conclusão |
| --- | --- | --- |
| Alta | Rever visualmente a V2 completa | Feedback da India sobre Quem Somos, Projetos e Contactos. |
| Alta | Entrega das mensagens do formulário | Decidir handler PHP no Hostinger ou serviço externo, definir email de destino, configurar `NEXT_PUBLIC_CONTACT_ENDPOINT` e testar envio real. |
| Alta | Contactos públicos e domínio | Email, telefone, morada, mapa e URL canónica confirmados pelo cliente. |
| Alta | Aplicar a V2 à página LSF | Mesmo sistema de hero, secções numeradas e CTA. |
| Média | Validar conteúdos | Factos do Prime Infinity, autorização das fotos, textos por idioma. |
| Média | Preparar as quatro fichas em rascunho | Dados e imagens autorizados de Regatos Infinity, Moradia na Ribeirinha, Gaming Hub e Ampliação com piscina. |
| Exploração | Animação do processo construtivo por scroll | Renders com a mesma câmara. Explorar WebP, Canvas e GSAP ScrollTrigger. |
| Média | Integrar a V2 em `dev` | Push e PR só com autorização. |
| Alta antes da publicação | Validar e publicar | Navegação, idiomas, SEO, acessibilidade e caminhos no pacote estático. Publicação só com autorização. |
