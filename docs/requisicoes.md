## Perfis e ataques (Aula 25)
As 11 da Aula 16 agora precisam de token: cliente para criar e ver o pedido,
cozinha ou admin para mudar o status.
| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| P1 | POST /pedidos sem token | 401, faça login para continuar | sim - 401 |
| P2 | POST /pedidos com o token da Joana | 201, o pedido com o usuarioId da Joana | sim - 201, usuarioId 3 |
| P3 | POST /pedidos com o token da cozinha | 403, seu perfil não tem permissão | sim - 403 |
| P4 | GET /pedidos/meus com o token da Joana | 200, só os pedidos dela | sim - 200 |
| P5 | GET /pedidos/1 com o token do Carlos | 403, esse pedido não é seu | sim - 403 "esse pedido não é seu" |
| P6 | GET /pedidos/1 com o token da cozinha | 200, o pedido 1 | sim - 200 |
| P7 | GET /pedidos (a fila) com o token da Joana | 403 | sim - 403 |
| P8 | GET /pedidos (a fila) com o token da cozinha | 200, a fila | sim - 200 |
| P9 | PATCH /pedidos/1/status com o token da Joana | 403 | sim - 403 |
| P10 | PATCH /pedidos/1/status com o token da cozinha, "em preparo" | 200, status novo | sim - 200, status "em preparo" (bug corrigido: faltava atualizarStatus no repositório) |
| P11 | GET /relatorios/pedidos.csv com o token da cozinha | 403 | sim - 403 |
| P12 | GET /relatorios/pedidos.csv com o token da Ju | 200, a planilha | sim - 200, pedidos.csv baixado |
| A1 | login com e-mail e senha ' OR '1'='1 | 401, e-mail ou senha inválidos | sim - 401 |
| A2 | cadastro com nome <script>alert(1)</script> | 400, nome inválido | sim - 400 |
| A3 | cadastro com o e-mail beto-sem-arroba | 400, e-mail inválido | sim - 400 |
| A4 | pedido com "itens": [null] (antes dava 500) | 400, item inválido | sim - 400 |
| A5 | pedido com "qtd": "3", em texto | 400, item inválido | sim - 400 |
| A6 | cadastro com "perfil": "admin" no corpo | 201, perfil cliente | sim - 201, perfil "cliente" |
| A7 | login com "email": {"$ne": null} | 401, e-mail ou senha inválidos | sim - 401 |
| A8 | pedido com cliente =HYPERLINK("x") | 400, nome do cliente inválido | sim - 400 |
