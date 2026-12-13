# delivery-baiano-e8

Sistema de pedidos de um delivery de comida baiana: o cliente monta o
pedido, a cozinha atualiza o status e a administradora cuida do cardápio.

## Integrantes

| Nome | Usuário no GitHub |
| --- | --- |
|Angel Silva de Santana|@AngelZ5|
|Enzo Alberto Amparo Ferreira |@enzoalbertoamparoferreira |
|Dalva Vitoria Gomes | @dalvitoria |

## Situação

Sprint 4 - Delivery no ar, versão v1.1.0. Scrum Master: Angel Santana

## Como rodar

Precisa do Node.js 22 ou mais novo. Na pasta do repositório:

    npm install
    npm start        # monta dois pedidos com as classes
    npm run dev      # o mesmo, rodando de novo cada vez que salvar
    npm test         # confere as regras e o cardápio
    node src/pedido-agora.js   # um pedido com a hora de agora

## Bibliotecas

| Biblioteca | Versão   | Para quê                           | Licença |
| ---------- | -------- | ---------------------------------- | ------- |
| dayjs      | ^1.11.23 | data e hora do pedido em português | MIT     |

## npm audit

Rodado em 17/11/2026: `found 0 vulnerabilities`.

## Pedidos em arquivo

Os pedidos ficam em data/pedidos.json (fora do Git: cada máquina tem os seus).

Para gravar um pedido novo:

    node src/salvar-pedido.js

Para listar os pedidos gravados:

    node src/listar-pedidos.js

## Testes manuais (Aula 14)

| # | O que fiz | Esperado | Deu certo? |
| --- | --- | --- | --- |
| 1 | Apaguei a pasta data e rodei node src/listar-pedidos.js | 0 pedido(s) no arquivo | sim |
| 2 | node src/salvar-pedido.js | Pedido 1 gravado: 3 pratos, R$ 83,00 | sim |
| 3 | node src/salvar-pedido.js de novo | Pedido 2 gravado | sim |
| 4 | Fechei o terminal, abri outro e rodei node src/listar-pedidos.js | 2 pedido(s) no arquivo, #1 e #2 | sim |
| 5 | Busquei o pedido 99 | O pedido 99 não existe | sim |

## Banco de dados (PostgreSQL)

Para testar sem instalar nada: db-fiddle.com, Database PostgreSQL 17.
Cole o `db/schema.sql` e, embaixo, o `db/seed.sql` no painel Schema SQL,
as consultas do `db/consultas.sql` no Query SQL, e clique em Run.

Na máquina, precisa do PostgreSQL 16 ou mais novo e do pgAdmin 4.

1. No pgAdmin: Databases > Create > Database, nome `delivery`.
2. Botão direito no `delivery` > Query Tool > Open File > `db/schema.sql` > F5.
3. Open File > `db/seed.sql` > F5.
4. Para conferir: `db/consultas.sql`, uma consulta por vez.

Para recomeçar do zero, rode o `schema.sql` e o `seed.sql` de novo.

Pelo psql (SQL Shell, no Windows), as barras do caminho são `/`:

    \c delivery
    \i 'D:/projetos/delivery-baiano-e8/db/schema.sql'
    \i 'D:/projetos/delivery-baiano-e8/db/seed.sql'

## Banco de dados (Supabase)

Desde a Sprint 3 a API grava usuários e pedidos no PostgreSQL do Supabase.

1. No painel do Supabase: **SQL Editor** > New query > cole o `db/supabase.sql` > Run.
   (O `seed.sql` é do banco local da Aula 17, não vai no Supabase.)
2. **Connect** > **Session pooler**: copie a URI, troque `SENHA` pela senha do
   banco e cole no `DATABASE_URL` do `.env` (o `.env` nunca vai para o Git).
3. Para conferir a conexão: `node src/testar-banco.js`.
4. Para conferir pedidos com dono: cadastre dois clientes pelo `POST /auth/cadastro`
   e rode `node src/testar-servico.js`.

## Configuração (.env)

O segredo que assina o token do login fica no `.env`, que não vai para o Git.
Na primeira vez, em cada máquina, na pasta do repositório:
cp .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
Cole o resultado no `JWT_SEGREDO` do `.env`. Sem o `.env`, o servidor não liga e avisa o que falta.


## Publicação com Docker

O sistema sobe em dois containers: a **API** (Node/Express, porta 3000 interna) e o **Nginx**, que atende em HTTPS nas portas **8443** (site) e **8080** (redireciona para HTTPS). O certificado é autoassinado: o aviso do navegador ("conexão não é privada") é esperado — clique em avançar.

### O que precisa estar instalado

| Programa | Para quê |
|---|---|
| Docker Desktop | sobe os containers (`docker compose`) |
| Git Bash | terminal do Git para Windows; traz o `openssl` que gera o certificado |
| Git | clona o repositório |

### Passo a passo, do zero

1. Clone e entre na pasta (Git Bash):

   ```bash
   git clone https://github.com/AngelZ5/delivery-baiano-e8.git
   cd delivery-baiano-e8
   ```

