# Runbook de implantação - Delivery Baiano (equipe e8)

Versão: v1.1.0 - revisado em 13/12/2026 por <nome de quem revisou>

## 1. O que precisa ter

| Item | Para quê |
|---|---|
| Docker Desktop **aberto** | sobe os containers `api` e `nginx` |
| Git Bash (Windows) | terminal; traz o `openssl` que gera o certificado |
| Acesso ao repositório `AngelZ5/delivery-baiano-e8` | clonar o código na tag v1.1.0 |
| O `DATABASE_URL` do Supabase | fica com quem cuida do Supabase; é passado **em particular**, nunca no grupo |

## 2. Primeira implantação, do zero

| # | Comando ou ação | O que deve aparecer |
|---|---|---|
| 1 | `git clone https://github.com/AngelZ5/delivery-baiano-e8.git` | a pasta `delivery-baiano-e8` |
| 2 | `cd delivery-baiano-e8` e `git checkout v1.1.0` | `HEAD is now at ... chore: versão 1.1.0` |
| 3 | `cp .env.example .env` e preencher `JWT_SEGREDO` (texto longo aleatório), `JWT_VALIDADE=2h` e `DATABASE_URL` (Supabase, botão Connect, Session pooler) | o arquivo `.env` na pasta (o `git status` **não** mostra ele) |
| 4 | `mkdir -p nginx/certs` e `openssl req -x509 -newkey rsa:2048 -nodes -keyout nginx/certs/chave.pem -out nginx/certs/certificado.pem -days 365 -subj "/CN=localhost"` | `chave.pem` e `certificado.pem` em `nginx/certs/` |
| 5 | `docker compose up -d --build` | `Container ...-api-1 Started` e `Container ...-nginx-1 Started` |
| 6 | `docker compose ps` e `docker compose logs api` | `api` e `nginx` com status `Up`; log `Delivery no ar: http://localhost:3000` |
| 7 | abrir `https://localhost:8443` e aceitar o aviso do certificado | o cardápio da Dona Ju |

## 3. Teste de fumaça (2 minutos, depois de toda implantação)

| ID | O que conferir | Esperado |
|---|---|---|
| F1 | `curl.exe -k https://localhost:8443/saude` | `"status":"ok"`, `"banco":"ok"`, `"versao":"1.1.0"` |
| F2 | `https://localhost:8443/` | página do cardápio |
| F3 | `http://localhost:8080/` | redireciona para `https://localhost:8443/` |
| F4 | `curl.exe -k https://localhost:8443/pedidos` (sem token) | `401` `{"erro":"faça login para continuar"}` |
| F5 | `POST /auth/login` com o usuário de teste | `200` com `{"token":"..."}` |
| F6 | `POST /pedidos` com o token do cliente (2 Acarajés + 1 Cocada, Barra, hora 12) | `201` com `total` 6300 |

## 4. Atualizar para uma versão nova

1. Avisar a Dona Ju (janela de manutenção, fora do horário de pedidos: antes das 11h ou depois das 22h).
2. `npm run backup` e conferir com `npm run restaurar -- backups/<arquivo>.json` (tudo `OK`).
3. `git fetch --tags` e `git checkout v<nova>`.
4. `docker compose up -d --build`.
5. Rodar o teste de fumaça (seção 3).
6. Anotar no histórico (seção 8).

## 5. Voltar para a versão anterior (rollback)

Quando: o teste de fumaça falhou depois da atualização, ou a Dona Ju achou um defeito grave.

1. `git checkout v<anterior>` (exemplo: `git checkout v1.0.0`).
2. `docker compose up -d --build`.
3. Teste de fumaça.
4. Se a versão nova mudou o banco (rodou SQL novo), restaurar o backup feito no passo 2 da seção 4 antes de subir a versão anterior.
5. Anotar no histórico com o resultado "rollback" e abrir uma issue com a label `bug`.

## 6. Backup e restauração

- Quando: antes de toda atualização e uma vez por semana.
- Comando: `npm run backup` (precisa do `.env` com o `DATABASE_URL`). Gera `backups/backup-AAAA-MM-DD-HHhMM.json`.
- Teste: `npm run restaurar -- backups/<arquivo>.json`. Ele restaura numa área separada (schema `restauro`), confere as contagens e desfaz tudo: o banco não muda.
- Onde guardar: fora do repositório, numa pasta só da pessoa que cuida do Supabase.
- Quem pode ter o arquivo: só quem cuida do Supabase. O arquivo tem nome, e-mail, telefone e o hash da senha dos clientes (LGPD): nunca no GitHub, no WhatsApp nem no Classroom.

## 7. Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| `error during connect` ou `Cannot connect to the Docker daemon` | Docker Desktop fechado | abrir o Docker Desktop e esperar "Engine running" |
| `Bind for 0.0.0.0:8443 failed: port is already allocated` | porta ocupada por outro programa/container | `docker compose down` em outra pasta, ou fechar o programa que usa a porta |
| `/saude` responde `503` com `"banco":"fora do ar"` | `DATABASE_URL` errado ou senha com `[ ]` | conferir o `.env` (Session pooler, sem `?sslmode=require`) e `docker compose up -d` |
| `password authentication failed` no log da api | senha do banco errada no `.env` | corrigir o `.env` e subir de novo |
| Navegador mostra "Sua conexão não é privada" | certificado autoassinado | é esperado: Avançado, Continuar para localhost |
| `nginx` reiniciando sem parar | faltou gerar o certificado em `nginx/certs/` | refazer o passo 4 da seção 2 |

## 8. Histórico de implantações

| Data | Versão | Quem | Resultado |
|---|---|---|---|
| 10/12/2026 | v1.0.0 | <nome> | <passou / falhou> |
| 14/12/2026 | v1.1.0 | <nome> | <preencher na apresentação, na máquina do professor> |

No fim de cada apresentação ou teste em máquina que não é da equipe: `docker compose down` e apagar o `.env`.
