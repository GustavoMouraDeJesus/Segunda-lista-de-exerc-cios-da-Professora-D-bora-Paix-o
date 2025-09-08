    let cotacao = parseFloat(prompt("Digite a cotação do dólar (R$):"))
    let dolares = parseFloat(prompt("Digite a quantidade de dólares (US$):"))

    let reais = cotacao * dolares

    document.write("Cotação do dólar: R$ " + cotacao.toFixed(2))
    document.write("Quantidade em dólares: US$ " + dolares.toFixed(2))
    document.write("Valor convertido em reais: R$ " + reais.toFixed(2))