2. Crie o `.env` a partir do exemplo (o `.env` nunca vai para o Git):

   ```bash
   cp .env.example .env
   ```

   Abra o `.env` num editor e preencha:

   - `JWT_SEGREDO`: um texto longo e aleatório (pode gerar com `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`);
   - `JWT_VALIDADE`: pode manter `2h`;
   - `DATABASE_URL`: no painel do Supabase, botão **Connect** → **Session pooler**, copie a URI e troque `SENHA` pela senha do banco. Sem Supabase, qualquer valor serve para a API subir — ela grava os dados em `data/` dentro do container.

3. Crie a pasta dos certificados e gere o par autoassinado (Git Bash, na raiz do projeto):

   ```bash
   mkdir -p nginx/certs
   openssl req -x509 -newkey rsa:2048 -nodes \
     -keyout nginx/certs/chave.pem \
     -out nginx/certs/certificado.pem \
     -days 365 -subj "/CN=localhost"
   ```

4. Suba tudo (a imagem é montada na hora pelo `Dockerfile`, não vai pronta):

   ```bash
   docker compose up -d --build
   ```

5. Confira que subiu:

   ```bash
   docker compose ps        # api e nginx com status Up
   docker compose logs api  # "Delivery no ar: http://localhost:3000"
   ```

6. Abra **https://localhost:8443** no navegador, aceite o aviso do certificado e o cardápio aparece.

### Teste de fumaça (tabela D1–D9)

Rode na sequência, num terminal Git Bash ou PowerShell. Para os comandos com `TOKEN`, antes pegue o token de cada perfil:

```bash
# cliente
curl.exe -k -s -X POST https://localhost:8443/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"cliente@teste.com","senha":"SENHA-DE-TREINO"}'
# cozinha e admin: crie as contas com
# docker compose exec api node src/criar-usuario.js cozinha "Nome" email senha
# docker compose exec api node src/criar-usuario.js admin "Nome" email senha
```

| # | Comando | O que prova | Esperado |
|---|---------|-------------|----------|
| D1 | `docker compose ps` | Implantação | `api` e `nginx` com status `Up` |
| D2 | Abrir `https://localhost:8443` | HTTPS | Aviso de certificado autoassinado → cardápio da Dona Ju |
| D3 | `curl.exe -k https://localhost:8443/produtos` | Cardápio (US01/US02) | JSON com os 6 pratos ativos; Bobó de camarão fora (sem estoque hoje) |
| D4 | `curl.exe -k -X POST https://localhost:8443/auth/cadastro -H "Content-Type: application/json" -d '{"nome":"Maria Silva","email":"maria@teste.com","telefone":"71999990000","senha":"senha-segura-123"}'` | Cadastro + LGPD (US16) | `201` com o usuário criado **sem `senhaHash`** |
| D5 | `curl.exe -k -X POST https://localhost:8443/auth/login -H "Content-Type: application/json" -d '{"email":"maria@teste.com","senha":"senha-segura-123"}'` | Login (US18) | `{"token":"..."}` — o JWT usado nos próximos passos |
| D6 | `curl.exe -k -X POST https://localhost:8443/pedidos -H "Content-Type: application/json" -H "Authorization: Bearer TOKEN" -d '{"cliente":"Maria Silva","bairro":"Barra","hora":12,"itens":[{"id":1,"qtd":2},{"id":6,"qtd":1}]}'` | Pedido com total (US03–US10) | `201` com `subtotal`, `total` em centavos (itens − desconto + taxa) |
| D7 | `curl.exe -k https://localhost:8443/pedidos` (sem token) e de novo com token de **cliente** | Segurança | `401` sem token; `403` com perfil errado |
| D8 | Com token da **cozinha**: `curl.exe -k https://localhost:8443/pedidos -H "Authorization: Bearer TOKEN"` e `curl.exe -k -X PATCH https://localhost:8443/pedidos/1/status -H "Content-Type: application/json" -H "Authorization: Bearer TOKEN" -d '{"status":"em preparo"}'` | Fila e status (US12/US13) | Fila sem entregues/cancelados; status muda para `em preparo` |
| D9 | Com token da **admin**: `curl.exe -k https://localhost:8443/relatorios/pedidos.csv -H "Authorization: Bearer TOKEN"` | Relatório de vendas | Download de `pedidos.csv` com `id;data;cliente;bairro;total;status` |

### Como parar e apagar

```bash
docker compose down          # para os containers; .env, certificados e dados ficam
docker compose down --rmi all # se quiser apagar também as imagens baixadas
```

Para recomeçar do zero, apague `data/` dentro do container (`docker compose exec api rm -rf data`) ou suba de novo depois de `docker compose down` — os pedidos e usuários ficam no `data/` do container, não no Postgres.


## Saúde, backup e restauração (v1.1.0)

    npm run api                      # depois abra http://localhost:3000/saude
    npm run backup                   # grava backups/backup-AAAA-MM-DD-HHhMM.json
    npm run restaurar -- backups/<arquivo>.json   # confere o backup sem mexer no banco

A pasta `backups/` tem dados pessoais: nunca vai para o GitHub, o WhatsApp ou o Classroom.
Os passos completos de implantação estão em `docs/runbook-implantacao.md`.
