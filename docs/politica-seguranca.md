# Política de segurança do Delivery
Equipe e8 - versão de 13/12/2026

## 1. Objetivo
Estas normas valem para a Dona Ju (dona do sistema e controladora dos dados) e para toda a equipe que desenvolve e opera o Delivery. O objetivo é proteger os dados dos clientes, as credenciais de acesso e a disponibilidade do sistema.

## 2. Perfis e permissões
| Perfil | Quem cria | O que pode |
|---|---|---|
| cliente | qualquer pessoa, pelo cadastro do site | criar pedidos, ver os próprios pedidos, excluir a própria conta |
| cozinha | só a Dona Ju/equipe, pelo terminal (`src/criar-usuario.js`) | ver a fila de pedidos e mudar o status |
| admin | só a Dona Ju/equipe, pelo terminal | tudo da cozinha + relatório de pedidos em CSV |

Regras:
- Pelo site, **toda conta nasce cliente**. Nenhum campo do corpo da requisição consegue mudar o perfil (o validador descarta campos desconhecidos).
- Cada rota declara os perfis permitidos: sem token responde **401**; com token mas perfil errado, **403**.
- O cliente só vê os próprios pedidos (`GET /pedidos/meus` e `GET /pedidos/:id` confere o dono no service).
- A matriz completa está em `docs/matriz-permissoes.md` e virou código em `src/rotas/`.

## 3. Senhas
- A senha **nunca é guardada em texto**: no cadastro ela vira hash bcrypt (custo 10) e só o hash fica em `data/usuarios.json` (`senhaHash`).
- A API nunca devolve o hash: toda resposta de usuário passa por `semSenha()`.
- Mínimo de 8 caracteres, máximo de 72 (limite do bcrypt).
- Login errado devolve sempre a mesma mensagem ("e-mail ou senha inválidos"), sem dizer qual dos dois falhou.
- Senhas de teste dos guias e da apresentação ficam fora do repositório, anotadas em lugar privado da equipe.

## 4. Segredos
- O segredo que assina o token JWT (`JWT_SEGREDO`) e a validade (`JWT_VALIDADE`) ficam no `.env`, que está no `.gitignore` e **nunca vai para o Git**.
- O `.env.example` vai para o Git só com os nomes das variáveis e valores de exemplo, sem segredo de verdade.
- `DATABASE_URL` do Supabase também é segredo: fica no `.env`, obtida pelo botão **Connect** do painel.
- O código lê o segredo em `src/config/auth.js`; se o `.env` não existe, o servidor nem liga.
- Tokens JWT expiram (`JWT_VALIDADE`, padrão 2h) e carregam só `id` e `perfil` — nenhum dado pessoal.
- Certificados do Nginx são autoassinados e a pasta `nginx/certs/` fica fora do Git.

## 5. Dados dos clientes
- Inventário completo em `docs/lgpd.md`: e-mail, nome, telefone, hash da senha e consentimento ficam em `data/usuarios.json`; os pedidos em `data/pedidos.json`.
- Entrada validada antes de gravar: nome só letras, e-mail com formato válido, telefone só dígitos, itens com id e quantidade inteiros. O que não está na lista do permitido recebe **400**.
- O relatório CSV da admin não leva e-mail nem telefone — só o necessário para a contabilidade.
- Exclusão de conta (`DELETE /auth/conta`): anonimiza o usuário e os pedidos dele; os valores ficam para as contas do mês, sem identificação.
- Nada de dado pessoal em prints, planilhas, grupos de WhatsApp ou Classroom.

## 6. Cópias de segurança
- Backups do banco ficam na pasta `backups/`, que está no `.gitignore` e no `.dockerignore` — o arquivo contém dado pessoal e não sai da máquina de quem opera.
- Todo backup precisa passar pelo teste de restauração (`npm run restaurar`) antes de ser considerado válido: backup que nunca foi restaurado é esperança, não backup.
- `data/` (usuários e pedidos em arquivo) também é dado: a pasta fica fora do Git e entra no backup junto.

## 7. Se algo der errado
| Situação | O que fazer |
|---|---|
| Senha ou segredo vazou | trocar o `JWT_SEGREDO` no `.env` (invalida todos os tokens) e a senha da conta; se foi para o Git, avisar o professor |
| Conta acessada por estranho | excluir a conta (`DELETE /auth/conta`) e criar nova; revisar `data/auditoria.log` |
| Dado pessoal exposto | remover da fonte, avaliar aviso ao titular (LGPD) e registrar o ocorrido |
| Suspeita de injeção/ataque | o sistema valida entrada e nunca monta SQL com texto do usuário; registrar a tentativa em issue com label `bug` |

## 8. Quem revisa e quando
- Toda mudança que toca login, permissões, dados pessoais ou segredos passa por **pull request revisado por outro integrante** antes de entrar na `main`.
- A política é revisada a cada sprint e sempre que uma história nova mexer em dados pessoais ou em autenticação.
- Dúvidas ou falhas de segurança: abrir issue no repositório com label `bug` ou falar com a Scrum Master.
