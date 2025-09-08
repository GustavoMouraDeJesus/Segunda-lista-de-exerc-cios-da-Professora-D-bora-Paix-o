 let maiorIdade = 0
        let menorIdade = 0

        for(let pessoas = 1; pessoas <= 20; pessoas ++){
            let idade = parseInt(prompt("Digite a idade da pessoa " + pessoas + ":"))
            if(idade < 18) {
                menorIdade += 1
            } else {
                maiorIdade += 1
            }
        }

        document.write("Temos " + menorIdade + " pessoas menores de idade e " + maiorIdade + " pessoas maiores de idade")
