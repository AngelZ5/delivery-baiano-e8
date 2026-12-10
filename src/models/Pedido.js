// src/models/Pedido.js - o pedido da Dona Ju como classe
// Valida estoque e pedido mínimo, e calcula o total com as regras do regras.js.
import { ErroValidacao } from "../erros.js";
import * as regras from "../regras.js";
import { ItemPedido } from "./Item-pedido.js";

export default class Pedido {
  #itens = [];

  constructor(bairro, hora, cupom = "", primeiraCompra = false) {
    this.bairro = bairro;
    this.hora = hora;
    this.cupom = cupom;
    this.primeiraCompra = primeiraCompra;
    this.criadoEm = new Date();
  }

  adicionarItem(produto, qtd) {
    if (!produto.temEstoque(qtd)) {
      throw new ErroValidacao(`${produto.nome}: sem estoque para ${qtd}`);
    }
    this.#itens.push(new ItemPedido(produto, qtd));
  }

  // Devolve uma cópia: quem está fora não mexe na lista de verdade
  get itens() {
    return [...this.#itens];
  }

  subtotal() {
    return this.#itens.reduce((soma, item) => soma + item.subtotal(), 0);
  }

  // Lança um erro com o motivo, se o pedido não pode seguir
  validar() {
    if (regras.calcularTaxa(this.bairro) === 0) {
      throw new ErroValidacao(`não entregamos em ${this.bairro}`);
    }
    if (!regras.dentroDoHorario(this.hora)) {
      throw new ErroValidacao("pedidos só das 11h às 22h");
    }
    if (this.subtotal() < regras.PEDIDO_MINIMO) {
      throw new ErroValidacao("abaixo do mínimo de R$ 30,00 em itens");
    }
  }

  // Total: itens, menos o desconto, mais a taxa. Valida antes.
  total() {
    this.validar();
    const subtotal = this.subtotal();
    const desconto = regras.calcularDesconto(
      subtotal,
      this.cupom,
      this.primeiraCompra,
    );
    return subtotal - desconto + regras.calcularTaxa(this.bairro);
  }

    // Total: itens, menos o desconto, mais a taxa. Valida antes.
  total() {
    this.validar();
    const subtotal = this.subtotal();
    const desconto = regras.calcularDesconto(
      subtotal,
      this.cupom,
      this.primeiraCompra,
    );
    return subtotal - desconto + regras.calcularTaxa(this.bairro);
  }

  // Transforma a instância da classe em um objeto simples para salvar no repositório
  paraObjeto() {
    const total = this.total(); // já chama this.validar() automaticamente
    return {
      bairro: this.bairro,
      hora: this.hora,
      cupom: this.cupom,
      primeiraCompra: this.primeiraCompra,
      criadoEm: this.criadoEm,
      itens: this.#itens.map((item) => ({
        produto: item.produto?.nome ?? item.produto,
        qtd: item.qtd,
        subtotal: item.subtotal(),
      })),
      subtotal: this.subtotal(),
      total,
    };
  }
}
