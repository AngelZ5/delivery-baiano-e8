// src/testar-regras.js - confere as regras do regras.js 
// Rodar na pasta do repositório: node src/testar-regras.js 
// console.assert fica quieto quando a regra acerta e avisa quando erra. 

const regras = require("./regras.js"); 

console.log("Testando as regras..."); 

console.assert(regras.calcularSubtotal([1200, 600], [2, 1]) === 3000, "subtotal: 2 x R$ 12,00 + 1 x R$ 6,00"); 
console.assert(regras.calcularTaxa("Lua") === 0, "bairro fora da área não tem taxa"); 
console.assert(regras.calcularDesconto(3000, "PRIMEIRA10", true) === 300, "PRIMEIRA10 dá 10% na primeira compra"); 
console.assert(regras.calcularDesconto(3000, "PRIMEIRA10", false) === 0, "PRIMEIRA10 só vale na primeira compra"); 
console.assert(regras.dentroDoHorario(11) === true, "11h em ponto aceita"); 
console.assert(regras.dentroDoHorario(22) === false, "22h em ponto recusa"); 


console.log("Testando os 5 cenários completos de pedidos..."); 

// --- CENÁRIO 1: Pedido padrão em horário comercial com entrega local ---
const subtotal1 = regras.calcularSubtotal([1500, 2500], [1, 2]); // R$ 65,00
const taxa1 = regras.calcularTaxa("Centro"); // Bairro atendido (Ex: R$ 5,00)
const desc1 = regras.calcularDesconto(subtotal1, "NENHUM", false); 
const total1 = subtotal1 + taxa1 - desc1;
console.assert(regras.dentroDoHorario(14) === true, "Cenário 1: Deveria aceitar 14h");
console.assert(total1 === 7000, "Cenário 1: Total incorreto para itens normais e entrega padrão");

// --- CENÁRIO 2: Pedido fora do horário de funcionamento ---
console.assert(regras.dentroDoHorario(4) === false, "Cenário 2: Deveria recusar pedido às 4h da madrugada");

// --- CENÁRIO 3: Primeira compra com cupom de boas-vindas válido ---
const subtotal3 = regras.calcularSubtotal([5000], [1]); // R$ 50,00
const taxa3 = regras.calcularTaxa("Centro"); // R$ 5,00
const desc3 = regras.calcularDesconto(subtotal3, "PRIMEIRA10", true); // 10% de R$ 50 = R$ 5,00
const total3 = subtotal3 + taxa3 - desc3;
console.assert(desc3 === 500, "Cenário 3: Desconto de primeira compra deveria ser R$ 5,00");
console.assert(total3 === 5000, "Cenário 3: Total final deveria ser R$ 50,00 aplicando o cupom");

// --- CENÁRIO 4: Tentativa de usar cupom de primeira compra sendo cliente antigo ---
const subtotal4 = regras.calcularSubtotal([5000], [1]); 
const desc4 = regras.calcularDesconto(subtotal4, "PRIMEIRA10", false); // Não é primeira compra
console.assert(desc4 === 0, "Cenário 4: Cliente antigo não pode receber desconto do PRIMEIRA10");

// --- CENÁRIO 5: Pedido para bairro fora do raio de entrega ---
const taxa5 = regras.calcularTaxa("Bairro Distante Inexistente");
console.assert(taxa5 === 0, "Cenário 5: Bairro fora da área deve retornar taxa 0 (ou indicar que não entrega)");

console.log("Fim. Se nenhum Assertion failed apareceu acima, tudo passou.");
