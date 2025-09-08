  let soma = 0
  let num

  while (true) {
    num = parseFloat(prompt("Digite um número (negativo para parar):"))
    if (num < 0) break
    soma += num
  }

  document.write("Soma total dos números digitados: " + soma)
