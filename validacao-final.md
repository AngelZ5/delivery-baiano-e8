# Validação final - Delivery Baiano (equipe e8)

> Modelo preenchido com o resultado de um ensaio local da versão corrigida.
> **Refaçam no Supabase de vocês** e troquem a evidência, a hora, o commit e os nomes pelo que der aí.

- Versão: v1.1.0 (commit <os 7 primeiros caracteres, da página de commits>)
- Data e hora: <dd/12/2026, hh:mm>
- Ambiente: <npm run api em casa, com o banco no Supabase | Docker com HTTPS>
- Quem rodou: <nomes>

| ID | Requisito | Resultado | Evidência | Issue |
|---|---|---|---|---|
| F1 | /saude responde | passou | `200 {"status":"ok","versao":"1.1.0","banco":"ok",...}` | |
| B1 | API alcança o banco | passou | `node src/testar-banco.js` → `conectou no banco postgres ... tabelas: pedidos, usuarios` | |
| RQ01 | cardápio com preço em centavos | passou | `GET /produtos` 200, Acarajé `"preco":2500` | |
| RQ02 | prato sem estoque fora do pedido | <conferir> | `POST /pedidos` com `{"id":4,"qtd":1}` → 400 | |
| RQ03 | só bairros atendidos | <conferir> | Liberdade → 400; Barra → taxa 600 | |
| RQ04 | horário 11h às 22h | <conferir> | `"hora":23` → 400 | |
| RQ05 | total = itens − desconto + taxa | passou | 2 Acarajés + 1 Cocada, Barra → `total` 6300 | |
| RQ06 | pedido mínimo R$ 30,00 | passou | só 1 Cocada → `400 {"erro":"abaixo do mínimo de R$ 30,00 em itens"}` | |
| RQ07a | cupom PRIMEIRA10 | falhou | o `validarPedido` descarta `cupom` | <#número> |
| RQ08 | forma de pagamento | falhou | `forma_pagamento` não é gravada | <#número> |
| RQ09 | endereço e pagamento no pedido | falhou | não existem colunas nem campos para isso | <#número> |
| RQ11 | cliente vê só os pedidos dele | passou | `GET /pedidos/meus` 200 | |
| RQ12 | fila da cozinha | passou | `GET /pedidos` (cozinha) 200 | |
| RQ13 | cozinha muda o status | passou | `PATCH /pedidos/1/status {"status":"em preparo"}` → 200 | |
| RQ14 | admin cadastra/altera pratos | não deu para rodar | não existe rota de escrita no cardápio (cardápio é o CSV) | <#número> |
| RQ15 | relatório CSV da admin | passou | `GET /relatorios/pedidos.csv` 200, `id;data;cliente;bairro;total;status` | |
| RQ16 | cadastro e login | passou | cadastro 201 sem `senhaHash`; repetido 400; login 200 com token | |
| RQ17 | permissões por perfil | passou | sem token 401; cliente na fila 403 | |
| RQ18 | consentimento e exclusão (LGPD) | passou | sem aceite → 400; com aceite grava `consentimento`; `DELETE /auth/conta` 200 e `/auth/eu` → 401 | |
| NF05 | npm test | passou | `# pass 7` `# fail 0` | |
| BK | backup e restauração | passou | `usuarios: N no arquivo, N restauradas - OK` / `pedidos: ... - OK` | |

## Resumo

<Quantos passaram, quantos falharam. O que fica para depois e por quê:
cupom, forma de pagamento e endereço (RQ07a, RQ08, RQ09) e a rota de cardápio da admin (RQ14)
ficam para a próxima versão; cada um tem issue aberta.>
