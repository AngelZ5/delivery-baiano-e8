# Frameworks e bibliotecas - Delivery Baiano (equipe e8)

| O quê | Versão | Para que usamos | Por que escolhemos |
|---|---|---|---|
| Node.js | 22 ou mais novo (imagem `node:24-alpine`) | roda a API | JavaScript no servidor; `--watch`, `node:test` e `process.loadEnvFile` sem biblioteca extra |
| Express | 5 | rotas, middlewares e respostas HTTP | o mais usado com Node; no Express 5 o erro de função `async` chega sozinho no tratador de erros |
| pg | 8 | conversa com o PostgreSQL do Supabase | driver oficial; consultas com parâmetros (`$1`) contra SQL injection |
| bcryptjs | 3 | hash da senha | salt e custo embutidos; nunca guardamos o texto da senha |
| jsonwebtoken | 9 | token do login (JWT) | API sem sessão no servidor; o perfil vai dentro do token |
| dayjs | 1 | data e hora dos pedidos | API simples para formatar e comparar datas |
| node:test | nativo | testes automáticos (`npm test`) | já vem no Node, sem instalar nada |
| PostgreSQL (Supabase) | 16+ | banco de dados na nuvem | relacional, gratuito no Supabase, com Session pooler |
| Docker / Docker Compose | - | sobe a API e o Nginx em containers | sobe igual em qualquer máquina, do zero, com um comando |
| Nginx | `nginx:alpine` | proxy na frente da API, HTTPS na porta 8443 | termina o TLS e redireciona o HTTP (8080) para HTTPS |

Segurança das dependências: rodamos `npm audit` (resultado no README). Versões travadas no
`package-lock.json`; a imagem instala com `npm ci --omit=dev`.
