// tests/api.test.js - a API respondendo com o status certo (Aula 29)
// Liga o servidor numa porta livre, faz as requisições e desliga no fim.
// Os testes mandam dados que a API tem que recusar: num projeto completo, nada é gravado.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import jwt from "jsonwebtoken";
import app from "../src/app.js";
import pool from "../src/db.js";
import { SEGREDO_JWT } from "../src/config/auth.js";

let servidor;

before(() => new Promise((pronto) => {
  servidor = app.listen(0, pronto); // 0: o sistema escolhe uma porta livre
}));

after(async () => {
  servidor.close();
  await pool.end(); // fecha as conexões com o banco, senão o teste demora a terminar
});

// Monta o endereço completo: url("/produtos") vira http://localhost:PORTA/produtos
function url(caminho) {
  return `http://localhost:${servidor.address().port}${caminho}`;
}

// Um token de teste, assinado com o segredo do .env, para o perfil pedido
function tokenDe(perfil) {
  return jwt.sign({ id: 999, perfil }, SEGREDO_JWT, { expiresIn: "5m" });
}

test("GET /produtos responde 200 com a lista do cardápio", async () => {
  const resposta = await fetch(url("/produtos"));
  assert.equal(resposta.status, 200);
  const pratos = await resposta.json();
  assert.ok(Array.isArray(pratos), "a resposta precisa ser uma lista");
});

test("rota que não existe responde 404", async () => {
  const resposta = await fetch(url("/rota-que-nao-existe"));
  assert.equal(resposta.status, 404);
});

test("POST /pedidos sem token responde 401", async () => {
  const resposta = await fetch(url("/pedidos"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  assert.equal(resposta.status, 401);
});

test("token adulterado responde 401", async () => {
  const resposta = await fetch(url("/auth/eu"), {
    headers: { Authorization: `Bearer ${tokenDe("cliente")}x` },
  });
  assert.equal(resposta.status, 401);
});

test("cliente pedindo a fila da cozinha responde 403", async () => {
  const resposta = await fetch(url("/pedidos"), {
    headers: { Authorization: `Bearer ${tokenDe("cliente")}` },
  });
  assert.equal(resposta.status, 403);
});

test("cadastro sem aceitar a privacidade responde 400", async () => {
  // Tudo certo, só falta o aceite da privacidade
  const cadastro = {
    nome: "Teste Silva",
    email: `teste${Date.now()}@exemplo.com`, // muda a cada vez: nunca "e-mail já cadastrado"
    telefone: "71999990000",
    senha: "segredo123",
  };
  const resposta = await fetch(url("/auth/cadastro"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cadastro),
  });
  assert.equal(resposta.status, 400);
});

test("GET /saude diz a versão e se o banco responde (Aula 34)", async () => {
  const resposta = await fetch(url("/saude"));
  const corpo = await resposta.json();
  const pacote = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(corpo.versao, pacote.version); // a mesma versão do package.json
  // banco ok: 200; banco fora do ar: 503. Nunca 200 com o banco fora
  assert.equal(resposta.status, corpo.banco === "ok" ? 200 : 503);
});
