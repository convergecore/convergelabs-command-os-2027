# AI Handoff — ConvergeLABS Command OS 2027

## Visão do produto

O ConvergeLABS Command OS 2027 é um protótipo de Business Intelligence e controlo operacional para o workspace inicial **RealHype**. Reúne num único painel a leitura de vendas por conversa, expedição, stock, growth, inteligência de negócio e administração.

Este projeto Next.js é paralelo ao Streamlit existente. Não o substitui, não o importa e não deve modificá-lo nesta fase.

## Stack

- Next.js 16 com App Router;
- React 19 e TypeScript;
- Tailwind CSS 4;
- shadcn/ui sobre Base UI;
- lucide-react;
- Recharts;
- TanStack Table;
- deploy previsto na Vercel, sem serviços externos nem variáveis de ambiente.

## Páginas e superfícies existentes

Existe uma única rota pública, `/`. A aplicação funciona como uma shell client-side e troca entre sete superfícies pela sidebar, sem alterar a URL:

- **Pulse:** War Room, brief heurístico, sinais, funil, lucro e semáforo de escala;
- **Sell:** filas SDR, temperatura de leads e drafts simulados;
- **Ship:** pipeline CTT, validação de morada, tracking e risco simulados;
- **Stock:** inventário, days of stock, capital parado e decisão por SKU;
- **Growth:** custo por conversa/pedido, ROAS e falsos positivos;
- **Intel:** briefing narrativo, Pareto, forecast, heatmap e lucro por SKU;
- **Admin:** workspace, roles, audit log, event log e saúde do sistema simulados.

Também existem uma Command Palette e um painel lateral “AI Layer”; ambos operam apenas sobre conteúdo local mockado.

## Estado mockado

- Workspace demonstrado: **RealHype**.
- O dataset fixo está em `src/lib/mock-data.ts`.
- Leads, pedidos, SKUs, campanhas, utilizadores, auditoria, eventos, tracking e métricas são fictícios.
- Não existe Neon, outra base de dados, API própria, autenticação real ou persistência.
- Não existem integrações com Instagram, CTT ou modelos de IA.
- Interações e mudanças de estado vivem apenas no browser e desaparecem ao recarregar.
- Ações operacionais não enviam mensagens, não criam pedidos reais, não geram etiquetas e não alteram sistemas externos.
- O deploy não precisa de `.env` nem de variáveis configuradas na Vercel.

## Segurança aplicada ao prototype

- Arquivos locais de ambiente estão ignorados pelo Git.
- Nenhuma credencial é necessária ou deve ser adicionada nesta sprint.
- O header identificador do framework está desativado.
- Headers básicos bloqueiam framing, MIME sniffing, envio de referrer e acesso a câmara, microfone e geolocalização.
- Metadados solicitam aos motores de busca que não indexem nem sigam o prototype.
- A faixa visível “PROTOTYPE 2027” identifica que os dados e integrações são simulados.

`noindex` não é controlo de acesso. Um deploy Vercel continuará acessível a qualquer pessoa que conheça ou descubra a URL.

## Vulnerabilidades e limitações atuais

- **Sem autenticação:** não existe identidade de utilizador, sessão ou logout.
- **Sem autorização/RBAC real:** as roles exibidas em Admin são apenas demonstração; nenhuma permissão é aplicada no servidor.
- **Sem isolamento de tenant:** há um único workspace mockado e nenhum limite de acesso entre organizações.
- **Dados no bundle do browser:** todo o conteúdo mock pode ser inspecionado pelo cliente. Nunca adicionar dados pessoais ou comerciais reais ao mock.
- **Sem validação server-side:** botões e regras de negócio são apenas UI; uma futura mutação não pode confiar no estado do browser.
- **Sem persistência ou garantias transacionais:** não há integridade, idempotência, concorrência, backups ou recuperação.
- **Auditoria simulada:** logs e eventos exibidos não provam ações reais e não são evidência de segurança.
- **Sem proteção de abuso em APIs:** ainda não existem APIs, rate limiting, proteção CSRF para mutações ou monitorização de tráfego.
- **Hardening parcial:** não foi definida uma Content Security Policy completa; ela deve ser projetada e testada antes de produção.

## Riscos antes de produção

O prototype não deve receber dados reais nem ser tratado como sistema operacional. Antes de produção, os principais riscos são acesso público indevido, fuga de dados por bundles/logs, elevação de privilégio, acesso cruzado entre workspaces, mutações não autorizadas, stock negativo por concorrência, duplicação de pedidos/webhooks e dependência de integrações externas sem verificação de assinatura ou idempotência.

Também será necessário definir retenção e minimização de dados, base legal e direitos dos titulares, gestão de incidentes, backups testados, observabilidade, atualização de dependências e políticas de acesso aos ambientes de preview e produção.

## Roadmap

1. Validar paridade visual, vocabulário, KPIs e fluxos com stakeholders usando somente mocks.
2. Definir modelo de identidade, workspaces, membership e matriz RBAC.
3. Implementar Auth e autorização server-side antes de expor qualquer dado persistido.
4. Modelar Neon, migrações aditivas e acesso server-only; iniciar em modo read-only.
5. Adicionar mutações transacionais, idempotentes e auditáveis para leads, pedidos e stock.
6. Integrar CTT e Instagram somente por APIs oficiais, com credenciais server-side e webhooks verificados.
7. Adicionar IA real apenas com política de dados, consentimento, guardrails, avaliação e aprovação humana onde necessário.
8. Executar Next.js e Streamlit em paralelo, comparar resultados e fazer cutover gradual somente após aceite.

## Próximos passos para Auth e RBAC

1. Escolher um provedor de identidade compatível com Next.js e Vercel.
2. Definir entidades `User`, `Workspace`, `Membership`, `Role` e permissões explícitas por ação.
3. Estabelecer ao menos roles de administração, partner e SDR, com privilégio mínimo.
4. Proteger páginas, Server Actions e Route Handlers no servidor; esconder botões na UI é apenas uma ajuda visual.
5. Vincular todas as consultas e mutações ao workspace autorizado derivado da sessão, nunca de um identificador confiado do browser.
6. Registar alterações sensíveis num audit log imutável, sem tokens nem dados pessoais desnecessários.
7. Separar ambientes de preview e produção e proteger previews que venham a usar dados não públicos.
8. Criar testes de negação de acesso, acesso cruzado entre tenants e elevação de privilégio.

## Próximos passos para Neon

1. Desenhar o schema e as políticas de retenção antes de criar a base.
2. Criar projetos/branches separados por ambiente, com credenciais de menor privilégio.
3. Manter a connection string somente em variáveis protegidas da Vercel e apenas em código server-only.
4. Nunca usar prefixos públicos de ambiente para credenciais e nunca expor a ligação em componentes Client, logs ou respostas HTTP.
5. Usar migrações versionadas e aditivas, backups e restore testado.
6. Começar por repositórios tipados read-only que substituam gradualmente `src/lib/mock-data.ts`.
7. Implementar transações e constraints para invariantes, incluindo impedir stock negativo.
8. Adicionar pooling adequado ao ambiente serverless, timeouts, observabilidade e rotação de credenciais.

Nenhuma destas ligações deve ser iniciada nesta sprint.

## Critério de saída desta sprint

O repositório está pronto para deploy mock quando `npm run lint` e `npm run build` passam, a auditoria não encontra credenciais, a documentação deixa claras as limitações, e a Vercel pode detetar o projeto Next.js sem configuração ou secrets adicionais.
