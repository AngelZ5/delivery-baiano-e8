const regras = require("./regras.js");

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

// Os 5 cenários do pedido. A conta de cada um foi feita no papel antes.
const pedido1 = {
  itens: [2, 1, 0, 0, 0, 1],
  bairro: "Barra",
  hora: 12,
  primeiraCompra: false,
  cupom: "",
};
const pedido2 = {
  itens: [0, 0, 0, 0, 2, 0],
  bairro: "Rio Vermelho",
  hora: 19,
  primeiraCompra: true,
  cupom: "PRIMEIRA10",
};
const pedido3 = {
  itens: [1, 0, 0, 0, 0, 1],
  bairro: "Pituba",
  hora: 12,
  primeiraCompra: false,
  cupom: "",
};
const pedido4 = { qtds: [0, 0, 1, 0, 0, 0], bairro: "" }; // complete o restante do objeto se necessário

console.log("Fim. Se nenhum Assertion failed apareceu acima, tudo passou.");
