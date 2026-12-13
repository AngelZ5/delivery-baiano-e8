# Plano de validação - Delivery Baiano (equipe e8)

## 1. Como a equipe valida
- Verificação: o `npm test` confere se o código faz o que foi especificado.
- Validação: cada requisito abaixo é conferido do jeito que a Dona Ju
  e os clientes vão usar o sistema.
- Rodado em: 13/12/2026, por: Angel Santana (npm run api local + GETs/POSTs reais)

## 2. Matriz de rastreabilidade

| ID | Requisito | Tipo | Critério de aceite | Como conferir | Resultado | Issue |
|---|---|---|---|---|---|---|
| RQ01 | O cardápio mostra cada prato com nome, descrição e preço em reais | funcional | Dado o cardápio publicado, Quando abro GET /produtos, Então cada prato ativo vem com id, nome e preço em centavos inteiros (Acarajé = 2500) | curl /produtos | passou - 6 ativos, Acarajé preco=2500 | |
| RQ02 | Prato esgotado aparece como esgotado e não entra no pedido | funcional | Dado o Bobó de camarão sem estoque hoje, Quando tento pedir 1 unidade, Então a API responde 400 "sem estoque" e o prato não aparece na lista de ativos | POST /pedidos com {"id":4,"qtd":1} + GET /produtos | passou - 400 "sem estoque para 1", fora da lista | |
| RQ03 | Só entrega nos bairros atendidos, cada um com a sua taxa | funcional | Dado um cliente logado às 12h com itens suficientes, Quando pede para "Liberdade", Então responde 400 "não entregamos"; para a Barra, o total inclui R$ 6,00 de taxa | POST /pedidos bairro Liberdade e bairro Barra | passou - Liberdade 400; Barra total=5600 (5000+600) | |
| RQ04 | Pedido fora do horário das 11h às 22h é recusado com mensagem | funcional | Dado um pedido válido, Quando hora = 23, Então responde 400 "pedidos só das 11h às 22h" | POST /pedidos com "hora":23 | passou - 400 com a mensagem | |
| RQ05 | Total = itens, menos o desconto, mais a taxa do bairro | funcional | Dado 2 Acarajés (R$ 25,00) e 1 Cocada (R$ 7,00) para a Barra, Então subtotal 5700, taxa 600, total 6300 centavos | POST /pedidos e conferir o JSON de resposta | passou - subtotal=5700, total=6300 | |
| RQ06 | Pedido com menos de R$ 30,00 em itens é recusado (sem contar a taxa) | funcional | Dado um cliente logado, no horário, Quando ele pede só 1 Cocada (R$ 7,00) para a Barra, Então a API responde 400 com "abaixo do mínimo" e o pedido não é gravado | npm test e um POST /pedidos com [{"id":6,"qtd":1}] e o token de cliente | passou - 400 "abaixo do mínimo de R$ 30,00 em itens" | |
| RQ07a | PRIMEIRA10 dá 10% nos itens na primeira compra | funcional | Dado um cliente na primeira compra com cupom PRIMEIRA10 e subtotal R$ 60,00, Então o desconto é R$ 6,00 | POST /pedidos com "cupom":"PRIMEIRA10" | falhou - total=6600, desconto zero: o validarPedido descarta "cupom" e "primeiraCompra" do corpo | a abrir |
| RQ07b | O cupom não vale na segunda compra | funcional | Dado o mesmo cliente comprando de novo com PRIMEIRA10, Então o desconto é zero | POST /pedidos repetido com "cupom":"PRIMEIRA10" | passou - total=6600 sem desconto (mas por acidente: o cupom nunca é lido, ver RQ07a) | |
| RQ08 | O cliente escolhe pagar em dinheiro ou Pix, na entrega | funcional | Dado o formulário de pedido, Quando o cliente envia "forma_pagamento":"pix", Então o pedido grava a forma de pagamento | POST /pedidos com "forma_pagamento":"pix" e conferir GET /pedidos/meus | falhou - "forma_pagamento" não existe no pedido gravado (descartado pelo validarPedido) | a abrir |
| RQ09 | O pedido fica registrado com itens, quantidades, endereço, bairro, pagamento e valores | funcional | Dado um pedido confirmado, Quando consulto GET /pedidos/meus, Então vejo itens com quantidades, bairro, forma de pagamento e os valores | POST /pedidos seguido de GET /pedidos/meus | falhou - gravou itens/bairro/valores, mas não endereço nem forma_pagamento | a abrir |
| RQ10 | O preço de cada item fica guardado como estava no dia do pedido | funcional | Dado um pedido feito hoje, Quando o cardápio mudar amanhã, Então o subtotal do item continua o de hoje | conferir "itens[].subtotal" = qtd × preço do dia no JSON do pedido | passou - Vatapá 2x3000 = subtotal 6000 | |
| RQ11 | O cliente vê os próprios pedidos e o status de cada um | funcional | Dado a Joana logada, Quando chama GET /pedidos/meus, Então só aparecem os pedidos dela, cada um com status | GET /pedidos/meus com token de cliente | passou - 5 pedidos, todos usuarioId=3 | |
| RQ12 | A cozinha vê a fila de pedidos, do mais antigo para o mais novo | funcional | Dado dois pedidos abertos, Quando a cozinha chama GET /pedidos, Então vê os dois, sem os entregues/cancelados | GET /pedidos com token de cozinha | passou - 5 pedidos, nenhum entregue/cancelado | |
| RQ13 | A cozinha muda o status: recebido, em preparo, saiu para entrega, entregue ou cancelado | funcional | Dado um pedido "recebido", Quando a cozinha manda PATCH /pedidos/1/status {"status":"em preparo"}, Então responde 200 e o status muda | PATCH /pedidos/1/status com token de cozinha | passou - 200, status="em preparo" | |
| RQ14 | Só a administradora cadastra, altera e desativa pratos | funcional | Dado um token de cliente ou cozinha, Quando tenta criar/alterar prato, Então recebe 403; a admin consegue | tentativa de escrita no cardápio com cada perfil | não deu para rodar - não existe rota de criar/alterar prato (POST /produtos -> 404); cardápio é o CSV | a abrir |
| RQ15 | A administradora baixa os pedidos em planilha (CSV) | funcional | Dado a Ju logada, Quando chama GET /relatorios/pedidos.csv, Então baixa o arquivo com id;data;cliente;bairro;total;status | GET /relatorios/pedidos.csv com token de admin | passou - 200, cabeçalho correto | |
| RQ16 | O cliente cria conta com nome, e-mail, telefone e senha, e entra com e-mail e senha | funcional | Dado um cadastro novo válido, Quando faço POST /auth/cadastro e depois POST /auth/login, Então recebo 201 sem senhaHash e um token JWT | POST /auth/cadastro + POST /auth/login | passou - 201 sem senhaHash; login 200 com token | |
| RQ17 | Cada perfil só acessa as próprias rotas: cliente, cozinha e administradora | funcional | Dado cada perfil logado, Quando chama rotas de outro perfil, Então sem token dá 401 e com perfil errado dá 403 (P1–P12 de docs/requisicoes.md) | docs/requisicoes.md P1–P12 | passou - 20/20 verificações | |
| RQ18 | O cadastro pede consentimento, e o cliente pode excluir a própria conta | funcional | Dado um cliente logado, Quando chama DELETE /auth/conta, Então a conta é anonimizada e o /auth/eu passa a dar 401 | DELETE /auth/conta com token de cliente | falhou parcial - exclusão funciona (200 e /auth/eu -> 401), mas o consentimento não é gravado: validarCadastro descarta "aceitouPrivacidade" | a abrir |
| NF01 | Senha guardada só como hash bcrypt | não funcional | Dado um cadastro novo, Quando abro o data/usuarios.json, Então a senha digitada não aparece e o campo da senha começa com $2 | cadastrar pelo POST /auth/cadastro e abrir o data/usuarios.json | passou - senhaHash $2... em todos os usuários ativos | |
| NF02 | Nenhum segredo no repositório: credenciais só no .env | não funcional | Dado o repositório clonado, Quando procuro JWT_SEGREDO ou DATABASE_URL no código, Então só existem no .env (fora do Git) e no .env.example (sem valor real) | git ls-files + busca no código | passou - .env fora do Git, .env.example versionado | |
| NF03 | Todo acesso a rota protegida fica registrado com usuário, ação, rota e IP | não funcional | Dado um login e um pedido feitos, Quando abro data/auditoria.log, Então há linhas com usuarioId, método, caminho, status e ip | fazer requests e ler data/auditoria.log | passou - auditoria.log com linhas | |
| NF04 | Valores em centavos inteiros; R$ só na tela | não funcional | Dado o código e as respostas da API, Quando procuro preços, Então todos são inteiros (2500, não 25.00 nem "25,00") e a conversão para reais só acontece na exibição | ler src/dados/cardapio.js e respostas do GET /pedidos | passou - preços e totais inteiros | |
| NF05 | As regras têm testes automáticos e o npm test passa | não funcional | Dado o repositório, Quando rodo npm test, Então termina sem "Assertion failed" | npm test | passou | |

## 3. Resumo
- Passaram: 19 de 24
- Falharam: 4 (RQ07a, RQ08, RQ09, RQ18) + 1 não deu para rodar (RQ14) - issues a abrir
- Ficam para o servidor (09 a 11/12): persistência no Postgres/Supabase (hoje data/*.json), cardápio administrável por rota (RQ14)

### Issues a abrir (label bug)
1. **Falha RQ07a/RQ08/RQ09**: `validarPedido` (src/middlewares/validar.js) descarta `cupom`, `primeiraCompra`, `forma_pagamento` e `endereco` do corpo - o pedido gravado perde campos que a Dona Ju pediu.
2. **Falha RQ18**: `validarCadastro` descarta `aceitouPrivacidade`, então o consentimento LGPD nunca é gravado.
3. **RQ14**: não existe rota de escrita no cardápio para a admin (hoje o cardápio é o cardapio.csv estático).
