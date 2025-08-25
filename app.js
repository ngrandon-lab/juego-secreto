

let numeroSecreto = 0;
let intentos = 0;
const numeroSecretoHistorico = [];
let numeroMaximo = 10;


function asignarTextoElemento(elemento,texto){

    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    numeroDelUsuario = parseInt(document.getElementById('valorDelUsuario').value);
    //console.log(intentos);
    //console.log(typeof(numeroDelUsuario));
    //console.log(numeroSecreto === numeroDelUsuario);
    if (numeroSecreto === numeroDelUsuario){
        asignarTextoElemento('p',`Acertaste el número secreto en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'} `)
        // Si el usuario acerta, activamos el botón "Nuevo Juego"
        //document.getElementById('reiniciar').removeAttribute('disabled');
        document.getElementById('reiniciar').disabled = false;
        document.getElementById('intentar').disabled = true;

    } else {
        // El usuario no acertó
        if(numeroSecreto > numeroDelUsuario){
            asignarTextoElemento('p','El número secreto es MAYOR')
        } else {
            asignarTextoElemento('p','El número secreto es menor')
        }      
    }
    limpiarCaja();
    intentos++;
    return;
}

function limpiarCaja() {
    // Tomamos el valor de la caja con id "valorDelUsuario" del HTML y le asignamos el nuevo valor vacío ' '. Esta es la forma extensa
    let valorCaja = document.querySelector('#valorDelUsuario');
    valorCaja.value = '';
    
    // Esta es la forma simplificada de lo mismo de arriba
    // document.querySelector('#valorDeUsuario').value = ''; 

}

function generarNumeroSecreto() {
    
    let numeroCandidato = Math.floor(Math.random()*numeroMaximo+1);
    //console.log(`numero candidato: ${numeroCandidato}`);
    //console.log(`historico ${numeroSecretoHistorico}`);
    //console.log(numeroSecretoHistorico.includes(numeroCandidato));

    // Si todos los números posibles fueron sorteados
    if (numeroSecretoHistorico.length == numeroMaximo){
        asignarTextoElemento('p','Todos los números posibles han sido jugados. Presione F5 para reiniciar');

    } else { 

        if (numeroSecretoHistorico.includes(numeroCandidato)){
            return generarNumeroSecreto();

        } else {
            numeroSecretoHistorico.push(numeroCandidato);
            return numeroCandidato;
        }
    }
}

function condicionesIniciales() {
    // Inicializar los mensajes
    asignarTextoElemento('h1','Bienvenidos al juego del número secreto');
    asignarTextoElemento('p',`Elige un número entre 1 y ${numeroMaximo}`);

    // Generar el número aleatorio
    numeroSecreto = generarNumeroSecreto();
    //console.log(numeroSecreto);

    // Deshabilitar el boton de nuevo juego y habilitar el boton de intentos
    document.getElementById('reiniciar').disabled = true;
    document.getElementById('intentar').disabled = false;

    // Inicializar el número de intentos
    intentos = 1;
    
}

function reiniciarJuego() {
    // Limpiar caja
    limpiarCaja();
    
    // Reiniciar valores del juego
    condicionesIniciales();

}

condicionesIniciales();

