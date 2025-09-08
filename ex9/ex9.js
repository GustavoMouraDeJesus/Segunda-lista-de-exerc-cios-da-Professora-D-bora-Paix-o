
        let funcionario = parseFloat(prompt("Qual o seu salario atual?"))
        minimo = 1212
        let salariosminimos = (funcionario / minimo)

        document.write("Você recebe aproximadamente R$ " + salariosminimos.toFixed(2))
