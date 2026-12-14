# Roteiro da apresentação — Delivery Baiano (equipe e8)

Pitch de **10 minutos** na máquina do professor, sistema no Docker atrás do Nginx com HTTPS.
Divisão do tempo: **Problema 1min · Solução 2min · Demo 5min · Aprendizados 2min**.

Integrantes: **Angel** (Scrum Master), **Enzo**, **Dalva** — ajustem quem fala o quê
conforme o que cada um fez de verdade (as perguntas podem ir para qualquer um).

**Regra de ouro:** TODA chamada da demo vai para `https://localhost:8443` com `curl -k`.
`localhost:3000` é só para `npm run api` local — não misture.

---

## ANTES DAS 08:00 — Preparação (fora do pitch)

Faça tudo isso antes da equipe ser chamada. Os 3 minutos de "subir o sistema"
da apresentação são só para `docker compose up` + abrir o navegador.

- [ ] `git clone https://github.com/AngelZ5/delivery-baiano-e8.git && cd delivery-baiano-e8`
- [ ] `git checkout v1.1.0` (tag da apresentação — criar depois do merge do `feat/saude`)
- [ ] `cp .env.example .env` → preencher `JWT_SEGREDO` (aleatório) e `DATABASE_URL` (**obrigatória**: a rota `/saude` e os scripts de backup falam com o Supabase)
- [ ] Certificado (uma vez só, se a pasta `nginx/certs/` não existir):
  ```bash
  mkdir -p nginx/certs
  openssl req -x509 -newkey rsa:2048 -nodes -keyout nginx/certs/chave.pem \
    -out nginx/certs/certificado.pem -days 365 -subj "/CN=localhost"
  ```
- [ ] `docker compose up -d --build` → `docker compose ps` tem que mostrar `api` e `nginx` **Up**
- [ ] `docker compose logs api` → procurar `Delivery no ar: http://localhost:3000`
- [ ] `curl.exe -k https://localhost:8443/saude` → `{"status":"ok","versao":"1.1.0","banco":"ok",...}`
- [ ] `curl.exe -k https://localhost:8443/produtos` → 6 pratos
- [ ] **Criar os 4 usuários de teste** (os dados ficam em `data/` do container — somem se o container for recriado):
  ```bash
  curl.exe -k -s -X POST https://localhost:8443/auth/cadastro -H "Content-Type: application/json" \
    -d '{"nome":"Joana","email":"joana@email.com","telefone":"71999990000","senha":"senha-de-teste-1","aceitouPrivacidade":true}'
  curl.exe -k -s -X POST https://localhost:8443/auth/cadastro -H "Content-Type: application/json" \
    -d '{"nome":"Carlos","email":"carlos@email.com","senha":"senha-de-teste-2","aceitouPrivacidade":true}'
  docker compose exec api node src/criar-usuario.js cozinha "Cozinha" cozinha@delivery.com senha-de-teste-3
  docker compose exec api node src/criar-usuario.js admin "Dona Ju" ju@delivery.com senha-de-teste-4
  ```
- [ ] **Pegar os 4 tokens no Git Bash e deixar o terminal aberto** (as variáveis morrem com ele):
  ```bash
  login() {
    curl -k -s -X POST https://localhost:8443/auth/login -H "Content-Type: application/json" \
      -d "{\"email\":\"$1\",\"senha\":\"$2\"}" | sed -E 's/.*"token":"([^"]*)".*/\1/'
  }
  JOANA=$(login joana@email.com senha-de-teste-1)
  CARLOS=$(login carlos@email.com senha-de-teste-2)
  COZINHA=$(login cozinha@delivery.com senha-de-teste-3)
  JU=$(login ju@delivery.com senha-de-teste-4)
  echo "JOANA: $JOANA"   # tem que começar com eyJ — se mostrar {"erro"...}, rode os cadastros de novo
  ```
- [ ] **Ensaio cronometrado completo** — o pitch tem 10 min cravados. Passou, a demo morre na metade.
- [ ] Celular: abrir `https://localhost:8443` no DevTools (F12 > modo dispositivo) — a página é responsiva.
- [ ] Plano B pronto: prints da validação + `npm test` + código aberto no VS Code.

---

## O PITCH — falas e comandos na ordem

### PARTE 1 — Problema (1 min) · Fala de **Angel**

