// src/calculo.js - o total de um pedido do delivery
// Dinheiro sempre em centavos inteiros. R$ só na hora de mostrar.
const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

// Cardápio: a posição de cada prato é a mesma nas duas listas
const PRATOS = ["Acarajé", "Moqueca Baiana", "Vatapá", "Caruru", "Bobó de Camarão", "Abará"];
const PRECOS = [2500, 6500, 3000, 2800, 6000, 2000]; // centavos

const PEDIDO_MINIMO = 3000;

// O pedido: quantas unidades de cada prato, na mesma ordem do cardápio
const qtds = [2, 1, 0, 0, 0, 1];
const bairro = "Barra";
const hora = 12;
const primeiraCompra = false; // ainda sem cadastro: é um dado do cenário
const cupom = "";

// Subtotal: preço vezes quantidade, prato por prato
let subtotal = 0;
let totalItens = 0;
for (let i = 0; i < PRECOS.length; i++) {
    if (qtds[i] === 0) {
        continue; // prato que não foi pedido não aparece
    }
    subtotal += PRECOS[i] * qtds[i];
    totalItens += qtds[i];
    console.log(` ${qtds[i]} x ${PRATOS[i]}`);
}
const palavra = totalItens === 1 ? "item" : "itens";
console.log(`${totalItens} ${palavra}: ${reais.format(subtotal / 100)}`);

// taxa de entrega: integrante 2

// Taxa de entrega pelo bairro (0 = não entregamos lá)
let taxa = 0;
switch (bairro) {
case "Rio Vermelho":
taxa = 500;
break;
case "Barra":
taxa = 600;
break;
case "Pituba":
taxa = 700;
break;
case "Itapuã":
taxa = 900;
break;
}

// regras e total: integrante 3
