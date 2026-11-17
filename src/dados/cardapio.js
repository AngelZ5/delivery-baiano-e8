// src/dados/cardapio.js - o cardápio da Dona Ju como array de objetos
// preco em centavos; estoque: quantos tem hoje; ativo: aparece no cardápio hoje

const CARDAPIO = [
  { id: 1, nome: "Acarajé", preco: 2500, estoque: 30, ativo: true },
  { id: 2, nome: "Abará", preco: 2000, estoque: 20, ativo: true },
  { id: 3, nome: "Moqueca Baiana", preco: 6200, estoque: 8, ativo: false },
  { id: 4, nome: "Bobó de camarão", preco: 6000, estoque: 10, ativo: true },
  { id: 5, nome: "Vatapá", preco: 3000, estoque: 15, ativo: false },
  { id: 6, nome: "Cocada", preco: 700, estoque: 40, ativo: true },
  { id: 7, nome: "Caruru", preco: 2800, estoque: 15, ativo: true },
];

// Devolve o produto com esse id, ou undefined se não existir
function buscarProduto(id) {
  return CARDAPIO.find((produto) => produto.id === id);
}

// Devolve só os produtos ativos hoje
function listarAtivos() {
  return CARDAPIO.filter((produto) => produto.ativo);
}

module.exports = { CARDAPIO, buscarProduto, listarAtivos };
