let misionActual = "";
let indicePregunta = 0;
let aciertos = 0;
let linternas = 3;
let indiceBloqueSintaxis = 0;
let huboErrorEnEstaPregunta = false;
let sonidoActivo = true;
let audioCtx = null;
let opcionesActualesMezcladas = [];

function obtenerAudioCtx() {
  if (!sonidoActivo) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function reproducirTono(frecuencia, duracion, tipo, demora) {
  const ctx = obtenerAudioCtx();
  if (!ctx) return;

  const inicio = ctx.currentTime + (demora || 0);
  const osc = ctx.createOscillator();
  const ganancia = ctx.createGain();

  osc.type = tipo || "sine";
  osc.frequency.setValueAtTime(frecuencia, inicio);

  ganancia.gain.setValueAtTime(0.001, inicio);
  ganancia.gain.exponentialRampToValueAtTime(0.09, inicio + 0.02);
  ganancia.gain.exponentialRampToValueAtTime(0.001, inicio + duracion);

  osc.connect(ganancia);
  ganancia.connect(ctx.destination);

  osc.start(inicio);
  osc.stop(inicio + duracion + 0.02);
}

function sonarAcierto() {
  reproducirTono(523.25, 0.14, "triangle", 0);
  reproducirTono(659.25, 0.18, "triangle", 0.11);
}

function sonarPista() {
  reproducirTono(311.13, 0.16, "sine", 0);
  reproducirTono(261.63, 0.2, "sine", 0.12);
}

function sonarFinal() {
  reproducirTono(523.25, 0.14, "triangle", 0);
  reproducirTono(659.25, 0.14, "triangle", 0.12);
  reproducirTono(783.99, 0.25, "triangle", 0.24);
}

function alternarSonido() {
  sonidoActivo = !sonidoActivo;
  const btn = document.getElementById("btn-sonido");
  if (sonidoActivo) {
    btn.textContent = "🔊 Sonido";
    reproducirTono(587.33, 0.12, "triangle", 0);
  } else {
    btn.textContent = "🔇 Silencio";
  }
}

function mezclarArray(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copia[i];
    copia[i] = copia[j];
    copia[j] = temp;
  }
  return copia;
}

function mostrarPantalla(id) {
  document.getElementById("pantalla-inicio").classList.add("oculta");
  document.getElementById("pantalla-juego").classList.add("oculta");
  document.getElementById("pantalla-final").classList.add("oculta");
  document.getElementById(id).classList.remove("oculta");
}

function volverInicio() {
  mostrarPantalla("pantalla-inicio");
}

function iniciarMision(tipo) {
  const area = document.getElementById("area-contenido");
  if (typeof DATOS_JUEGO === "undefined" || !DATOS_JUEGO[tipo]) {
    area.innerHTML = "<p>No se pudieron cargar los datos. Revisá que <code>datos.js</code> esté en la misma carpeta.</p>";
    mostrarPantalla("pantalla-juego");
    return;
  }

  misionActual = tipo;
  indicePregunta = 0;
  aciertos = 0;
  linternas = 3;

  document.getElementById("titulo-mision").textContent = DATOS_JUEGO[tipo].titulo;
  renderizarTeoria();
  renderizarConsigna();
  cambiarModo("juego");
  mostrarPantalla("pantalla-juego");
}

function reiniciarMisionActual() {
  if (misionActual) {
    iniciarMision(misionActual);
  } else {
    volverInicio();
  }
}

function cambiarModo(modo) {
  const vistaTeoria = document.getElementById("vista-teoria");
  const vistaJuego = document.getElementById("vista-juego");
  const tabTeoria = document.getElementById("tab-teoria");
  const tabJuego = document.getElementById("tab-juego");

  if (modo === "teoria") {
    vistaTeoria.classList.remove("oculta");
    vistaJuego.classList.add("oculta");
    tabTeoria.classList.add("activa");
    tabJuego.classList.remove("activa");
  } else {
    vistaTeoria.classList.add("oculta");
    vistaJuego.classList.remove("oculta");
    tabTeoria.classList.remove("activa");
    tabJuego.classList.add("activa");
  }
}

