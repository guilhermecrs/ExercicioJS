const prompt = require('prompt-sync')();

//Faça um algoritmo que leia os valores de A, B, C e em seguida imprima na tela a soma entre A e B é mostre se a soma é menor que C.
let  x = Number(prompt("Qual valor de A ?"));
console.log("Valor de A Inserido com sucesso :" + x);

let y = Number(prompt("Qual valor de B ?"));
console.log("Valor de B inserido com sucesso :" + y);

let z = Number(prompt("Qual valor de C ?"));
console.log("Valor de C inserido com sucesso :" + z);

let soma 
soma = (x + y);
  

if(soma < z){
   console.log("Sua soma foi menor que o valor inserdo no C:" + z ,"Soma:" + soma);

}else{
 console.log("Sua soma foi maior que o valor inserdo no C:" + z, "Soma:" + soma)
}
