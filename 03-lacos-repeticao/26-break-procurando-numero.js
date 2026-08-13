// EXERCÍCIO 26 - BREAK
// Utilize um for de 1 até 10.
// Quando o número chegar em 6:
// mostre "Número encontrado: 6"
// e interrompa o laço utilizando break.

// Escreva sua solução abaixo:

let num1 = 1
while (num1 <= 10) 
    {
        console.log(num1)
        num1++
    if (num1 == 6)
        {
            console.log(`Numero 6 encontrado, brekando`)
            break
        }
    }