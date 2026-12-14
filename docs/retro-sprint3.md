# Retrospectiva da Sprint 3 — Pedido seguro

Data: 13/12/2026 · Equipe e8 (Angel, Enzo, Dalva)

## O que a sprint entregou

- Login com e-mail e senha: hash bcrypt, token JWT de 2h, três perfis
  (cliente, cozinha, admin) conferidos em cada rota protegida.
- Pedidos com dono: o cliente só vê os próprios (`/pedidos/meus`), a cozinha
  vê a fila e muda o status, a admin baixa o relatório.
- LGPD: aceite do aviso de privacidade no cadastro e exclusão de conta com
  anonimização dos dados pessoais.
- Validação de entrada: dado errado volta 400 com mensagem clara, sem token 401,
  perfil errado 403 — provado nas baterias P1–P12 e A1–A8
  (`docs/requisicoes.md`).

## O que deu certo

- A divisão por camadas (rotas → controllers → services → repositórios →
  middlewares) segurou as mudanças: trocar a persistência e adicionar rotas
  não quebrou o resto.
- Os testes de permissão acharam um bug real: `pedidoArquivoRepository` não
  tinha `atualizarStatus` e o PATCH do status respondia 500.
- Dinheiro em centavos inteiros evitou toda a classe de erro de arredondamento.

## O que deu errado

- `src/app.js` registrou o middleware `auditar` antes do `app` existir e a API
  não subia — erro de ordem que só apareceu na integração.
- `src/config/auth.js` ficou com uma linha solta (`servidor;`) que derrubava a
  API dentro do container, onde não existe `.env` — local nunca reproduzia.
- `public/pedido.html` continuou postando formulário url-encoded enquanto a API
  passou a exigir JSON autenticado: a tela ficou quebrada sem ninguém notar.
- `validarPedido` descartava `cupom`, `forma_pagamento`, `endereco` e
  consentimento em silêncio — os requisitos existiam no papel, não no código.
- Preços divergiam entre CSV, HTML e scripts de demonstração até padronizarmos.

## O que fazer diferente

- Subir a API no Docker **cedo** na sprint, não no fim: dois bugs de boot
  (`app.js` e `auth.js`) só apareceram lá.
- Escrever teste de fumaça mínimo (`/saude`, login, pedido) logo após cada
  rota nova — teria pego o `atualizarStatus` faltando antes da bateria P.
- Revisar o que o middleware de validação **descarta**, não só o que aceita:
  campo ignorado em silêncio é requisito perdido.
- Manter uma única fonte de verdade para preço e regra (hoje: `cardapio.csv` +
  `regras.js`) e gerar os exemplos a partir dela.
