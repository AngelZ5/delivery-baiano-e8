// src/demo-pedido.js - monta pedidos com as classes Produto e Pedido
// Rodar na pasta do repositório: node src/demo-pedido.js

import { Produto } from "./models/Produto.js";
import { Pedido } from "./models/Pedido.js";

const reais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

// Produtos atualizados conforme o cardápio HTML (valores em centavos)
const acaraje = new Produto(1, "Acarajé", 2500, 30);
const abara = new Produto(2, "Abará", 2000, 20);
const caruru = new Produto(3, "Caruru", 2800, 15);
const bobo = new Produto(4, "Bobo de camarão", 6000, 0, false); // Mantido indisponível para o teste de erro
const vatapa = new Produto(5, "Vatapá", 3000, 15);
const cocada = new Produto(6, "Cocada", 700, 40);
const moquecaBaiana = new Produto(7, "Moqueca Baiana", 6200, 10);

const pedido1 = new Pedido("Barra", 12);
pedido1.adicionarItem(acaraje, 2); // 2 x R$ 25,00 = R$ 50,00
pedido1.adicionarItem(abara, 1); // 1 x R$ 20,00 = R$ 20,00
pedido1.adicionarItem(cocada, 1); // 1 x R$ 7,00  = R$ 7,00

for (const item of pedido1.itens) {
  console.log(`${item.qtd} x ${item.produto.nome}`);
}
console.log(`Total: ${reais.format(pedido1.total() / 100)}`);

const pedido2 = new Pedido("Rio Vermelho", 19, "PRIMEIRA10", true);
pedido2.adicionarItem(vatapa, 2); // 2 x R$ 30,00 = R$ 60,00

console.log(`Pedido 2: ${reais.format(pedido2.total() / 100)}`);

// Asserções ajustadas para os novos valores (+ taxas do HTML: Barra R$ 6,00 | Rio Vermelho R$ 5,00)
console.assert(
  pedido1.total() === 8300,
  "pedido 1: R$ 83,00 (77,00 itens + 6,00 entrega)",
);
console.assert(
  pedido2.total() === 5900,
  "pedido 2: R$ 59,00 com o cupom (60,00 - 6,00 desconto + 5,00 entrega)",
);

// Tire o // de uma linha por vez para ver cada erro:
// pedido1.adicionarItem(bobo, 1);
// new Pedido('Pituba', 12).total();
// new Produto(8, 'Cocada grande', -800, 10);
