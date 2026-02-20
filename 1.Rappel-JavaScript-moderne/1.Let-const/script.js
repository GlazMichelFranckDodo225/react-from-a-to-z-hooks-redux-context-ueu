/* 
    Découvrons et rappelons les principales caractéristiques des déclarations let et const, et leurs différences avec le mot-clé var.
*/

/* 
    1. let & const sont "block-scoped", var est "function-scoped".
*/
if (true) {
    var test = "Hello World";
    let test2 = "Test 2";
    const test3 = "Test 3";
}
console.log(test); // test est accessible ici, car var est function-scoped, il est donc accessible dans tout le contexte d'exécution de la fonction ou du script global.
console.log(test2); // test2 n'est pas accessible ici.
console.log(test3); // test3 n'est pas accessible ici.

function foo() {
    var number = 42;
    let number2 = 24;   
    const number3 = 12;
}
console.log(number); // number n'est pas accessible ici.
console.log(number2); // number2 n'est pas accessible ici.
console.log(number3); // number3 n'est pas accessible ici.

/* 
    2. On ne peut pas déclarer de const vide, contrairement à let ou var.
*/




/*
   3. On peut redéclarer des variables var sans provoquer d'erreurs.
*/



/* 
    4. Une variable var se fait hoisted et peut être utilisée avant sa déclaration, car elle est initialisée à undefined.
    Let & const sont hoisted mais pas initialisées.
    
    Hoisting JavaScript
    Les déclarations de fonctions et de variables sont hissées en JavaScript. Cela signifie qu'elles sont stockées dans la mémoire du VO(Variables Object) du contexte d'exécution actuel et rendues disponibles dans le contexte d'exécution avant même que l'exécution du code ne commence.
*/


/* 
    5. Une variable var déclarée globalement se fait enregistrer dans l'objet global, pouvant provoquer des bugs de clash entre variables globales.
    Let et const peuvent se faire enregistrer globalement, mais sans être accessibles comme propriétés directes de window, elles sont inscrites dans l'environnement lexical de l'objet global (l'ensemble des déclarations accessibles par ce dernier).
*/

