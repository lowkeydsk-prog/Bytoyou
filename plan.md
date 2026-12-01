# Plano — Buytou Black Friday

## Objetivo
Construir uma experiência de comércio eletrónico em português para a Buytou, focada em kits de conectividade e instalação em todo Moçambique. A primeira entrega é uma landing page Black Friday forte e funcional, com catálogo, opções de instalação, carrinho/pedido, rastreio e superfície inicial de administração preparada para ligação ao backend e base de dados.

## Escopo funcional
- Hero Black Friday com oferta principal: **20% de desconto em kit + instalação**.
- Contagem regressiva configurável para o fim da campanha.
- Grelha de ofertas: Kit Starlink, DStv, GOtv, câmeras de segurança e antena digital.
- Cada produto suporta opção “Com instalação” ou “Sem instalação”, com preços diferentes.
- Modal de pedido com nome, telefone, email, endereço em Moçambique, notas e opção de instalação.
- Resumo do pedido, pré-pagamento indicado e prazo de entrega de 3–14 dias.
- Área de rastreio por código de encomenda.
- Entrada visual para criar conta/login e acompanhar encomendas.
- Dashboard administrativo navegável com vendas, stock e estado das encomendas.
- Modelos de dados Drizzle para produtos, variantes, encomendas, itens, pagamentos, faturas e eventos de rastreio; procedimentos tRPC ficam prontos para substituir os dados demo.
- Fatura, envio automático de email e checkout real ficam explicitamente preparados como integrações do backend, sem simular confirmação de pagamento.

## Arquitetura
- Frontend: React + TypeScript + Tailwind, rotas Wouter.
- Backend: Express + tRPC.
- Persistência: MySQL gerido + Drizzle; schema aditivo e pronto para migração.
- Autenticação: preservar Manus OAuth do starter para contas e sessão; autorização de admin por `users.role`.
- Pagamento: módulo futuro de checkout e webhook; não guardar dados de cartão.
- Fatura/email: serviço de emissão PDF e provedor transacional a ligar no backend após pagamento confirmado.

## Estrutura de projeto
- `client/src/pages/Home.tsx`: landing, ofertas, modal de compra, rastreio e navegação.
- `client/src/pages/Admin.tsx`: dashboard de gestão.
- `client/src/components/ui/`: primitives existentes.
- `client/src/index.css`: tokens de marca, responsividade e estética.
- `drizzle/schema.ts`: tabelas de negócio e tipos.
- `server/db.ts`: queries de domínio a acrescentar.
- `server/routers.ts`: procedimentos públicos/protegidos a acrescentar.
- `public/manus-routes.json`: manifesto de rotas.

## Direção visual
### Estilos considerados
- **Terminal Solar editorial** (0.07): preto carvão, amarelo-lima, laranja queimado, tipografia condensada e composição assimétrica.
- **Telecom clean premium** (0.06): branco, azul elétrico e cartões com bastante espaço.
- **Marketplace tropical utilitário** (0.05): cores vivas, gradientes e linguagem promocional.

Escolha: **Terminal Solar editorial**.

### Design Movement
Uma mistura de editorial de campanha e interface de operação logística: o Black Friday parece uma edição limitada, enquanto os detalhes de entrega, stock e rastreio transmitem controlo e confiança.

### Core Principles
1. Oferta impossível de ignorar, sem sacrificar clareza.
2. Dados operacionais visíveis: preço, instalação, prazo e stock.
3. Conteúdo em blocos assimétricos para evitar uma página genérica.
4. Interações curtas e diretas, sempre com próximo passo evidente.

### Color Philosophy
Carvão profundo como base de confiança e contraste; amarelo-lima como assinatura proprietária da Buytou e sinal de ação; laranja queimado para urgência Black Friday; creme quente para que os blocos de informação sejam legíveis sem parecerem corporativos.

### Layout Paradigm
Navegação compacta e hero em duas colunas com painel de oferta; abaixo, uma faixa operacional horizontal, depois grelha de produtos em cartões assimétricos e um bloco de rastreio dividido entre instrução e formulário. O dashboard usa uma grelha de métricas e tabela de operação.

