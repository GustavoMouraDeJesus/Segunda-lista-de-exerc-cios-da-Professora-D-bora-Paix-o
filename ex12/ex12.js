let num1 = parseInt(prompt("Digite o primeiro número entre 1 e 15"))
        let num2 = parseInt(prompt("Digite o segundo número entre 1 e 15"))
        
        let soma = 0

        if(num1 >= 1 && num1 <= 15){
            soma += num1
        }else{
            alert("O número " + num1 + " não esta entre 1 e 15")
        }

        if(num2 >= 1 && num2 <= 15){
            soma += num2
        }else{
            alert("O número " + num2 + " não esta entre 1 e 15")
        }

        document.write("A soma dos números é: " + soma)
