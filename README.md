# delivery-baiano-e8
Sistema de pedidos de um delivery de comida baiana: o cliente monta o
pedido, a cozinha atualiza o status e a administradora cuida do cardápio.

## Integrantes
| Nome | Usuário no GitHub |
|Angel Silva de Santana|@AngelZ5|
|Enzo Alberto Amparo Ferreira |@enzoalbertoamparoferreira |
|Dalva Vitoria Gomes | @dalvitoria
## Como rodar
Precisa do Node.js 26.
## Situação
Sprint 1 - Cardápio no ar. Scrum Master: (Angel Santana)

## Como rodar

Na pasta do repositório:

    npm install
    npm start        # monta dois pedidos com as classes
    npm run dev      # o mesmo, rodando de novo cada vez que salvar
    npm test         # confere as regras e o cardápio
    node src/pedido-agora.js   # um pedido com a hora de agora

## Bibliotecas

| Biblioteca | Versão | Para quê | Licença |
|---|---|---|---|
| dayjs | ^1.11.23 | data e hora do pedido em português | MIT |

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
|---|---|---|---|
| 1 | Apaguei a pasta data e rodei node src/listar-pedidos.js | 0 pedido(s) no arquivo | sim, deu certo|
| 2 | node src/salvar-pedido.js | Pedido 1 gravado: 3 pratos, R$ 46,00 | |
| 3 | node src/salvar-pedido.js de novo | Pedido 2 gravado | |
| 4 | Fechei o terminal, abri outro e rodei node src/listar-pedidos.js | 2 pedido(s) no arquivo, #1 e #2 | |
| 5 | Busquei o pedido 99 | O pedido 99 não existe | |