function renderizarTeoria() {
  const fichas = DATOS_JUEGO[misionActual].teoria;
  const contenedor = document.getElementById("contenido-teoria");

  contenedor.innerHTML =
    '<p class="instruccion">Leé estas fichas cortas antes de jugar o volvé acá cuando necesites recordar algo:</p>' +
    '<div class="fichas-teoria">' +
    fichas.map(function (f) {
      return (
        '<div class="ficha-item">' +
        "<h3>" + f.tema + "</h3>" +
        "<p>" + f.explicacion + "</p>" +
        '<div class="ejemplo-tip"><strong>Ejemplo:</strong> ' + f.ejemplo + "</div>" +
        "</div>"
      );
    }).join("") +
    "</div>";
}

function actualizarBarra() {
  const lista = DATOS_JUEGO[misionActual].ejercicios;
  document.getElementById("progreso-texto").textContent =
    "Ejercicio " + (indicePregunta + 1) + " de " + lista.length;
  document.getElementById("linternas").textContent =
    linternas > 0 ? "🔦".repeat(linternas) : "💡 Modo práctica";
}

function ocultarFeedback() {
  const caja = document.getElementById("caja-feedback");
  caja.className = "feedback oculta";
  caja.textContent = "";
  document.getElementById("btn-siguiente").classList.add("oculta");
}

function mostrarFeedback(tipo, mensaje) {
  const caja = document.getElementById("caja-feedback");
  caja.className = "feedback " + tipo;
  caja.textContent = mensaje;
}

function prepararOpcionesMezcladas(item) {
  const opcionesConIndice = item.opciones.map(function (texto, idxOriginal) {
    return {
      texto: texto,
      esCorrecta: idxOriginal === item.correcta
    };
  });
  opcionesActualesMezcladas = mezclarArray(opcionesConIndice);
}

function renderizarConsigna() {
  ocultarFeedback();
  actualizarBarra();
  huboErrorEnEstaPregunta = false;

  const area = document.getElementById("area-contenido");
  const item = DATOS_JUEGO[misionActual].ejercicios[indicePregunta];

  if (misionActual === "palabras") {
    prepararOpcionesMezcladas(item);
    const opcionesHTML = opcionesActualesMezcladas.map(function (op, idx) {
      return '<button class="btn-opcion" onclick="verificarOpcion(' + idx + ')">' + op.texto + "</button>";
    }).join("");

    area.innerHTML =
      "<p>" + item.consigna + "</p>" +
      '<div class="palabra-destacada">' + item.palabra + "</div>" +
      '<div class="lista-opciones">' + opcionesHTML + "</div>";
  }

  if (misionActual === "constructor") {
    prepararOpcionesMezcladas(item);
    const opcionesHTML = opcionesActualesMezcladas.map(function (op, idx) {
      return '<button class="btn-opcion" onclick="verificarOpcion(' + idx + ')">' + op.texto + "</button>";
    }).join("");

    area.innerHTML =
      '<p class="instruccion">' + item.pedido + "</p>" +
      '<div class="relato-caja"><strong>Oración base:</strong> ' + item.base + "</div>" +
      '<div class="lista-opciones">' + opcionesHTML + "</div>";
  }

  if (misionActual === "sintaxis") {
    indiceBloqueSintaxis = 0;
    renderizarSintaxis();
  }
}

function verificarOpcion(indiceElegido) {
  const item = DATOS_JUEGO[misionActual].ejercicios[indicePregunta];
  const opcionElegida = opcionesActualesMezcladas[indiceElegido];
  const botones = document.querySelectorAll(".btn-opcion");

  if (opcionElegida && opcionElegida.esCorrecta) {
    if (!huboErrorEnEstaPregunta) aciertos++;
    botones.forEach(function (b) {
      b.disabled = true;
    });
    sonarAcierto();
    mostrarFeedback("ok", "¡Muy bien! Respuesta correcta.");
    document.getElementById("btn-siguiente").classList.remove("oculta");
  } else {
    huboErrorEnEstaPregunta = true;
    if (linternas > 0) linternas--;
    actualizarBarra();
    sonarPista();
    mostrarFeedback("pista", "Pista de la Seño Agus: " + item.pista);
  }
}

function obtenerOpcionesSintaxis(item) {
  const distractoresGenerales = [
    "MD",
    "MI",
    "N",
    "NV",
    "CC de lugar",
    "CC de tiempo",
    "CC de modo",
    "CC de compañía",
    "CC de cantidad",
    "Nexo"
  ];

  const baseOpciones = Array.isArray(item.opcionesFunciones)
    ? item.opcionesFunciones
    : item.bloques.map(function (b) {
        return b.funcion;
      });

  const combinadas = baseOpciones.slice();
  distractoresGenerales.forEach(function (fn) {
    if (combinadas.length < 8 && combinadas.indexOf(fn) === -1) {
      combinadas.push(fn);
    }
  });

  return mezclarArray(combinadas);
}

