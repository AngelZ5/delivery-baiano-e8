// src/regras.js - as regras do pedido da Dona Ju, em funções
// Dinheiro sempre em centavos inteiros.
// Nenhuma função daqui escreve na tela: recebe dados e devolve um resultado.
// Os preços agora vêm do cardápio
const { buscarProduto } = require("./dados/cardapio.js");
const PEDIDO_MINIMO = 3000;
// Soma preço vezes quantidade, prato por prato
function calcularSubtotal(precos, qtds) {
  let subtotal = 0;
  for (let i = 0; i < precos.length; i++) {
    subtotal += precos[i] * qtds[i];
  }
  return subtotal;
}
// Soma os itens do pedido: [{ id, qtd }, ...], com o preço do cardápio
function subtotalDosItens(itens) {
return itens.reduce((soma, item) => soma + buscarProduto(item.id).preco * item.qtd, 0);
}

// Taxa de entrega pelo bairro; 0 quer dizer que não entregamos lá
function calcularTaxa(bairro) {
  switch (bairro) {
    case "Rio Vermelho":
      return 500;
    case "Barra":
      return 600;
    case "Pituba":
      return 700;
    case "Itapuã":
      return 900;
    default:
      return 0;
  }
}
//Integrante 2

// Cupom PRIMEIRA10: 10% nos itens, só na primeira compra
function calcularDesconto(subtotal, cupom, primeiraCompra) {
  const valeCupom = cupom === "PRIMEIRA10" && primeiraCompra;
  return valeCupom ? Math.round((subtotal * 10) / 100) : 0;
}
// Pedidos das 11h às 22h; 22h em ponto já recusa
function dentroDoHorario(hora) {
  return hora >= 11 && hora < 22;
} // integrante 2

// Devolve o motivo da recusa, ou "" quando o pedido pode seguir
function motivoDaRecusa(pedido) {
  if (calcularTaxa(pedido.bairro) === 0) {
    return `não entregamos em ${pedido.bairro}`;
  }
  if (!dentroDoHorario(pedido.hora)) {
    return "pedidos só das 11h às 22h";
  }
  if (subtotalDosItens(pedido.itens) < PEDIDO_MINIMO) {
    return "abaixo do mínimo de R$ 30,00 em itens";
  }
  return "";
}
// Total: itens, menos o desconto, mais a taxa de entrega
function calcularTotal(pedido) {
  const subtotal = subtotalDosItens(pedido.itens);
  const desconto = calcularDesconto(
    subtotal,
    pedido.cupom,
    pedido.primeiraCompra,
  );
  const taxa = calcularTaxa(pedido.bairro);
  return subtotal - desconto + taxa;
}

module.exports = {
  calcularSubtotal,
  subtotalDosItens,
  calcularTaxa,
  calcularDesconto,
  dentroDoHorario,

  motivoDaRecusa,
  calcularTotal,
};
