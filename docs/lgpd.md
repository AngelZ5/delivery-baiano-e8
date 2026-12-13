# LGPD no Delivery
Equipe e8 - versão de 13/12/2026

## 1. Os dados pessoais que o sistema guarda

| Dado | Onde fica | Para quê | Base legal | Quem vê | Até quando |
|---|---|---|---|---|---|
| e-mail | data/usuarios.json | entrar no sistema (login) e recuperar a conta | execução do contrato | o próprio cliente e quem administra o servidor | enquanto a conta existir |
| nome | data/usuarios.json e data/pedidos.json (campo cliente) | identificar quem fez o pedido e chamar na entrega | execução do contrato | o próprio cliente, a cozinha e a admin | enquanto a conta/pedido existir; nos pedidos, até a obrigação fiscal/acontável terminar |
| telefone | data/usuarios.json | contato sobre o pedido e entrega | execução do contrato | o próprio cliente e quem administra o servidor | enquanto a conta existir |
| endereço de entrega | não é coletado pela API hoje (o formulário antigo pedia, mas o validador descarta) | — | — | — | — |
| senha (só o hash) | data/usuarios.json (senhaHash, bcrypt) | provar que é o dono da conta no login | execução do contrato | ninguém: nem a admin lê o hash pela API | até a exclusão da conta |
| consentimento | data/usuarios.json (consentimento.versao e .em) | provar que o cliente aceitou o aviso de privacidade | obrigação legal (prova do consentimento) | quem administra o servidor | enquanto a conta existir |
| dados do pedido (itens, bairro, hora, total, status) | data/pedidos.json | entregar o pedido e fechar o caixa do mês | execução do contrato e obrigação fiscal | cozinha, admin e o próprio cliente (só os dele) | enquanto durar a obrigação contábil/fiscal |

## 2. O que a equipe pode deixar de guardar

- O campo `primeiraCompra` e `cupom` do pedido são guardados mas hoje não influenciam nada visível além do desconto; se o cupom não for usado de verdade, dá para simplificar.
- O `hora` do pedido é um número enviado pelo cliente, não o horário real do servidor; guardar só `criadoEm` já basta para a contabilidade.
- Nenhum dado pessoal aparece no relatório CSV da admin (só id, data, cliente, bairro, total, status) — decisão deliberada: a contadora não precisa de contato.

## 3. Como o cliente pede para ver, corrigir ou apagar os dados dele

- **Ver**: `GET /auth/eu` devolve os próprios dados, sem a senha.
- **Corrigir**: hoje não há rota de edição; o caminho é pedir à admin ou à Dona Ju, que altera o `data/usuarios.json` com registro do pedido.
- **Apagar**: `DELETE /auth/conta` exclui a conta — nome vira "Cliente removido", e-mail/telefone/senhaHash/consentimento somem, e os pedidos ficam anonimizados (sem o nome) para as contas do mês.

## 4. O que nunca sai do sistema

- O `data/usuarios.json` e o `data/pedidos.json` não vão para o Git (`.gitignore`), não entram em prints, planilhas ou grupos de WhatsApp.
- O relatório CSV da admin sai do sistema de propósito, mas só leva o necessário (sem e-mail nem telefone) e só baixa com token de admin.
- Backups (quando existirem) ficam fora do Git e do Docker image, pela mesma razão: contêm dado pessoal.
