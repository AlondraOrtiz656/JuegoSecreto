//descomentar uno por uno para que funcionen

/*
Crea una lista vacía llamada "listaGenerica".
let listagenerica = [];

Crea una lista de lenguajes de programación llamada "lenguagesDeProgramacion con los siguientes elementos: 'JavaScript', 'C', 'C++', 'Kotlin' y 'Python'.
let lenguagesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

Agrega a la lista "lenguagesDeProgramacion los siguientes elementos: 'Java', 'Ruby' y 'GoLang'.
let lenguagesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

lenguagesDeProgramacion.push('Java', 'Ruby', 'GoLang');

Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion.
let lenguagesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

function muestra(){
    for (let i = 0; i < lenguagesDeProgramacion.length;i++){
        console.log(lenguagesDeProgramacion[i]);
    }
}
muestra(); 

Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion en orden inverso.
let lenguagesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

lenguagesDeProgramacion.push('Java', 'Ruby', 'GoLang');

function muestra(){
    for (let i = lenguagesDeProgramacion.length-1; i >= 0;i--){
        console.log(lenguagesDeProgramacion[i]);
    }
}
muestra(); 

Crea una función que calcule el promedio de los elementos en una lista de números.
let listaNumerica = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let suma=0;
let valorPromedio = 0;

function promedio (lista){

    for (let i = 0; i < lista.length;i++){
        suma += lista[i];
    }
 valorPromedio = suma/lista.length;
 return valorPromedio;   
}
console.log(promedio(listaNumerica));

Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.
let listaNumerica = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function numeroMayorMenor(lista){
    let menor=lista[0];
    let mayor=lista[0];

    for (let i = 0; i <lista.length; i++){
        if (lista[i]<menor) {
            menor=lista[i];
        }
        if (lista[i]>mayor) {
            mayor=lista[i];
        }
    }
    console.log(menor);
    console.log(mayor);
}

numeroMayorMenor(listaNumerica);

Crea una función que devuelva la suma de todos los elementos en una lista.
let listaNumerica = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function sumaLista(lista){
    let suma = 0;
    for (let i = 0; i <lista.length; i++){
        suma +=lista[i]; 
    }
return suma;
}

console.log(sumaLista(listaNumerica));

Crea una función que devuelva la posición en la lista donde se encuentra un elemento pasado como parámetro, o -1 si no existe en la lista.
Crea una función que reciba dos listas de números del mismo tamaño y devuelva una nueva lista con la suma de los elementos uno a uno.
Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada número.
*/