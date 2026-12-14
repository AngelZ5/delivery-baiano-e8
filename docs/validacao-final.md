# Validação final - Delivery Baiano (equipe e8)

- Versão: v1.1.0 (commit 5410daa, branch feat/saude)
- Data e hora: 14/12/2026, 00:05
- Ambiente: `npm run api` local (Node 24) + Docker com HTTPS; banco do Supabase acessível
- Quem rodou: Angel (com apoio do Devin)

| ID | Requisito | Resultado | Evidência | Issue |
|---|---|---|---|---|
| F1 | /saude responde | passou | `200 {"status":"ok","versao":"1.1.0","banco":"ok","horario":"2026-12-14T03:03:56.701Z"}` | |
| B1 | API alcança o banco | passou | `node src/testar-banco.js` → `conectou no banco postgres ... tabelas: pedidos, usuarios` | |
| RQ01 | cardápio com preço em centavos | passou | `GET /produtos` 200, 6 pratos, Acarajé `"preco":2500` | |
| RQ02 | prato sem estoque fora do pedido | passou | `POST /pedidos` com `{"id":4,"qtd":1}` → `400 {"erro":"Bobó de camarão: sem estoque para 1"}` | |
| RQ03 | só bairros atendidos | passou | Liberdade → 400; Barra → taxa 600 | |
| RQ04 | horário 11h às 22h | passou | `"hora":23` → 400 | |
| RQ05 | total = itens − desconto + taxa | passou | 2 Acarajés + 1 Cocada, Barra → `201`, `total` 6300 | |
| RQ06 | pedido mínimo R$ 30,00 | passou | só 1 Cocada → `400 {"erro":"abaixo do mínimo de R$ 30,00 em itens"}` | |
| RQ07a | cupom PRIMEIRA10 | falhou | o `validarPedido` descarta `cupom` | <#número> |
| RQ08 | forma de pagamento | falhou | `forma_pagamento` não é gravada | <#número> |
| RQ09 | endereço e pagamento no pedido | falhou | não existem campos para isso | <#número> |
| RQ11 | cliente vê só os pedidos dele | passou | `GET /pedidos/meus` 200 | |
| RQ12 | fila da cozinha | passou | `GET /pedidos` (cozinha) 200 | |
| RQ13 | cozinha muda o status | passou | `PATCH /pedidos/1/status {"status":"em preparo"}` → 200 | |
| RQ14 | admin cadastra/altera pratos | não existe | não há rota de escrita no cardápio (é o `src/dados/cardapio.csv`) | <#número> |
| RQ15 | relatório CSV da admin | passou | `GET /relatorios/pedidos.csv` 200, `id;data;cliente;bairro;total;status` | |
| RQ16 | cadastro e login | passou | cadastro 201 sem `senhaHash`; repetido 400; login 200 com token | |
| RQ17 | permissões por perfil | passou | sem token 401; cliente na fila 403; pedido alheio 403 | |
| RQ18 | consentimento (LGPD) | passou | sem `aceitouPrivacidade` → `400`; com aceite grava `consentimento` | |
| RQ18b | exclusão de conta (LGPD) | falhou | `DELETE /auth/conta` não existe nesta versão | <#número> |
| NF01 | senha só como hash bcrypt | passou | `data/usuarios.json`: `senhaHash` começa com `$2b$10$` | |
| NF05 | npm test | passou | `tests 16 / pass 16 / fail 0` | |
| BK | backup e restauração | passou | `usuarios: 0 no arquivo, 0 restauradas - OK` / `pedidos: 0 no arquivo, 0 restauradas - OK` — **atenção**: as tabelas do Supabase estão vazias porque a API grava em `data/*.json`; o backup cobre o schema, não os dados de produção | |

## Resumo

16 verificações passaram, 4 falharam ou não existem (RQ07a, RQ08, RQ09, RQ14, RQ18b — cada uma
vira issue). O ponto de atenção para a banca: **a persistência de produção é `data/*.json`
dentro do container**, não o Supabase — o schema e os scripts de backup existem e funcionam,
mas as tabelas estão vazias. Se perguntarem, essa é a resposta honesta e a issue de migração
fica registrada.
