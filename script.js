const prompt = require("prompt-sync")();

function pedirNumero(mensaje) {
    let entrada;
    let numero;
    
    do {
        entrada = prompt(mensaje);
        
        
        if (entrada === null || entrada === "") {
            console.log("Debe digitar un número válido");
            continue; 
        }
        
        numero = Number(entrada);
        
        
        if (isNaN(numero)) {
            console.log("Debe digitar un número válido");
            continue;
        }
        
        
        return numero;
        
    } while (true); 
}

function ordenarNumeros() {

    let num1 = pedirNumero("Ingresa el PRIMER número:");
    if (num1 === null) return;
    
    let num2 = pedirNumero("Ingresa el SEGUNDO número:");
    if (num2 === null) return;
    
    let num3 = pedirNumero("Ingresa el TERCER número:");
    if (num3 === null) return;
    
    if (num1 === num2 && num2 === num3) {
        console.log(`Los tres números son iguales: ${num1}`);
     
        return;
    }
    
    let mayor = Math.max(num1, num2, num3);
    let menor = Math.min(num1, num2, num3);
    let centro = (num1 + num2 + num3) - mayor - menor;
    
    console.log("Números ingresados:", num1, num2, num3);
    console.log("Mayor a menor:", mayor, centro, menor);
    console.log("Menor a mayor:", menor, centro, mayor);
    
    
}

ordenarNumeros();