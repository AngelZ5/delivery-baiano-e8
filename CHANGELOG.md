# Changelog

## v1.1.0 - 13/12/2026

### Adicionado
- GET /saude: a versão no ar e se o banco responde (teste de fumaça)
- npm run backup e npm run restaurar: cópia do banco e teste de restauração
- Usuários e pedidos gravando no Supabase (usuarioPgRepository e pedidoPgRepository)
- DELETE /auth/conta: o cliente exclui a própria conta (LGPD)
- Testes da API em tests/api.test.js (npm test)

### Corrigido
- A API não ligava: app.use(auditar) vinha antes do app existir
- db/supabase.sql: o status 'em preparo' estava quebrado em duas linhas e o banco recusava
- src/testar-banco.js com o código repetido (erro de sintaxe)
- O cadastro agora exige e grava o aceite do aviso de privacidade
- src/rotas/pedidos.js sem o código antigo que tinha sobrado

### Alterado
- backups/ e nginx/certs/ fora do Git; backups/ fora da imagem do Docker (LGPD)

## v1.0.0 - 10/12/2026

- Publicação com Docker: API e Nginx com HTTPS
- Preços do cardápio corrigidos para bater com o cardápio do site

## Sprint 4 - Publicação e integrações

- Dockerfile da API e compose com Nginx na frente (HTTPS autoassinado)
- Conexão com o banco no Supabase (`db.js` e `db/supabase.sql`)
- Relatório de pedidos em CSV para a admin
- Auditoria de acessos

## Sprint 3 - Pedido seguro

- Login com senha protegida (bcrypt), token JWT e perfis (cliente, cozinha, admin)
- Pedidos com dono: cliente só vê os próprios, cozinha vê a fila
- Consentimento de privacidade no cadastro e página `privacidade.html`
- Exclusão da conta com anonimização dos dados (LGPD)
- Validação de entrada com erros 400/401/403 claros

## Sprint 2 - Pedido completo

- Pedido com itens, taxas de entrega por bairro, pedido mínimo e horário de funcionamento
- Cupom PRIMEIRA10 (10% na primeira compra)
- Pedidos gravados em arquivo (`data/pedidos.json`)
- Cardápio lido de planilha CSV (`src/dados/cardapio.csv`)

## Sprint 1 - Cardápio no ar

- Página do cardápio e formulário de pedido (`public/`)
- Classes `Produto`, `ItemPedido` e `Pedido` com regras de negócio
- API de produtos (`GET /produtos`)
