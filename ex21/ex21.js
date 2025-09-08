let valor = parseFloat(prompt("Digite o valor da compra:"))
  let prestacao = valor / 5

  document.write("<p>Valor da compra: R$ " + valor.toFixed(2))
  document.write("<p>Valor de cada prestação (5x sem juros): R$ " + prestacao.toFixed(2))