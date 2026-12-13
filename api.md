# API do Delivery Baiano (equipe e8) - v1.1.0

Base: `https://localhost:8443` (Docker + Nginx) ou `http://localhost:3000` (só a API, `npm run api`).
Rotas protegidas recebem o cabeçalho `Authorization: Bearer TOKEN`, o token que o `POST /auth/login` devolve.
Dinheiro sempre em centavos inteiros (`8300` = R$ 83,00).

## Rotas

| Método | Rota | Quem pode | Corpo | Resposta de sucesso |
|---|---|---|---|---|
| GET | `/saude` | todos | - | 200 `{ status, versao, banco, horario }` |
| GET | `/produtos` | todos | - | 200 lista dos pratos ativos hoje |
| GET | `/produtos/:id` | todos | - | 200 o prato |
| POST | `/auth/cadastro` | todos | `{ nome, email, telefone?, senha, aceitouPrivacidade: true }` | 201 o usuário, sem a senha |
| POST | `/auth/login` | todos | `{ email, senha }` | 200 `{ token, usuario }` |
| GET | `/auth/eu` | logado | - | 200 o usuário do token |
| DELETE | `/auth/conta` | cliente | - | 200 conta anonimizada (LGPD) |
| POST | `/pedidos` | cliente | `{ cliente, bairro, hora, itens: [{ id, qtd }] }` | 201 o pedido com total, no nome de quem está logado |
| GET | `/pedidos/meus` | cliente | - | 200 os pedidos do cliente logado |
| GET | `/pedidos/:id` | logado (cliente só o próprio) | - | 200 o pedido |
| GET | `/pedidos` | cozinha, admin | - | 200 a fila da cozinha |
| PATCH | `/pedidos/:id/status` | cozinha, admin | `{ status }` | 200 o pedido com o status novo |
| GET | `/relatorios/pedidos.csv` | admin | - | 200 planilha `id;data;cliente;bairro;total;status` |

Status do pedido: `recebido`, `em preparo`, `saiu para entrega`, `entregue`, `cancelado`.

## Erros

Todo erro volta em JSON: `{ "erro": "mensagem clara" }`.

| Código | Quando | Exemplo |
|---|---|---|
| 400 | dado inválido ou regra do pedido | `o pedido precisa de 1 a 20 itens`, `abaixo do mínimo de R$ 30,00 em itens`, `não entregamos em Liberdade`, cadastro sem aceitar a privacidade |
| 401 | sem token, token inválido/vencido ou login errado | `e-mail ou senha inválidos` |
| 403 | perfil sem permissão, ou pedido de outro cliente | cliente pedindo `GET /pedidos` |
| 404 | rota, prato ou pedido que não existe | `GET /pedidos/999` |
| 500 | erro inesperado (detalhe só no log do servidor) | - |

## Exemplo rápido (Git Bash)

    curl -k https://localhost:8443/saude
    curl -k -X POST https://localhost:8443/auth/login -H "Content-Type: application/json" -d '{"email":"joana@teste.com","senha":"senha12345"}'
    curl -k -X POST https://localhost:8443/pedidos -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d '{"cliente":"Joana","bairro":"Barra","hora":12,"itens":[{"id":1,"qtd":2},{"id":6,"qtd":1}]}'
