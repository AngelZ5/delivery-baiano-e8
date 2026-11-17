    console.log("oi node")

    const PRECO_ACARAJE = 1200;
    const PRECO_COCADA = 600;

    const qtdAcaraje = 2;
    const qtdCocada = 1;

    const subtotal = PRECO_ACARAJE + qtdAcaraje + PRECO_COCADA + qtdCocada;

    console.log(subtotal)

    const reais = new Intl.NumberFormat("pt-BR",
        {
        style: "currency", currency: "BRL"});
    console.log("subtotal: ${reais.format(subtotal / 100")