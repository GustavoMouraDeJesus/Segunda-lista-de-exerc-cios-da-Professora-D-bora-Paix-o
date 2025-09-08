let IPI = parseInt(prompt("Digite a porcentagem do IPI"))

        let codigo1 = parseInt(prompt("Digite o código da peça 1"))
        let quantidade1 = parseInt(prompt("Digite a quantidade de peças 1"))
        let valor1 = parseFloat(prompt("Digite o valor da peça 1"))

        let codigo2 = parseInt(prompt("Digite o código da peça 2"))
        let quantidade2 = parseInt(prompt("Digite a quantidade de peças 2"))
        let valor2 = parseFloat(prompt("Digite o valor da peça 2"))

        let total = (valor1 * quantidade1 + valor2 * quantidade2)

        let totalIPI = total * (IPI / 100 + 1)
        
        document.write("O valor total a ser pago é de: R$" + total + " e o valor total a ser pago já com o valor do IPI é de: R$ " + totalIPI.toFixed(2))
