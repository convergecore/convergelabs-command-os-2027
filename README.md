# ConvergeLABS Command OS 2027

**Business Intelligence & Operations Control Center** para o workspace inicial **RealHype** — Direct Commerce, Instagram Sales e CTT Portugal.

Este repositório é um protótipo Next.js paralelo ao dashboard Streamlit existente. Não substitui, importa ou modifica o projeto anterior.

> [!IMPORTANT]
> Todos os dados, nomes, pedidos, leads, trackings, campanhas, users, eventos e respostas do AI Layer são fictícios. Não existe autenticação real nem ligação ao Neon, Instagram, CTT ou a qualquer modelo de IA. Nunca use dados reais neste deploy.

O handoff técnico, riscos e roadmap estão em [`docs/AI_HANDOFF_CONVERGELABS_COMMAND_OS_2027.md`](docs/AI_HANDOFF_CONVERGELABS_COMMAND_OS_2027.md).

## Stack

- Next.js 16 com App Router
- React 19 e TypeScript
- Tailwind CSS 4
- shadcn/ui (Base UI)
- lucide-react
- Recharts
- TanStack Table

## Como correr localmente

Requisitos: Node.js 24 LTS e npm.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Atalhos e interações:

- `Ctrl+K` ou `Cmd+K`: abre a Command Palette;
- botão com ícone de bot: abre o ConvergeLABS AI Layer;
- sidebar: alterna entre Pulse, Sell, Ship, Stock, Growth, Intel e Admin;
- ações operacionais exibem somente feedback local simulado.

## Validação

```bash
npm run lint
npm run build
```

## Deploy na Vercel

1. Publique este diretório num repositório Git independente.
2. Na Vercel, escolha **Add New → Project** e importe o repositório.
3. A Vercel deteta Next.js automaticamente; mantenha o preset **Next.js**, build command `npm run build` e output automático. Não é necessário um `vercel.json` nesta fase.
4. Não configure variáveis de ambiente nesta sprint; o protótipo não usa secrets.
5. Faça o deploy e valide as sete superfícies em desktop e mobile.

## Visão do produto

- **Pulse:** War Room, AI Brief heurístico, sinais, funil, lucro e semáforo de escala.
- **Sell:** filas SDR, temperatura explicável e drafts que exigem aprovação humana.
- **Ship:** pipeline CTT, validação de morada, tracking e score de risco mockados.
- **Stock:** inventário, days of stock, capital parado e decisão por SKU.
- **Growth:** custo por conversa/pedido, ROAS real e deteção de falso positivo.
- **Intel:** briefing narrativo, Pareto, forecast, heatmap e lucro real por SKU.
- **Admin:** workspace, roles, audit/event logs e system health simulados.

## Próximo passo: conectar Neon com segurança

Esta sprint não inclui essa ligação. A fase seguinte deve:

1. definir o modelo de dados e migrações aditivas, sem apagar dados existentes;
2. usar uma camada server-only no App Router para acesso ao banco;
3. guardar a connection string apenas em variáveis protegidas da Vercel;
4. implementar autenticação e RBAC no servidor antes de qualquer mutação;
5. validar transações de inventário para impedir stock negativo;
6. substituir os exports de `src/lib/mock-data.ts` por repositórios tipados, mantendo estados vazios/erro/loading.

Nunca expor credenciais em componentes Client, `NEXT_PUBLIC_*`, logs, commits ou payloads do browser.

## Roadmap de migração do Streamlit

1. **Paridade visual e de informação:** validar vocabulário, KPIs e fluxos com o prototype.
2. **Read-only:** ligar Next.js ao Neon para consultas, mantendo Streamlit como sistema operacional.
3. **Auth e RBAC:** migrar login e permissões partner/sdr para uma camada server-side profissional.
4. **Mutações seguras:** leads, pedidos e movimentos de stock com auditoria e idempotência.
5. **Integrações oficiais:** CTT e Instagram apenas por APIs autorizadas; nunca scraping.
6. **Cutover gradual:** executar os dois produtos em paralelo, comparar resultados e desligar o Streamlit somente após aceite.

## Limitações atuais

- estado mantido apenas no browser durante a sessão;
- sem autenticação real;
- sem API, base de dados ou persistência;
- gráficos e cálculos usam um dataset fixo e fictício;
- botões de enviar, criar pedido, etiqueta e exportação não produzem efeitos externos;
- AI Layer é um conjunto transparente de respostas mockadas.

## Estrutura

```text
src/
├── app/
├── components/
│   ├── ui/
│   ├── app-shell.tsx
│   ├── sidebar.tsx
│   ├── topbar.tsx
│   ├── command-palette.tsx
│   └── ai-layer.tsx
├── features/
│   ├── pulse/
│   ├── sell/
│   ├── ship/
│   ├── stock/
│   ├── growth/
│   ├── intel/
│   └── admin/
└── lib/
    ├── mock-data.ts
    ├── calculations.ts
    ├── format.ts
    └── types.ts
```
