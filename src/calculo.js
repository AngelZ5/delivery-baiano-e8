// src/calculo.js - o total de um pedido do delivery @AngelZ5
// Dinheiro sempre em centavos inteiros. R$ só na hora de mostrar.
const reais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const PRECO_BOBO = 2500;
const PRECO_MOQUECA = 6500;
const PRECO_VATAPA = 3000;

const qtdBobo = 2;
const qtdMoqueca = 1;
const qtdVatapa = 1;

const subtotal =
  PRECO_BOBO * qtdBobo +
  PRECO_MOQUECA * qtdMoqueca +
  PRECO_VATAPA * qtdVatapa;

console.log(`Itens: ${reais.format(subtotal / 100)}`);


// taxa e total: integrante 2 @Enzo dê continuidade apartir daqui

// regras do pedido: integrante 3 @Dalva dê continuidade apartir daqui
