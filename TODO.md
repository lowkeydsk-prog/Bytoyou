# TODO — Buytou Black Friday

## Landing page Black Friday
- [x] A página inicial apresenta a Buytou como loja de antenas, kits, instalação e câmeras para todo Moçambique.
- [x] O hero mostra claramente “20% de desconto em kit + instalação”, CTA “Comprar agora” e countdown para o fim da campanha.
- [x] A página inclui uma grelha de ofertas com Kit Starlink, DStv, GOtv, câmeras e antena digital.
- [x] A página comunica entrega de 3 a 14 dias, pré-pagamento e cobertura nacional.
- [x] Cada família de produto apresenta subkits ou referências selecionáveis: Starlink Standard/Mini, DStv Explora/HD Single, GOtv Full Kit, câmeras Tapo C200/C320WS/C500 e antena UHF/VHF HD.
- [x] Todos os cartões do catálogo usam fotografias reais adequadas, com assets locais e cópias no storage Webdev.

## Seleção de produto e pedido
- [x] Ao escolher um produto, o cliente consegue alternar entre “Sem instalação” e “Com instalação”, com preços distintos.
- [x] A referência selecionada altera a fotografia, o preço, a opção de instalação e o slug enviado ao backend para validação do pedido.
- [x] O formulário recolhe nome, telefone, email, endereço e observações.
- [x] O resumo do pedido mostra produto, opção, desconto, total e prazo de entrega.
- [x] O fluxo mostra que o pagamento é pré-pagamento e não confirma a encomenda antes da confirmação do provedor.

## Conta, rastreio e pós-compra
- [x] Existe entrada visual para criar conta/login e acompanhar encomendas.
- [x] O cliente consegue consultar uma encomenda através de código de rastreio.
- [x] A interface contempla estados de pedido: aguardando pagamento, pago, em preparação, enviado, instalação agendada, concluído e cancelado.
- [x] O modelo de dados suporta fatura descarregável e envio automático por email depois do pagamento confirmado.

## Dashboard admin
- [x] Existe dashboard administrativo com métricas de vendas, encomendas pendentes, instalação e stock baixo.
- [x] Existe tabela de vendas com cliente, produto, valor, método, estado e código de rastreio.
- [x] Existe secção de stock com níveis por produto e alertas de reposição.
- [x] A autorização de admin usa `users.role` no backend.

## Backend e integração
- [x] O schema Drizzle inclui produtos, variantes, encomendas, itens, pagamentos, faturas e eventos de rastreio.
- [x] O manifesto `public/manus-routes.json` declara as rotas reais da aplicação.
- [x] O projeto mantém o servidor e a base de dados geridos ativos.
- [x] Checkout, webhook, geração de fatura/email e persistência real ficam com pontos de integração explícitos, sem guardar dados de cartão.

## Validação e entrega
- [x] O TypeScript passa em `pnpm check`.
- [x] O build do frontend/backend termina com sucesso.
- [x] O servidor é declarado através de `webdev.config` e responde no port 3000.
- [x] O projeto é salvo no canonical remote como checkpoint.

## Integrações externas pendentes
- [ ] Ligar um provedor de pagamento ao procedimento `orders.create`, com checkout server-side e webhook idempotente para mudar o pedido de `awaiting_payment` para `paid`.
- [ ] Gerar o PDF da fatura e enviá-lo por email apenas depois de o webhook confirmar o pagamento.
- [ ] Substituir os cartões demo do dashboard por queries admin reais para vendas, stock, instalações e atualização de estados.
- [ ] Criar/seedar os cinco produtos na tabela `products` e retirar o catálogo de fallback hardcoded.

## Catálogo e conteúdo institucional — concluído
- [x] Remover antena digital do catálogo frontend/backend.
- [x] Adicionar Kit ZAP com preço, stock e validação backend.
- [x] Adicionar categoria Acessórios com comandos, cabos, LNBs e kit de antena DStv.
- [x] Adicionar Router Mini e Router 3 como extras opcionais do Kit Starlink.
- [x] Validar extras no backend, calcular o total e guardar o resumo nas notas do pedido.
- [x] Criar páginas Contacto, Sobre nós, Política de devolução, Termos e Privacidade.
- [x] Atualizar footer, manifesto de rotas e documentação de assets.
