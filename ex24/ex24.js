  let soma = 0
  let num

  do {
    num = parseFloat(prompt("Digite um número (negativo para parar):"))
    if (num >= 0) {
      soma += num
    }
  } while (num >= 0)

  document.writeln("<p>Soma total dos números digitados: " + soma);

