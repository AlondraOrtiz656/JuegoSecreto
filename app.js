let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteado = [];
let numeroMaximo = 10;
reiniciarJuego();

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);

    console.log(numeroSecreto);
    console.log(numeroUsuario);
    if (numeroUsuario== numeroSecreto){
        asignarTextoElemento("p", "¡Acertaste en " + intentos + (intentos == 1 ? " intento!" : " intentos!"))
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else if (numeroUsuario < numeroSecreto){
        limpiarCaja();
        asignarTextoElemento("p", "El número a adivinar es mayor")
    } else {
        asignarTextoElemento("p", "El número a adivinar es menor")
    }
    intentos++;
    return;
}

function reiniciarJuego(){
    //limpiar la caja, generar el número, desabiliditar el botón de nuevo juego
    //inicializar los intentos, colocar texto correspodiente
    limpiarCaja();
    condicionesIniciales();
    document.getElementById("reiniciar").setAttribute("disabled", true);
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumeroSorteado);

    // si ya sortemos todos los números
    if (listaNumeroSorteado.length==numeroMaximo){
        asignarTextoElemento("p", "Ya se sortearon todos los números posibles")    
    } else {
        if (listaNumeroSorteado.includes(numeroGenerado)){
        return generarNumeroSecreto();
    } else {
        listaNumeroSorteado.push(numeroGenerado)
        return numeroGenerado;
    }
    }
    
}

function condicionesIniciales(){
    asignarTextoElemento("h1", "Juego del numero secreto");
    asignarTextoElemento("p", "Indica un número entre el 1 al " + numeroMaximo);
    intentos=1;
    numeroSecreto = generarNumeroSecreto();
}
