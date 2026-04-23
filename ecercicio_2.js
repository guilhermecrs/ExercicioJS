const prompt = require('prompt-sync')();

//Faça um algoritmo para receber um número qualquer e imprimir na tela se o número é par ou ímpar, positivo ou negativo.

    let divisao = (x % 2 === 0);
    let negativo = (x < 0);

let x = Number(prompt("Insira um valor:"));
   if( x || false ){
    console.log("Valor Inserido com Sucesso");
   }

   

if(divisao){
        console.log("O número informado é Par:" + x) 
   }else{
        console.log("O número informado é impar:" + x)
   }

if(negativo){
    console.log("O número Informado é Negativo:" + x);
}else{
    console.log("O número Informado é Positivo:" + x);
}

