# Docker do Delivery Baiano (equipe e8)

Como o sistema sobe em produção local: dois containers orquestrados pelo
`compose.yaml` — a **API** (Node/Express) e o **Nginx**, que atende em HTTPS.

## Arquitetura

```
navegador ──HTTPS 8443──> nginx ──HTTP interno──> api:3000
              └──HTTP 8080──> redireciona (301) para HTTPS
```

| Serviço | Imagem | Portas | Função |
|---|---|---|---|
| `api` | build do `Dockerfile` (`node:24-alpine`) | 3000 (só interna) | Express, rotas, regras, persistência em `data/` |
| `nginx` | `nginx:alpine` | 8080→80, 8443→443 | proxy reverso + TLS com certificado autoassinado |

- O certificado fica em `nginx/certs/` (gerado localmente com `openssl`,
  **fora do Git** — está no `.gitignore` e no `.dockerignore`).
- O `.env` entra no container via `env_file` do compose; `DATABASE_URL` é
  obrigatória porque `/saude` e os scripts de backup falam com o Supabase.
- `TZ=America/Bahia` deixa os horários dos pedidos no fuso certo.
- `restart: unless-stopped` nos dois serviços.

## Comandos do dia a dia

```bash
docker compose up -d --build   # sobe (monta a imagem se mudou código)
docker compose ps              # status dos containers
docker compose logs api        # log da API ("Delivery no ar: ...")
docker compose down            # para tudo (apaga o data/ do container)
docker compose exec api node src/criar-usuario.js cozinha "Nome" email senha
```

## Pontos de atenção (aprendidos na marra)

- **O `data/` mora dentro do container**: `docker compose down` + recriar =
  usuários e pedidos de teste somem. Cadastre de novo ou monte volume.
- **Sem `.env` no container** o `process.loadEnvFile()` cai no `catch` — foi
  assim que a linha solta `servidor;` em `src/config/auth.js` derrubou a API
  só no Docker. Bug de boot que não aparece rodando `npm run api` local.
- **Primeiro build é lento** (baixa `node:24-alpine`, `nginx:alpine` e roda
  `npm ci`): numa máquina limpa pode passar de 3 minutos. Depois fica em cache.
- **502 Bad Gateway** = a API caiu; olhe `docker compose logs api` antes de
  mexer no Nginx.
- **Aviso de certificado no navegador é esperado** (autoassinado):
  Avançado → Continuar para localhost.
- Para curl sem navegador: sempre `curl -k` (ignora a validação do
  certificado autoassinado).

## Implantação

O passo a passo completo de publicar do zero está em
`docs/runbook-implantacao.md`; os requisitos de máquina em
`docs/implantacao-requisitos.md`.
