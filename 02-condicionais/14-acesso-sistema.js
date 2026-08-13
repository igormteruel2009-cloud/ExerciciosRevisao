// EXERCÍCIO 14 - ACESSO AO SISTEMA
// Considere:
//
// let usuarioAtivo = true;
// let senhaCorreta = true;
//
// O acesso só deve ser permitido quando as duas condições forem verdadeiras.
// Use o operador lógico &&.

// Escreva sua solução abaixo:

let usuarioAtivo = true
let senhaCorreta = true

if ( usuarioAtivo && senhaCorreta)
    {
        console.log("Conta ativa e Senha correta")
    }
else 
    {
        console.log("Problema encontrado, Verifique o usuario ou se a senha esta correta")
    }