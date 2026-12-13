# Modelagem dos dados - Delivery Baiano (equipe e8)

Dinheiro sempre em centavos inteiros. São dois bancos, com papéis diferentes:

## 1. Banco da API, no Supabase (`db/supabase.sql`)

É o que o sistema usa de verdade em produção.

    usuarios 1 ──── N pedidos

**usuarios**: `id`, `nome`, `email` (único), `telefone`, `senha_hash` (bcrypt, nunca a senha),
`perfil` (`cliente`, `cozinha` ou `admin`), `consentimento` (JSON com data e versão do aviso de
privacidade), `criado_em`, `removido_em` (preenchido quando o cliente exclui a conta: os dados
pessoais ficam vazios e o id continua, para os pedidos não perderem o dono).

**pedidos**: `id`, `usuario_id` (chave estrangeira para usuarios), `cliente`, `bairro`, `hora`,
`itens` (JSON com id, nome, qtd e o preço do dia de cada prato), `total_centavos`,
`status` (`recebido`, `em preparo`, `saiu para entrega`, `entregue`, `cancelado`), `criado_em`.

As duas tabelas têm Row Level Security ligada: pela Data API do Supabase ninguém lê nem grava;
só a nossa API entra, pelo `pg`.

## 2. Banco relacional completo (`db/schema.sql` + `db/seed.sql`, Aula 17)

O modelo normalizado do negócio, para estudar SQL e JOIN (DB Fiddle ou pgAdmin).

    bairros 1 ──── N pedidos N ──── 1 cupons
                       │
                       1
                       │
                       N
                  itens_pedido N ──── 1 produtos

| Tabela | Campos principais | Regras |
|---|---|---|
| bairros | nome, taxa_entrega | nome único, taxa >= 0 |
| produtos | nome, descricao, preco_centavos, estoque_dia, ativo | preço > 0; prato não se apaga, fica `ativo = false` |
| cupons | codigo, percentual, apenas_primeira_compra, ativo | percentual de 1 a 100 |
| pedidos | cliente, telefone, bairro_id, forma_pagamento, subtotal, desconto, taxa, total, status | pagamento `dinheiro` ou `pix`; status da lista acima |
| itens_pedido | pedido_id, produto_id, quantidade, preco_unitario_centavos | guarda o preço do dia; apagar o pedido apaga os itens |

O `seed.sql` usa os mesmos ids do `src/dados/cardapio.csv` (1 Acarajé, 2 Abará, 3 Moqueca Baiana,
4 Bobó, 5 Vatapá, 6 Cocada, 7 Caruru) e as taxas do `src/regras.js`.

## 3. Cardápio

O cardápio do dia vem de `src/dados/cardapio.csv` (planilha da Dona Ju), lido por
`src/dados/importarCardapio.js`. Preço em reais na planilha, convertido para centavos na leitura.
