let pratos = {
            1: 180, // Vegetariano
            2: 230, // Peixe
            3: 250, // Frango
            4: 350  // Carne
        };

        let sobremesas = {
            1: 75,  // Abacaxi
            2: 110, // Sorvete diet
            3: 170, // Mouse diet
            4: 200  // Mouse chocolate
        };

        let bebidas = {
            1: 20,  // Chá
            2: 70,  // Suco de laranja
            3: 100, // Suco de melão
            4: 65   // Refrigerante diet
        };

        // Entrada do usuário
        let prato = parseInt(prompt("Escolha o prato:\n1 - Vegetariano\n2 - Peixe\n3 - Frango\n4 - Carne"));
        let sobremesa = parseInt(prompt("Escolha a sobremesa:\n1 - Abacaxi\n2 - Sorvete diet\n3 - Mouse diet\n4 - Mouse chocolate"));
        let bebida = parseInt(prompt("Escolha a bebida:\n1 - Chá\n2 - Suco de laranja\n3 - Suco de melão\n4 - Refrigerante diet"));

        // Cálculo total
        let total = pratos[prato] + sobremesas[sobremesa] + bebidas[bebida];

        // Saída
        document.write("Total de calorias da refeição: " + total + " kcal");