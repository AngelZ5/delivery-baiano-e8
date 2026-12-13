# Requisitos de implantação - Delivery Baiano (equipe e8)

O que a máquina precisa ter para o Delivery subir do zero. O passo a passo está no
`docs/runbook-implantacao.md`.

## Software

| Item | Versão mínima | Para quê |
|---|---|---|
| Git (com Git Bash no Windows) | 2.40 | `git clone` e `git checkout` da tag |
| Docker Desktop (com Docker Compose) | 4.x | montar a imagem e subir API + Nginx |
| OpenSSL (vem no Git Bash) | 3.x | gerar o certificado autoassinado |
| Navegador | atual | abrir `https://localhost:8443` (o aviso do certificado é esperado) |
| Node.js (opcional) | 22 | só para `npm test`, `npm run backup` e scripts fora do Docker |

## Rede e portas

| Porta | Serviço |
|---|---|
| 8443 | Nginx com HTTPS (entrada do sistema) |
| 8080 | Nginx HTTP, redireciona para HTTPS |
| 3000 | API, só dentro da rede do Docker (não exposta) |

Internet liberada para: Docker Hub (imagens `node` e `nginx`), registry do npm (no build) e o
host do Session pooler do Supabase (porta 5432).

## Configuração (.env)

Criado na hora, a partir do `.env.example`, pela dona do Supabase. Nunca vai para o Git, o
grupo ou o Classroom; é apagado no fim.

| Variável | O que é |
|---|---|
| `DATABASE_URL` | URI do Session pooler (Supabase > Connect), com a senha do banco |
| `JWT_SEGREDO` | texto longo e aleatório que assina os tokens |
| `JWT_VALIDADE` | validade do token (ex.: `2h`) |

## Banco

No Supabase, o `db/supabase.sql` rodado no SQL Editor (cria `usuarios` e `pedidos`).
Contas de cozinha e admin criadas com `node src/criar-usuario.js` (dentro do container:
`docker compose exec api node src/criar-usuario.js admin "Nome" email senha`); cliente pelo
`POST /auth/cadastro`.

## Hardware

Qualquer computador que rode o Docker Desktop: 4 GB de RAM livres e 2 GB de disco para as imagens.

## Versão

Apresentamos a tag `v1.1.0`. Conferência: `curl -k https://localhost:8443/saude` responde
`"versao":"1.1.0"`.