> "Desorganização (pauso 2 segundos), É um dos problemas que mais afeta grande parte da sociedade, A desorganização é capaz de falir negócios inteiros, Mas, existe uma forma de solucionar a desorganização, Sistemas, e nós fizemos isso. A Dona Ju, dona de um empreendimento. tem um delivery de comida baiana. agora imagine, pedido chegava por WhatsApp, ela anotava no caderno,
> o preço combinado na hora — errava valor, perdia pedido e não sabia quanto vendeu no dia.
> Ela precisava de um sistema onde o cliente monta o pedido, vê o total antes de confirmar,
> a cozinha acompanha a fila e ela fecha o caixa com um relatório."

*(Sem tela. Entra direto na solução.)*

### PARTE 2 — Solução (2 min) · Fala de **Dalva** (backend) + **Enzo** (frontend/entrega)

> **Dalva:** "A gente construiu uma API em Node/Express com camadas — rotas, controllers,
> services e repositório — e um site estático servido pelo mesmo servidor. Login com JWT,
> três perfis — cliente, cozinha e admin — e senha guardada só como hash bcrypt. Tudo que
> é dinheiro é centavo inteiro no código, nunca decimal."

> **Enzo:** "O cardápio é uma página de verdade, com visual próprio, modo escuro e
> funcionando no celular. Publicamos com Docker: a API e o Nginx sobem em containers,
> e o Nginx atende por HTTPS. Um estranho consegue rodar do zero seguindo o README."

*(Transição para a demo — Angel assume o terminal.)*

### PARTE 3 — Demonstração ao vivo (5 min) · **Angel no terminal, Dalva e Enzo comentam**

Janela total: **5 minutos**. Os comandos abaixo já estão prontos — é só colar.
`ID_PED` = o id que aparecer no `201` da Etapa 3 (anote ou use `1` se for o primeiro pedido do dia).

---

**Etapa D1 — Cardápio (US01/US02) · ~40s · Fala de Enzo**

Abrir `https://localhost:8443/` no navegador (aceitar o aviso do certificado — "é autoassinado, é esperado").

> "Esse é o cardápio que o cliente vê. Ele não é fixo no HTML — a página chama a API.
> Repare que o Bobó de camarão sumiu porque está sem estoque hoje."

Prova no terminal:
```bash
curl.exe -k https://localhost:8443/produtos
```
> "E aqui a mesma lista em JSON, com o preço em centavos — Acarajé 2500, sem erro de float."

---

**Etapa D2 — Conta e LGPD (US16/US18) · ~40s · Fala de Dalva**

```bash
curl.exe -k https://localhost:8443/auth/eu -H "Authorization: Bearer $JOANA"
```

> "A Joana entrou com e-mail e senha e recebeu um token JWT. Olha o /auth/eu: os dados dela,
> sem a senha — a senha nunca sai da API, só o hash bcrypt fica gravado. E o cadastro público
> sempre nasce 'cliente': ninguém se promove a admin pelo formulário. Pela LGPD, a conta só
> é criada com o aceite do aviso de privacidade — sem ele, a API recusa com 400."

*(Se quiser mostrar a prova do perfil forçado: tentar cadastro com `"perfil":"admin"` → volta `cliente`. Só se sobrar tempo.)*

---

**Etapa D3 — Montar o pedido e ver o total (US03–US08) · ~1min · Fala de Angel**

```bash
curl.exe -k -X POST https://localhost:8443/pedidos \
  -H "Content-Type: application/json" -H "Authorization: Bearer $JOANA" \
  -d '{"cliente":"Joana","bairro":"Barra","hora":12,"itens":[{"id":1,"qtd":2},{"id":6,"qtd":1}]}'
```

> "2 Acarajés e 1 Cocada para a Barra: subtotal 5700 centavos, taxa da Barra 600,
> total 6300 — calculado no servidor com inteiros. E as regras recusam na hora:
> bairro fora da área, fora do horário das 11h às 22h, abaixo do mínimo de R$ 30."

**Anote o `id` do pedido** para as próximas etapas.

*(Só se sobrar tempo — as três recusas, cada uma `400`: `"bairro":"Liberdade"`, `"hora":23`, só 1 Cocada.)*

---

**Etapa D4 — Pedido gravado, preço do dia (US09/US10) · ~30s · Fala de Dalva**

```bash
curl.exe -k https://localhost:8443/pedidos/meus -H "Authorization: Bearer $JOANA"
```

