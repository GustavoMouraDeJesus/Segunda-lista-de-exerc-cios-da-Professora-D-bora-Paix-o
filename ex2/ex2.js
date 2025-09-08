let numero = parseInt(prompt("Digite um número: "))
        let mensagem = ("O número " + numero + " é divisível por: <br>")

        if (numero % 10 === 0){
            mensagem += "- 10<br>"
        }if (numero % 5 === 0){
            mensagem += "- 5<br>"
        }if (numero % 2 === 0){
            mensagem += "- 2<br>"
        }if ( numero % 10 !== 0 && numero % 5 !== 0 && numero % 2 !== 0 ){
            mensagem = "O número " + numero + " não é divisível por 10, 5 ou 2.";
        }

        document.write(mensagem)