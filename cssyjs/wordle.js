
// Palabras

var PALABRAS = ["TAULA","PORTA","PLUJA","BOIRA","LLUNA","TERRA","PEDRA","ARBRE","VAPOR","PODER","TEMPS","MARCA","TIGRE","CORDA ","CARTA","BAIXA","FUSTA","FORAT","GORRA","PANXA","PAUSA","SORRA","PISTA","PLACA","CANYA","TANCA","MORRO","BOMBA","COSTA","TRENA","NEGRE","BLANC","PASTA","VENDA","MULTA ","NINOT","TARDA","BARCO","PALLA","FINCA","PUNXA","CORBA","TORXA","PECES","ROSES","BOLES","CLAUS","GREIX","PINTA","NOVEL","MITJA","PERXA","MANDA","SELLA","PLOMA","PALAU", "TAULA", "PORTA", "PEDRA", "ARBRE", "CORDA", "CARTA", "FUSTA", "GORRA", "SORRA", "PISTA", "CANYA", "TANCA", "MORRO", "BOMBA", "COSTA", "TRENA", "NEGRE", "BLANC", "PASTA", "VENDA", "MULTA", "NINOT", "TARDA", "PALLA", "FINCA", "PUNXA", "CORBA", "TORXA", "PECES", "ROSES", "BOLES", "CLAUS", "GREIX", "PINTA", "MITJA", "PERXA", "SELLA", "PLOMA", "PALAU", "PLUJA", "BOIRA", "LLUNA", "TERRA", "BAIXA", "VAPOR", "PODER", "TEMPS", "MARCA", "TIGRE", "FORAT", "PANXA", "PAUSA", "PLACA", "MANDA", "NOVEL", "BARCO", "BRASA", "FULLA", "CALOR", "CABRA", "CAMPA", "CAPSA", "CARPA", "CELLA", "CINTA", "CLOTA", "COBRA", "COLLA", "COPIA", "CRINA", "CUINA", "DANSA", "DEBAT", "DEIXA", "DELTA", "DENTS", "DRAMA", "DRAPS", "DUNES"
];

var DISTRIBUCION_TECLADO = [
	["Q","W","E","R","T","Y","U","I","O","P"],
	["A","S","D","F","G","H","J","K","L"],
	["ENTER","Z","X","C","V","B","N","M","⌫"]
];

var palabraObjetivo = "";
var filaActual = 0;
var letrasActuales = [];
var partidaTerminada = false;

// Wordle

function elegirPalabra() {
	var numero = Math.floor(Math.random() * PALABRAS.length);
	return PALABRAS[numero];
}

function construirTablero() {
	var tablero = document.getElementById("board");
	tablero.innerHTML = "";

	for (var fila = 0; fila < 6; fila++) {
		var filaDom = document.createElement("div");
		filaDom.classList.add("row");
		filaDom.id = "row" + fila;

		for (var columna = 0; columna < 5; columna++) {
			var casilla = document.createElement("div");
			casilla.classList.add("tile");
			casilla.id = "tile" + fila + columna;
			filaDom.appendChild(casilla);
		}

		tablero.appendChild(filaDom);
	}
}

function construirTeclado() {
	var teclado = document.getElementById("keyboard");
	teclado.innerHTML = "";

	for (var i = 0; i < DISTRIBUCION_TECLADO.length; i++) {
		var filaTeclado = document.createElement("div");
		filaTeclado.classList.add("kb-row");

		for (var j = 0; j < DISTRIBUCION_TECLADO[i].length; j++) {
			var letra = DISTRIBUCION_TECLADO[i][j];

			var boton = document.createElement("button");
			boton.classList.add("key");
			boton.textContent = letra;
			boton.id = "key-" + letra;

			if (letra == "ENTER" || letra == "⌫") {
				boton.classList.add("wide");
			}

			boton.onclick = (function(l) {
				return function() { gestionarTecla(l); };
			})(letra);

			filaTeclado.appendChild(boton);
		}

		teclado.appendChild(filaTeclado);
	}
}

function gestionarTecla(tecla) {
	if (partidaTerminada) return;

	if (tecla == "⌫") {
		if (letrasActuales.length > 0) {
			letrasActuales.pop();
			var col = letrasActuales.length;
			document.getElementById("tile" + filaActual + col).textContent = "";
		}

	} else if (tecla == "ENTER") {
		enviarIntento();

	} else {
		if (letrasActuales.length < 5) {
			letrasActuales.push(tecla);
			var col = letrasActuales.length - 1;
			document.getElementById("tile" + filaActual + col).textContent = tecla;
		}
	}
}

document.addEventListener("keydown", function(evento) {
	if (evento.key == "Enter") {
		gestionarTecla("ENTER");
	} else if (evento.key == "Backspace") {
		gestionarTecla("⌫");
	} else if (evento.key.length == 1 && evento.key.match(/[a-zA-Z]/)) {
		gestionarTecla(evento.key.toUpperCase());
	}
});

function enviarIntento() {
	if (letrasActuales.length < 5) {
		mostrarMensaje("Escriu 5 lletres!");
		return;
	}

	var intento = letrasActuales.join("");
	var resultado = comprobarIntento(intento);

	for (var i = 0; i < 5; i++) {
		var casilla = document.getElementById("tile" + filaActual + i);
		casilla.classList.add(resultado[i]);
	}

	for (var i = 0; i < 5; i++) {
		var botonTecla = document.getElementById("key-" + intento[i]);
		if (botonTecla) {
			if (resultado[i] == "correct") {
				botonTecla.className = "key correct";
			} else if (resultado[i] == "present" && !botonTecla.classList.contains("correct")) {
				botonTecla.className = "key present";
			} else if (resultado[i] == "absent" && !botonTecla.classList.contains("correct") && !botonTecla.classList.contains("present")) {
				botonTecla.className = "key absent";
			}
		}
	}

	if (intento == palabraObjetivo) {
		mostrarMensaje("Molt bé! Has guanyat! 🎉");
		partidaTerminada = true;
		document.getElementById("new-game-btn").style.display = "inline-block";
		return;
	}

	filaActual++;
	letrasActuales = [];

	if (filaActual >= 6) {
		mostrarMensaje("Game over! La paraula era: " + palabraObjetivo);
		partidaTerminada = true;
		document.getElementById("new-game-btn").style.display = "inline-block";
	}
}

function comprobarIntento(intento) {
	var resultado = ["absent","absent","absent","absent","absent"];
	var objetivo = palabraObjetivo.split("");
	var utilizado = [false,false,false,false,false];

	for (var i = 0; i < 5; i++) {
		if (intento[i] == objetivo[i]) {
			resultado[i] = "correct";
			utilizado[i] = true;
		}
	}

	for (var i = 0; i < 5; i++) {
		if (resultado[i] == "correct") continue;
		for (var j = 0; j < 5; j++) {
			if (!utilizado[j] && intento[i] == objetivo[j]) {
				resultado[i] = "present";
				utilizado[j] = true;
				break;
			}
		}
	}

	return resultado;
}

function mostrarMensaje(mensaje) {
	document.getElementById("message").textContent = mensaje;
}

function startNewGame() {
	palabraObjetivo = elegirPalabra();
	filaActual = 0;
	letrasActuales = [];
	partidaTerminada = false;
	mostrarMensaje("");
	construirTablero();
	construirTeclado();
	document.getElementById("new-game-btn").style.display = "none";
}

startNewGame();