> "O pedido ficou gravado com o preço do dia congelado em cada item — se o cardápio
> mudar amanhã, esse pedido não muda. E a Joana só vê os pedidos dela."

---

**Etapa D5 — Cozinha na fila (US12/US13) · ~50s · Fala de Enzo**

```bash
curl.exe -k https://localhost:8443/pedidos -H "Authorization: Bearer $COZINHA"
curl.exe -k -X PATCH https://localhost:8443/pedidos/ID_PED/status \
  -H "Content-Type: application/json" -H "Authorization: Bearer $COZINHA" \
  -d '{"status":"em preparo"}'
```

> "A cozinha tem uma fila própria: recebidos e em preparo, sem entregues e cancelados.
> Ela avançou o status para 'em preparo' — e o pedido da Joana reflete na hora."

---

**Etapa D6 — Segurança (US17 + NF) · ~1min · Fala de Dalva**

```bash
curl.exe -k https://localhost:8443/pedidos                                  # sem token
curl.exe -k https://localhost:8443/pedidos -H "Authorization: Bearer $JOANA" # cliente na fila
curl.exe -k https://localhost:8443/pedidos/ID_PED -H "Authorization: Bearer $CARLOS" # pedido alheio
```

> "Sem token: 401. Perfil errado: 403. E o Carlos nem espiar o pedido da Joana consegue —
> o serviço confere o dono."

Hash da senha:
```bash
docker compose exec api cat data/usuarios.json
```
> "E no arquivo só existe o hash bcrypt, começando com $2. Nem a Dona Ju lê a senha de ninguém."

---

**Etapa D7 — Admin e relatório (US15) · ~30s · Fala de Angel**

```bash
curl.exe -k https://localhost:8443/relatorios/pedidos.csv -H "Authorization: Bearer $JU"
```

> "Só a admin baixa o relatório do mês — a planilha que a Dona Ju usa para fechar o caixa.
> E se a cozinha ou o cliente tentarem, é 403 — a rota é só dela."

*(Opcional, se sobrar ~20s: mostrar `docker compose ps` — "isso tudo rodando em dois containers, API + Nginx, atrás de HTTPS".)*

---

### PARTE 4 — Aprendizados (2 min) · Todos falam um pouco

> **Angel:** "O que deu certo: camadas separadas, dinheiro em centavos, testes automatizados —
> o `npm test` roda a API inteira em segundos. O que deu errado: no começo a API nem ligava
> por causa de uma ordem errada de middleware, e os preços do cardápio divergiam entre o
> CSV, o HTML e os scripts — a gente padronizou tudo no HTML e corrigiu as fontes."

> **Dalva:** "O que faria diferente: a persistência ficou em arquivos JSON em vez do
> Postgres desde o início — com mais tempo, o banco seria a base desde a Sprint 1."

> **Enzo:** "E a tela de pedido antiga ficou para trás quando a API passou a exigir login —
> hoje o pedido é pela API; uma próxima versão ligaria o formulário ao fluxo autenticado."

**Fechamento (Angel):**

> "É isso: um delivery de verdade, do cardápio ao relatório, rodando em Docker com HTTPS,
> com login, perfis e LGPD. Obrigado!"

---

## Se algo falhar no meio

| Sintoma | Ação imediata |
|---|---|
| `{"erro":"e-mail ou senha inválidos"}` no login | Rodar os cadastros da seção ANTES DE NOVO (container recriado apaga `data/`) |
| `401 token inválido ou vencido` | Rodar o bloco `login()` de novo no mesmo terminal |
| Nginx 502 / api reiniciando | `docker compose logs api` — se crashou, plano B: `npm test` + prints + código |
| Qualquer comando travar | Não depurar ao vivo — pular para a próxima etapa ou plano B |
| Tempo estourando | Pular D4/D5 ou as recusas opcionais; nunca pular D6 (segurança é 15% da nota) |

## Checklist final (véspera)

- [ ] Tag `v1.1.0` criada na `main` (depois do merge do `feat/saude`)
- [ ] Ensaio cronometrado ≤ 10 min
- [ ] `npm test` verde
- [ ] 4 usuários criados e 4 tokens `eyJ...` no terminal
- [ ] `https://localhost:8443` abrindo o cardápio no navegador
- [ ] Modo dispositivo testado (celular na rubrica de implantação)
- [ ] Plano B: prints + teste + VS Code abertos em abas prontas
