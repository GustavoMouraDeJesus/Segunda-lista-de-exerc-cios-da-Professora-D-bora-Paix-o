 let contador = 0;

  for (let i = 1; i <= 20; i++) {
    let num = parseInt(prompt("Digite o " + i + "º número:"))
    if (num >= 0 && num <= 100) {
      contador++
    }
  }

  document.writeln("Quantidade de números entre 0 e 100: " + contador)