// tests/regras.test.js - as regras do pedido da Dona Ju, com node:test (NF05)
// Rodar na pasta do repositório: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import * as regras from "../src/regras.js";

test("subtotal: 2 x R$ 12,00 + 1 x R$ 6,00 dá R$ 30,00", () => {
  assert.equal(regras.calcularSubtotal([1200, 600], [2, 1]), 3000);
});

test("bairro fora da área não tem taxa", () => {
  assert.equal(regras.calcularTaxa("Lua"), 0);
});

test("PRIMEIRA10 dá 10% só na primeira compra", () => {
  assert.equal(regras.calcularDesconto(3000, "PRIMEIRA10", true), 300);
  assert.equal(regras.calcularDesconto(3000, "PRIMEIRA10", false), 0);
});

test("horário: 11h em ponto aceita, 22h em ponto recusa", () => {
  assert.equal(regras.dentroDoHorario(11), true);
  assert.equal(regras.dentroDoHorario(22), false);
});

// Os 5 cenários do pedido, os mesmos do src/testar-regras.js
test("1: pedido comum é aceito e dá R$ 83,00", () => {
  const pedido = {
    itens: [{ id: 1, qtd: 2 }, { id: 2, qtd: 1 }, { id: 6, qtd: 1 }],
    bairro: "Barra", hora: 12, primeiraCompra: false, cupom: "",
  };
  assert.equal(regras.motivoDaRecusa(pedido), "");
  assert.equal(regras.calcularTotal(pedido), 8300);
});

test("2: com o cupom na primeira compra dá R$ 59,00", () => {
  const pedido = {
    itens: [{ id: 5, qtd: 2 }],
    bairro: "Rio Vermelho", hora: 19, primeiraCompra: true, cupom: "PRIMEIRA10",
  };
  assert.equal(regras.motivoDaRecusa(pedido), "");
  assert.equal(regras.calcularTotal(pedido), 5900);
});

test("3: abaixo do mínimo é recusado", () => {
  const pedido = {
    itens: [{ id: 6, qtd: 1 }],
    bairro: "Pituba", hora: 12, primeiraCompra: false, cupom: "",
  };
  assert.equal(regras.motivoDaRecusa(pedido), "abaixo do mínimo de R$ 30,00 em itens");
});

test("4: 22h em ponto é recusado", () => {
  const pedido = {
    itens: [{ id: 3, qtd: 1 }],
    bairro: "Itapuã", hora: 22, primeiraCompra: false, cupom: "",
  };
  assert.equal(regras.motivoDaRecusa(pedido), "pedidos só das 11h às 22h");
});

test("5: bairro fora da área é recusado", () => {
  const pedido = {
    itens: [{ id: 4, qtd: 1 }],
    bairro: "Liberdade", hora: 13, primeiraCompra: false, cupom: "",
  };
  assert.equal(regras.motivoDaRecusa(pedido), "não entregamos em Liberdade");
});
