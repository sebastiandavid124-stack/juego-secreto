
let numeroSecreto=0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10; 
    function verificarIntento() {
        numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
        
        if (numeroUsuario === numeroSecreto){
            asignarTextoElemento('p', `¡Acertaste el numero en ${intentos} ${(intentos==1)? "vez!" : "veces!"}`)
            document.getElementById('reiniciar').removeAttribute('disabled');
        }else if(numeroUsuario > numeroSecreto){
            asignarTextoElemento('p', "El numero secreto es menor")
        }else{
            asignarTextoElemento('p', "El numero secreto es mayor")
        }
        intentos++
        limpiarCaja();
    }

    function limpiarCaja(){
        document.querySelector('#valorUsuario').value = '';
    }

    function asignarTextoElemento(elemento, texto){

        let elementoHTML = document.querySelector(elemento);
        elementoHTML.innerHTML = texto;

    }
    function generarNumeroSecreto(){
        let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
        //Si ya sorteamos todos los numeros
        if(listaNumerosSorteados.length == numeroMaximo){
             asignarTextoElemento('p', "¡Ya se sortearon todos los numeros posibles!")
            }else{
                //Si el numero esta incluido en la lista
                if (listaNumerosSorteados.includes(numeroGenerado)){
                    return generarNumeroSecreto();
                } else {
                    listaNumerosSorteados.push(numeroGenerado);
                    return numeroGenerado; 
                    }
            
        }
    }

    function condicionesIniciales(){
        asignarTextoElemento('h1', 'Juego del numero secreto!!');
        asignarTextoElemento('p', `Indicar un numero de 1 a ${numeroMaximo}`);
        numeroSecreto = generarNumeroSecreto();
        intentos=1;

    }

    function reiniciarJuego(){
        //limpiar caja 
        limpiarCaja();
        //indicar mensaje de intervalo de numeros
        //generar el número aleatorio
        //inicializar el numero de intentos
        condicionesIniciales();
        //Desahibilitar el boton de nuevo juego
        document.querySelector('#reiniciar').setAttribute('disabled', 'true');

    }

    condicionesIniciales();




