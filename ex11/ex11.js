
    // Entrada de dados
    let nome = prompt("Digite o nome do vendedor:")
    let salarioFixo = parseFloat(prompt("Digite o salário fixo do vendedor:"))
    let vendas = parseFloat(prompt("Digite o total de vendas no mês (em R$):"))

    // Cálculo da comissão (15% sobre as vendas)
    let comissao = vendas * 0.15

    // Salário final
    let salarioFinal = salarioFixo + comissao

    // Saída dos resultados
    document.writeln("Nome do vendedor:</strong> " + nome)
    document.writeln("Salário fixo:</strong> R$ " + salarioFixo.toFixed(2))
    document.writeln("Total de vendas:</strong> R$ " + vendas.toFixed(2))
    document.writeln("Salário final no mês:</strong> R$ " + salarioFinal.toFixed(2))
  