### Signature Elements
- Pílulas “BF 20%” com borda preta e fundo amarelo-lima.
- Etiquetas monoespaçadas de operação: `ENTREGA 3–14 DIAS`, `MOÇAMBIQUE`, `PRÉ-PAGAMENTO`.
- Motivo de linhas orbitais/ondas inspirado em sinal de antena.

### Interaction Philosophy
Selecionar instalação altera instantaneamente o preço e o texto de entrega. CTAs abrem o fluxo sem tirar o visitante do contexto. O rastreio responde com estados claros; o admin usa cores sem depender apenas delas.

### Animation
Entrada suave por blocos, hover com deslocamento mínimo, countdown com atualização discreta e microanimação de sinal no hero. Sem parallax pesado ou loops que distraiam do CTA.

### Typography System
`Arial Narrow`/fallback sans condensada para títulos e `ui-monospace` para dados operacionais. Corpo em system sans. Títulos grandes, compactos e em caixa alta; preços com números grandes e peso forte.

### Brand Essence
**Buytou torna conectividade e segurança acessíveis em Moçambique, entregando kits certos com instalação simples e acompanhamento claro.** Personalidade: direta, local, competente.

### Brand Voice
Direta e confiante, com frases curtas e benefício concreto. Exemplos: “Liga. Instala. Fica online.” e “Escolhe o kit. Nós tratamos do resto.”

### Wordmark & Logo
Wordmark “buytou” em minúsculas, pesado e levemente comprimido, acompanhado por um pequeno símbolo de duas ondas de sinal dentro de um quadrado arredondado.

### Signature Brand Color
Amarelo-lima `#D7F23B`.

## Limites conhecidos
A interface será entregue pronta para integração, mas checkout real, confirmação de pagamento, geração de PDF, email transacional, stock persistente e atualização de estados exigem procedimentos server-side e credenciais/provedor definidos. A UI não deve alegar que um pagamento ocorreu sem webhook confirmado.

## Atualização visual — versão premium minimalista

A direção visual implementada substitui a primeira exploração mais colorida por uma estética simples e internacional: paleta monocromática em branco, carvão e cinzas; barra Black Friday curta no topo; navegação com mais espaço; hero dividido entre mensagem e fotografia real do kit Starlink; cartões de produto com superfícies neutras, bordas finas e um único tratamento tipográfico. O objetivo é transmitir confiança, precisão e qualidade premium, reduzindo elementos decorativos e cores fortes.

Os assets Starlink usados e as respetivas fontes estão documentados em `assets-sources.md`.

## Atualização de catálogo — subkits e referências

O catálogo agora é hierárquico por família de produto. Cada família mantém uma lista de variantes com slug, preço sem instalação, custo de instalação, preço de referência, imagem e, quando aplicável, uma nota de referência. A seleção altera imediatamente o cartão, o preço e o resumo do pedido; o backend valida o slug específico de cada variante antes de criar a encomenda.

Foram adicionadas fotografias reais para Starlink Mini, DStv Explora, DStv HD Single, GOtv, três referências de câmeras de segurança e antena digital HD. Os caminhos de storage e fontes pesquisadas estão em `assets-sources.md`.

## Atualização final — catálogo e páginas institucionais

O catálogo frontend e o catálogo validado no backend foram alinhados: a antena digital foi removida, o Kit ZAP foi incluído e a família Acessórios passou a reunir comandos, cabos, LNBs e kit de antena DStv. O Kit Starlink permite selecionar Router Mini ou Router 3 como extra; o preço é calculado no frontend e validado/recalculado no backend, com o extra registado nas notas do pedido.

Foram criadas páginas institucionais reutilizáveis para `/contacto`, `/sobre-nos`, `/politica-de-devolucao`, `/termos` e `/privacidade`, com navegação comum, conteúdo em português e layout responsivo coerente com a loja.
