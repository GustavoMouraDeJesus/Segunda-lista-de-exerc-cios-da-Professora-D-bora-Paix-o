
        let soma = 0

        for(let pessoas = 1; pessoas <= 20; pessoas ++){
            let idade = parseInt(prompt("Digite a idade da pessoa " + pessoas + ":"))
            soma += idade
        }

        document.write("A soma das idades das 20 pessoas é: " + soma)
