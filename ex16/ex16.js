let soma = 0

        for(let pessoas = 1; pessoas <= 20; pessoas ++){
            let idade = parseInt(prompt("Digite a idade da pessoa " + pessoas + ":"))
            soma += idade
            media = soma / 20
        }

        document.write("A média das idades das 20 pessoas é: " + media)
