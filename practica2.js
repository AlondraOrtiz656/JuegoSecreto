//Crea una función que calcule el índice de masa corporal (IMC) de una persona a partir de su altura en metros y peso en kilogramos, que se recibirán como parámetros.
function IMC (peso, altura){
    return (peso / (Math.pow(altura, 2)));
}
console.log(IMC(85, 1.65));

//Crea una función que calcule el valor del factorial de un número pasado como parámetro.
function factorial(num) {
    if (num < 0) {
        return undefined; // factorial no definido para negativos
    }

    let acumulado = 1;
    while (num > 1) {
        acumulado *= num;
        num--;
    }
    return acumulado;
}

console.log(factorial(5)); // 120


//Crea una función que convierta un valor en dólares, pasado como parámetro, y devuelva el valor equivalente en reales(moneda brasileña,si deseas puedes hacerlo con el valor del dólar en tu país). Para esto, considera la cotización del dólar igual a R$4,80.
function convetidor(moneda) {
    return moneda*60.15;
}

console.log(convetidor(94.54)); // 120



