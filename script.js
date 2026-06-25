function converter(){
let opcao,valor,total;

opcao=parseInt(document.getElementById("txtopcao").value);
valor=parseFloat(document.getElementById("txtvalor").value);

switch(opcao){
    
case 1:
total=valor/5.22;
resultado.innerHTML="Resultado US$: " + total.toFixed(2);
 break;

 case 2:
    total=valor/5.91;
    resultado.innerHTML="Resultado EUR: " + total.toFixed(2);
break;

case 3:
    total=valor/6.85;
    resultado.innerHTML="Resultado GBP: " + total.toFixed(2);
break;

case 4:
    total=valor/0.032;
    resultado.innerHTML="Resultado JPY: " + total.toFixed(2);
break;

default:
 resultado.innerHTML="opção inválida";


}
}
