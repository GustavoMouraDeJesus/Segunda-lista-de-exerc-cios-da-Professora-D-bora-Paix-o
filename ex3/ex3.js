let medio = parseFloat(prompt("Digite o saldo médio do último ano: "))

let cretido = 0

if (medio <= 200) {
      credito = 0;
    } else if (medio <= 400) {
      credito = medio * 0.2;
    } else if (medio <= 600) {
      credito = medio * 0.3;
    } else {
      credito = medio * 0.4;
    }

    document.writeln("Saldo médio informado: R$ " + medio.toFixed(2))
    document.writeln("Valor d crédito disponivel: R$ " + cretido.toFixed(2))