function renderizarSintaxis() {
  const item = DATOS_JUEGO.sintaxis.ejercicios[indicePregunta];
  const area = document.getElementById("area-contenido");

  const bloquesHTML = item.bloques.map(function (b, idx) {
    let clase = "bloque-card";
    let etiqueta = "?";
    if (idx < indiceBloqueSintaxis) {
      clase += " resuelto";
      etiqueta = b.funcion;
    } else if (idx === indiceBloqueSintaxis) {
      clase += " activo";
      etiqueta = "Analizando...";
    }
    return (
      '<div class="' + clase + '">' +
      '<span class="bloque-texto">' + b.texto + "</span>" +
      '<span class="bloque-etiqueta">' + etiqueta + "</span>" +
      "</div>"
    );
  }).join("");

  const bloqueActual = item.bloques[indiceBloqueSintaxis];
  const opcionesMezcladas = obtenerOpcionesSintaxis(item);
  const chipsHTML = opcionesMezcladas.map(function (fn) {
    return '<button class="btn-chip" onclick="verificarBloqueSintaxis(\'' + fn.replace(/'/g, "\\'") + "')\">" + fn + "</button>";
  }).join("");

  area.innerHTML =
    '<p class="instruccion">' + item.tipo + "</p>" +
    '<div class="bloques-sintaxis">' + bloquesHTML + "</div>" +
    '<p class="pregunta-texto">¿Qué función cumple el bloque resaltado: <u>"' + bloqueActual.texto + '"</u>?</p>' +
    '<div class="chips-funciones">' + chipsHTML + "</div>";
}

function verificarBloqueSintaxis(funcionElegida) {
  const item = DATOS_JUEGO.sintaxis.ejercicios[indicePregunta];
  const bloqueActual = item.bloques[indiceBloqueSintaxis];

  if (funcionElegida === bloqueActual.funcion) {
    indiceBloqueSintaxis++;
    if (indiceBloqueSintaxis >= item.bloques.length) {
      if (!huboErrorEnEstaPregunta) aciertos++;
      renderizarSintaxisCompletada();
      sonarAcierto();
      mostrarFeedback("ok", "¡Excelente! Analizaste toda la oración correctamente.");
      document.getElementById("btn-siguiente").classList.remove("oculta");
    } else {
      ocultarFeedback();
      reproducirTono(587.33, 0.1, "triangle", 0);
      renderizarSintaxis();
    }
  } else {
    huboErrorEnEstaPregunta = true;
    if (linternas > 0) linternas--;
    actualizarBarra();
    sonarPista();
    mostrarFeedback("pista", "Pista de la Seño Agus: " + bloqueActual.pista);
  }
}

function renderizarSintaxisCompletada() {
  const item = DATOS_JUEGO.sintaxis.ejercicios[indicePregunta];
  const area = document.getElementById("area-contenido");
  const bloquesHTML = item.bloques.map(function (b) {
    return (
      '<div class="bloque-card resuelto">' +
      '<span class="bloque-texto">' + b.texto + "</span>" +
      '<span class="bloque-etiqueta">' + b.funcion + "</span>" +
      "</div>"
    );
  }).join("");

  area.innerHTML =
    '<p class="instruccion">' + item.tipo + "</p>" +
    '<div class="bloques-sintaxis">' + bloquesHTML + "</div>";
}

function siguienteConsigna() {
  const lista = DATOS_JUEGO[misionActual].ejercicios;
  indicePregunta++;
  if (indicePregunta < lista.length) {
    renderizarConsigna();
  } else {
    mostrarFinal();
  }
}

function mostrarFinal() {
  const total = DATOS_JUEGO[misionActual].ejercicios.length;
  mostrarPantalla("pantalla-final");
  sonarFinal();
  document.getElementById("resumen-puntaje").textContent =
    "Resolviste " + aciertos + " de " + total + " ejercicios al primer intento.";
  document.getElementById("mensaje-detalle").textContent =
    aciertos === total
      ? "¡Dominaste toda la misión sin usar pistas!"
      : "Completaste toda la misión apoyándote en la teoría y las pistas para aprender.";
}