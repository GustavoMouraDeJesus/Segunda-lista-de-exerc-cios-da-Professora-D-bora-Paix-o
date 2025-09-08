
        let numeros = 0

        for ( let i = 1; i <=20; i++){
            let numero = parseInt(prompt("Digite o " + i + "º número"))
            if(numero > 8 ){
                numeros++;
            }
        }if (numeros > 0 ){
            document.write("A quantidade de números maiores que 8 é: " + numeros)
        }else{
            (document.write("Nenhum número é maior que 8"))
        }
        
        
