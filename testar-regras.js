import * as regras from "./regras.js";

console.log("Testando as regras...");

// Cada regra sozinha, com dados de exemplo
console.assert(
  regras.calcularSubtotal([1200, 600], [2, 1]) === 3000,
  "subtotal: 2 x R$ 12,00 + 1 x R$ 6,00",
);

console.assert(
  regras.calcularTaxa("Lua") === 0,
  "bairro fora da área não tem taxa",
);

console.assert(
  regras.calcularDesconto(3000, "PRIMEIRA10", true) === 300,
  "PRIMEIRA10 dá 10% na primeira compra",
);

console.assert(
  regras.calcularDesconto(3000, "PRIMEIRA10", false) === 0,
  "PRIMEIRA10 só vale na primeira compra",
);

console.assert(regras.dentroDoHorario(11) === true, "11h em ponto aceita");

console.assert(regras.dentroDoHorario(22) === false, "22h em ponto recusa");

console.assert(
  regras.subtotalDosItens([{ id: 1, qtd: 2 }, { id: 6, qtd: 1 }]) === 5700,
  "itens: 2 Acarajés + 1 Cocada",
);

// Os 5 cenários do pedido. A conta de cada um foi feita no papel antes.
// Cardápio: 1 Acarajé 2500, 2 Abará 2000, 3 Moqueca 6500, 4 Bobó 6000 (inativo),
// 5 Vatapá 3000, 6 Cocada 700. Taxas: Rio Vermelho 500, Barra 600, Pituba 700, Itapuã 900.
const pedido1 = {
  itens: [{ id: 1, qtd: 2 }, { id: 2, qtd: 1 }, { id: 6, qtd: 1 }],
  bairro: "Barra",
  hora: 12,
  primeiraCompra: false,
  cupom: "",
};
const pedido2 = {
  itens: [{ id: 5, qtd: 2 }],
  bairro: "Rio Vermelho",
  hora: 19,
  primeiraCompra: true,
  cupom: "PRIMEIRA10",
};
const pedido3 = {
  itens: [{ id: 6, qtd: 1 }],
  bairro: "Pituba",
  hora: 12,
  primeiraCompra: false,
  cupom: "",
};
const pedido4 = {
  itens: [{ id: 3, qtd: 1 }],
  bairro: "Itapuã",
  hora: 22,
  primeiraCompra: false,
  cupom: "",
};
const pedido5 = {
  itens: [{ id: 4, qtd: 1 }],
  bairro: "Liberdade",
  hora: 13,
  primeiraCompra: false,
  cupom: "",
};

// 1: R$ 77,00 em itens + R$ 6,00 da Barra = R$ 83,00
console.assert(regras.motivoDaRecusa(pedido1) === "", "1: pedido comum é aceito");
console.assert(regras.calcularTotal(pedido1) === 8300, "1: total R$ 83,00");
// 2: R$ 60,00 - R$ 6,00 do cupom + R$ 5,00 do Rio Vermelho = R$ 59,00
console.assert(regras.motivoDaRecusa(pedido2) === "", "2: com o cupom é aceito");
console.assert(regras.calcularTotal(pedido2) === 5900, "2: total R$ 59,00 com o cupom");
console.assert(
  regras.motivoDaRecusa(pedido3) === "abaixo do mínimo de R$ 30,00 em itens",
  "3: abaixo do mínimo",
);
console.assert(
  regras.motivoDaRecusa(pedido4) === "pedidos só das 11h às 22h",
  "4: 22h em ponto",
);
console.assert(
  regras.motivoDaRecusa(pedido5) === "não entregamos em Liberdade",
  "5: fora da área",
);

console.log("Fim. Se nenhum Assertion failed apareceu acima, tudo passou.");
