// public/js/cardapio.js - o cardápio vem da API, e não mais escrito à mão
const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

async function mostrarCardapio() {
  const lista = document.querySelector("#cardapio-api");
  const corpoTabela = document.querySelector("#precos-corpo");
  const resposta = await fetch("/produtos");
  const pratos = await resposta.json();
  for (const prato of pratos) {
    const item = document.createElement("li");
    const nome = document.createElement("h3");
    nome.textContent = prato.nome; // textContent, nunca innerHTML: lembra do XSS da Aula 25
    const preco = document.createElement("p");
    const valor = document.createElement("strong");
    valor.textContent = reais.format(prato.preco / 100); // preço em centavos: divide por 100
    preco.append(valor);
    item.append(nome, preco);
    lista.append(item);

    const linha = document.createElement("tr");
    const celulaNome = document.createElement("td");
    celulaNome.textContent = prato.nome;
    const celulaPreco = document.createElement("td");
    celulaPreco.textContent = reais.format(prato.preco / 100);
    linha.append(celulaNome, celulaPreco);
    corpoTabela.append(linha);
  }
}
mostrarCardapio();
