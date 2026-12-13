# Plano de validação — Delivery Baiano (equipe E8)

## 1. Como a equipe valida
Verificação: o `npm test` confere se o código faz o que foi especificado.
Validação: cada requisito abaixo é conferido do jeito que a Dona Ju e os clientes vão usar o sistema.
Rodado em: __ /12/2026, por: _______________

## 2. Matriz de rastreabilidade

| ID | Requisito | Tipo | Critério de aceite | Como conferir | Resultado | Issue |
|---|---|---|---|---|---|---|
| RQ06 | Pedido com menos de R$ 30,00 em itens é recusado | funcional | Dado um cliente logado, no horário, Quando ele pede 1 Acarajé e 1 Cocada (R$ 18,00) para a Barra, Então a API responde 400 com "abaixo do mínimo" e o pedido não é gravado | `npm test` (cenário 3) e um `POST /pedidos` com esses itens e o token de cliente | | |
| NF01 | Senha guardada só como hash | não funcional | Dado um cadastro novo, Quando abro o `data/usuarios.json`, Então a senha digitada não aparece e o campo da senha começa com `$2` | cadastrar pelo `POST /auth/cadastro` e abrir o `data/usuarios.json` | | |
| RQ01 | O cardápio mostra cada prato com nome, descrição e preço em reais | funcional | Dado um visitante sem login, Quando acessa `GET /produtos` ou abre a tela inicial, Então a API responde 200 com a lista de pratos contendo nome, descrição e preço | `npm test` (`GET /produtos`) e abrir `http://localhost:3000` | | |
| RQ03 | Só entrega nos bairros atendidos, cada um com a sua taxa | funcional | Dado um cliente logado, Quando envia `POST /pedidos` para "Liberdade" às 13h, Então a API responde 400 com "não entregamos em Liberdade" | `npm test` (cenário 5) e `POST /pedidos` com bairro fora da lista | | |
| RQ04 | Pedido fora do horário das 11h às 22h é recusado com mensagem | funcional | Dado um cliente logado, Quando envia `POST /pedidos` às 22h em ponto para Itapuã, Então a API responde 400 com "pedidos só das 11h às 22h" | `npm test` (cenário 4) e `POST /pedidos` com `hora: 22` | | |
| RQ07 | PRIMEIRA10 dá 10% nos itens, só na primeira compra | funcional | Dado um cliente em sua primeira compra com R$ 30,00 em itens, Quando aplica o cupom `PRIMEIRA10`, Então recebe R$ 3,00 de desconto (10%); na segunda compra o desconto é R$ 0,00 | `npm test` (teste de desconto e cenário 2) | | |
| RQ11 | O cliente vê os próprios pedidos e o status de cada um | funcional | Dado um cliente logado que já fez pedido, Quando chama `GET /pedidos/meus` com seu token, Então a API responde 200 listando apenas os pedidos dele com o status atual | `GET /pedidos/meus` com token de cliente (`docs/requisicoes.md`) | | |
| RQ12 | A cozinha vê a fila de pedidos, do mais antigo para o mais novo | funcional | Dado um usuário com perfil `cozinha`, Quando chama `GET /pedidos`, Então responde 200 com os pedidos ordenados do mais antigo para o mais novo; se for `cliente`, responde 403 | `npm test` (fila da cozinha 403) e `GET /pedidos` com token da cozinha | | |
| RQ13 | A cozinha muda o status do pedido | funcional | Dado um usuário `cozinha` autenticado, Quando envia `PATCH /pedidos/1/status` mudando para "em preparo", Então a API responde 200 e atualiza o status no `data/pedidos.json` | `PATCH /pedidos/:id/status` com token da cozinha | | |
| RQ14 | Só a administradora cadastra, altera e desativa pratos | funcional | Dado um usuário `admin`, Quando envia `POST /produtos` com um prato novo, Então responde 201; se um `cliente` ou `cozinha` tentar, responde 403 | `POST /produtos` com token admin (201) e com token cliente (403) | | |
| RQ18 | O cadastro pede consentimento, e o cliente pode excluir a própria conta | funcional | Dado um cadastro sem `aceitouPrivacidade: true`, Quando envia `POST /auth/cadastro`, Então responde 400; após criar conta e chamar `DELETE /auth/conta`, dados pessoais somem e login dá 401 | `npm test` (cadastro sem aceite) e requisições L1 a L9 (`docs/requisicoes.md`) | | |
| NF03 | Todo acesso a rota protegida fica registrado com usuário, ação, rota e IP | não funcional | Dado uma requisição feita em `/auth`, `/pedidos` ou `/relatorios`, Quando consulto `data/auditoria.log`, Então existe uma linha JSON com `em`, `usuarioId`, `perfil`, `metodo`, `caminho`, `status` e `ip`, sem senha nem token | Requisição em `/auth/login` e conferência no `data/auditoria.log` (L12) | | |

## 3. Resumo
Passaram: ___ de 12
Falharam: ___ (issues: #___)
Ficam para o servidor (09 a 11/12): ___
