
        let nomemaisnovo = ""
        let idademaisnovo = Infinity

        for (let i = 1; i <= 10; i++){
            let nome = (prompt("Digite o nome da pessoa " + i + ":"))
            let idade = parseInt(prompt("Digite a idade de " + nome + ":"))
        if(idade < idademaisnovo){
            nomemaisnovo = nome
            idademaisnovo = idade
        }
    }
    document.write("A pessoa mais nova é: " + nomemaisnovo + "e ele tem " + idademaisnovo + " anos")
