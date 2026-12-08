const DATOS_JUEGO = {
  palabras: {
    titulo: "Misión 1: Clases de palabras",
    teoria: [
      {
        tema: "Género y número",
        explicacion: "El género indica si es masculino o femenino (por ejemplo, 'el/los' o 'la/las'). El número indica si es singular (uno solo) o plural (varios). Los sustantivos, artículos y adjetivos concuerdan entre sí.",
        ejemplo: "Fem. singular: la caja misteriosa. / Masc. plural: los relojes antiguos."
      },
      {
        tema: "Sustantivos",
        explicacion: "Nombran personas, lugares, objetos o ideas. Son comunes si nombran de forma general (van en minúscula) y propios si son nombres particulares de personas o lugares (van en mayúscula).",
        ejemplo: "Comunes: biblioteca, relojes, paciencia. / Propios: Martina, Tomás, Julián."
      },
      {
        tema: "Adjetivos",
        explicacion: "Acompañan al sustantivo para describirlo o calificarlo y concuerdan con él en género y número.",
        ejemplo: "antigua biblioteca (fem. sing.), diminuta pieza (fem. sing.), cuadernos antiguos (masc. pl.)."
      },
      {
        tema: "Verbos",
        explicacion: "Indican acciones, procesos o estados. Cambian según la persona (yo, tú/vos, él/ella, nosotros, ellos) y el tiempo (pasado, presente o futuro).",
        ejemplo: "abría (él/ella, pasado), descubrieron (ellos, pasado), trabajaban (ellos, pasado)."
      },
      {
        tema: "Adverbios",
        explicacion: "Son palabras invariables que modifican a un verbo, un adjetivo u otro adverbio. Ayudan a responder preguntas como: ¿cómo? (modo), ¿cuándo? (tiempo) o ¿dónde? (lugar).",
        ejemplo: "Modo: cuidadosamente, alegremente. / Tiempo: temprano, ayer, siempre. / Lugar: allí."
      },
      {
        tema: "Conectores",
        explicacion: "Sirven para unir palabras o ideas dentro de una oración o entre oraciones, mostrando la relación entre ellas (por ejemplo, causa o contraste).",
        ejemplo: "Causa: porque (explica el motivo). / Contraste: aunque, pero."
      }
    ],
    ejercicios: [
      {
        palabra: "Martina",
        consigna: "¿Qué clase de palabra es y cómo se clasifica?",
        opciones: [
          "Sustantivo propio, femenino, singular",
          "Sustantivo común, femenino, singular",
          "Adjetivo calificativo, femenino, singular"
        ],
        correcta: 0,
        pista: "Es el nombre propio de un personaje del cuento y empieza con mayúscula."
      },
      {
        palabra: "bibliotecaria",
        consigna: "¿Cuál es la clase y clasificación correcta de esta palabra?",
        opciones: [
          "Sustantivo común, femenino, singular",
          "Adjetivo calificativo, femenino, singular",
          "Sustantivo propio, femenino, singular"
        ],
        correcta: 0,
        pista: "Nombra a una persona por su oficio (no es un nombre propio) y está en femenino singular."
      },
      {
        palabra: "fotografías",
        consigna: "Clasificá la palabra según su clase, género y número:",
        opciones: [
          "Sustantivo común, femenino, plural",
          "Adjetivo, femenino, plural",
          "Sustantivo común, masculino, plural"
        ],
        correcta: 0,
        pista: "Decimos 'las fotografías': nombra objetos, es femenino y está en plural."
      },
      {
        palabra: "cuadernos",
        consigna: "Clasificá la palabra según su clase, género y número:",
        opciones: [
          "Sustantivo común, masculino, plural",
          "Sustantivo común, femenino, plural",
          "Verbo, 3.ª persona plural, presente"
        ],
        correcta: 0,
        pista: "Decimos 'los cuadernos': es un objeto (sustantivo común), masculino y plural."
      },
      {
        palabra: "misteriosa",
        consigna: "¿Qué clase de palabra es y cuáles son sus rasgos?",
        opciones: [
          "Adjetivo, femenino, singular",
          "Sustantivo común, femenino, singular",
          "Adverbio de modo"
        ],
        correcta: 0,
        pista: "En 'una carta misteriosa', describe cómo es la carta (concuerda en femenino singular)."
      },
      {
        palabra: "antiguos",
        consigna: "¿Qué clase de palabra es y cuáles son sus rasgos?",
        opciones: [
          "Adjetivo, masculino, plural",
          "Adjetivo, femenino, plural",
          "Sustantivo propio, masculino, plural"
        ],
        correcta: 0,
        pista: "En 'cuadernos antiguos' o 'relojes antiguos', califica en masculino y plural."
      },
      {
        palabra: "diminuta",
        consigna: "¿Qué clase de palabra es y cuáles son sus rasgos?",
        opciones: [
          "Adverbio de modo",
          "Adjetivo, femenino, singular",
          "Sustantivo común, femenino, singular"
        ],
        correcta: 1,
        pista: "En el texto dice 'una diminuta pieza': acompaña y describe al sustantivo 'pieza'."
      },
      {
        palabra: "descubrieron",
        consigna: "Indicá clase de palabra, persona y tiempo verbal:",
        opciones: [
          "Verbo - 3.a persona plural (ellos) - pasado",
          "Verbo - 1.a persona plural (nosotros) - presente",
          "Adverbio de tiempo - pasado"
        ],
        correcta: 0,
        pista: "Preguntate: ¿quiénes descubrieron? (ellos) ¿Cuándo ocurrió? (en el pasado)."
      },
      {
        palabra: "abría",
        consigna: "Indicá clase de palabra, persona y tiempo verbal:",
        opciones: [
          "Verbo - 3.a persona singular (el/ella) - pasado",
          "Verbo - 2.a persona singular (tu/vos) - futuro",
          "Adjetivo - masculino - singular"
        ],
        correcta: 0,
        pista: "En el cuento dice 'don Julián abría las puertas': la acción la realiza 'él' en el pasado."
      },
      {
        palabra: "trabajaban",
        consigna: "Indicá clase de palabra, persona y tiempo verbal:",
        opciones: [
          "Verbo - 3.a persona plural (ellos) - pasado",
          "Verbo - 3.a persona singular (el/ella) - presente",
          "Sustantivo común - femenino - plural"
        ],
        correcta: 0,
        pista: "En 'sus manos trabajaban', indica una acción habitual en el pasado (3.ª plural)."
      },
      {
        palabra: "cuidadosamente",
        consigna: "¿A qué clase de palabra pertenece?",
        opciones: [
          "Adjetivo calificativo",
          "Adverbio (de modo)",
          "Conector causal"
        ],
        correcta: 1,
        pista: "Modifica al verbo 'revisó' o 'abrió' y responde a la pregunta ¿cómo lo hizo?"
      },
      {
        palabra: "alegremente",
        consigna: "¿A qué clase de palabra pertenece?",
        opciones: [
          "Adverbio (de modo)",
          "Adjetivo calificativo",
          "Sustantivo abstracto"
        ],
        correcta: 0,
        pista: "Indica cómo volvió a sonar el tic-tac (responde a ¿cómo?)."
      },
      {
        palabra: "porque",
        consigna: "¿Qué función cumple esta palabra en el relato?",
        opciones: [
          "Conector (introduce una causa)",
          "Adverbio de lugar",
          "Sustantivo común"
        ],
        correcta: 0,
        pista: "Une dos ideas explicando el motivo por el cual el niño entró corriendo."
      },
      {
        palabra: "aunque",
        consigna: "¿Qué función cumple esta palabra en 'Aunque sus herramientas estaban gastadas...'?",
        opciones: [
          "Conector (introduce una idea de contraste)",
          "Adverbio de tiempo",
          "Verbo en pasado"
        ],
        correcta: 0,
        pista: "Conecta dos ideas mostrando un contraste o dificultad que no impide la acción."
      }
    ]
  },

  constructor: {
    titulo: "Misión 2: Armado y ampliación de oraciones",
    teoria: [
      {
        tema: "Sujeto simple vs. Sujeto compuesto",
        explicacion: "El Sujeto Expreso Simple (SES) tiene un solo núcleo. El Sujeto Expreso Compuesto (SEC) tiene dos o más núcleos unidos por conectores (como 'y').",
        ejemplo: "SES: La antigua biblioteca... / SEC: Martina y Tomás..."
      },
      {
        tema: "Predicado verbal simple vs. compuesto",
        explicacion: "El Predicado Verbal Simple (PVS) tiene un solo verbo conjugado como núcleo (NV). El Predicado Verbal Compuesto (PVC) tiene dos o más núcleos verbales.",
        ejemplo: "PVS: ...abrió la caja. / PVC: ...revisó la pieza y ajustó el reloj."
      },
      {
        tema: "Modificadores del núcleo: MD y MI",
        explicacion: "El Modificador Directo (MD) se une sin preposición al núcleo (artículos y adjetivos). El Modificador Indirecto (MI) se une con preposición (como 'de', 'del', 'con').",
        ejemplo: "MD: el reloj antiguo / MI: del abuelo, de historia."
      },
      {
        tema: "Complementos Circunstanciales (CC)",
        explicacion: "Acompañan al verbo e indican circunstancias: ¿cuándo? (CC de tiempo), ¿dónde? (CC de lugar), ¿cómo? (CC de modo).",
        ejemplo: "Tiempo: ayer, por la tarde. / Lugar: en el taller. / Modo: cuidadosamente."
      }
    ],
    ejercicios: [
      {
        base: "________ llegaron temprano a la escuela.",
        pedido: "Completá respetando la consigna: Sujeto compuesto",
        opciones: [
          "Martina y Tomás",
          "La bibliotecaria",
          "Muy temprano"
        ],
        correcta: 0,
        pista: "Un sujeto compuesto necesita dos o más núcleos (por ejemplo, dos personas unidas por 'y')."
      },
      {
        base: "________ abrió la caja de madera.",
        pedido: "Completá con un Sujeto expreso simple (SES):",
        opciones: [
          "Martina",
          "Martina y Elena",
          "Debajo de la mesa"
        ],
        correcta: 0,
        pista: "Buscá un solo núcleo que realice la acción de abrir."
      },
      {
        base: "La profesora ________.",
        pedido: "Completá con un Predicado verbal simple (PVS):",
        opciones: [
          "explicó el análisis sintáctico en el pizarrón.",
          "explicó el tema y corrigió las carpetas.",
          "de sexto grado."
        ],
        correcta: 0,
        pista: "El predicado verbal simple lleva un solo verbo conjugado ('explicó')."
      },
      {
        base: "Don Julián ________.",
        pedido: "Completá con un Predicado verbal compuesto (PVC):",
        opciones: [
          "revisó el reloj y ajustó la pieza dorada.",
          "arreglaba relojes antiguos.",
          "en su pequeño taller."
        ],
        correcta: 0,
        pista: "El predicado verbal compuesto tiene dos o más verbos conjugados ('revisó' y 'ajustó')."
      },
      {
        base: "Los libros ________ estaban sobre el escritorio.",
        pedido: "Agregá un Modificador Indirecto (MI) al sujeto:",
        opciones: [
          "de historia",
          "antiguos",
          "cuidadosamente"
        ],
        correcta: 0,
        pista: "El modificador indirecto va encabezado por una preposición (como 'de')."
      },
      {
        base: "Las cartas ________ aparecieron en la caja.",
        pedido: "Agregá un Modificador Indirecto (MI) al sujeto:",
        opciones: [
          "de la escritora",
          "misteriosas",
          "ayer"
        ],
        correcta: 0,
        pista: "'de la escritora' empieza con la preposición 'de' y modifica al núcleo 'cartas'."
      },
      {
        base: "El alumno estudió.",
        pedido: "Ampliá la oración agregando un MD al sujeto y un CC de tiempo al predicado:",
        opciones: [
          "El buen alumno estudió ayer.",
          "El alumno de sexto estudió en la biblioteca.",
          "El alumno y su amigo estudiaron mucho."
        ],
        correcta: 0,
        pista: "'buen' es MD del núcleo 'alumno' y 'ayer' indica cuándo estudió (CC de tiempo)."
      },
      {
        base: "Las niñas leyeron.",
        pedido: "Ampliá agregando un MI al sujeto y un CC de lugar al predicado:",
        opciones: [
          "Las niñas estudiosas leyeron rápidamente.",
          "Las niñas de sexto grado leyeron en la biblioteca.",
          "Las niñas y los niños leyeron ayer."
        ],
        correcta: 1,
        pista: "'de sexto grado' es MI (empieza con 'de') y 'en la biblioteca' es CC de lugar (¿dónde?)."
      },
      {
        base: "El relojero trabajó.",
        pedido: "Ampliá agregando un MD al sujeto y un CC de modo al predicado:",
        opciones: [
          "El viejo relojero trabajó con mucha precisión.",
          "El relojero del barrio trabajó ayer.",
          "El relojero y su ayudante trabajaron allí."
        ],
        correcta: 0,
        pista: "'viejo' es MD del núcleo 'relojero' y 'con mucha precisión' responde a ¿cómo trabajó? (CC de modo)."
      },
      {
        base: "Los chicos conversaron.",
        pedido: "Ampliá agregando un CC de lugar y un CC de tiempo al predicado:",
        opciones: [
          "Los chicos conversaron en el patio durante el recreo.",
          "Los chicos atentos conversaron mucho.",
          "Los chicos de sexto conversaron."
        ],
        correcta: 0,
        pista: "'en el patio' indica lugar (¿dónde?) y 'durante el recreo' indica tiempo (¿cuándo?)."
      }
    ]
  },

  sintaxis: {
    titulo: "Misión 3: Detective sintáctico",
    teoria: [
      {
        tema: "Paso 1: OB y Sujeto / Predicado",
        explicacion: "Cuando podemos distinguir Sujeto (quién o qué realiza la acción) y Predicado (lo que se dice de ese sujeto), es Oración Bimembre (OB).",
        ejemplo: "[El reloj antiguo del abuelo] [funcionó perfectamente ayer.] -> OB"
      },
      {
        tema: "Paso 2: Núcleos (N y NV)",
        explicacion: "El núcleo del sujeto (N) suele ser un sustantivo. El núcleo del predicado verbal (NV) es el verbo conjugado.",
        ejemplo: "N: reloj / NV: funcionó."
      },
      {
        tema: "Paso 3: MD y MI en el sujeto",
        explicacion: "Artículos y adjetivos directos son MD. Construcciones con preposición (de, del, con, para...) que modifican al núcleo son MI.",
        ejemplo: "El (MD) reloj (N) antiguo (MD) del abuelo (MI)."
      },
      {
        tema: "Paso 4: Complementos Circunstanciales (CC)",
        explicacion: "En el predicado, preguntale al verbo: ¿cuándo? (CC de tiempo), ¿dónde? (CC de lugar), ¿cómo? (CC de modo).",
        ejemplo: "funcionó perfectamente (CC de modo) ayer (CC de tiempo)."
      }
    ],
    ejercicios: [
      {
        oracion: "El reloj antiguo del abuelo funcionó perfectamente ayer.",
        tipo: "OB • Sujeto Expreso Simple (SES) • Predicado Verbal Simple (PVS)",
        bloques: [
          { texto: "El", funcion: "MD", pista: "Artículo que modifica directamente al sustantivo núcleo 'reloj'." },
          { texto: "reloj", funcion: "N", pista: "Es el sustantivo principal del sujeto: Núcleo (N)." },
          { texto: "antiguo", funcion: "MD", pista: "Adjetivo que acompaña directamente al núcleo 'reloj' (MD)." },
          { texto: "del abuelo", funcion: "MI", pista: "Empieza con 'del' (preposición 'de' + 'el') y modifica al núcleo 'reloj'." },
          { texto: "funcionó", funcion: "NV", pista: "Verbo conjugado que es el Núcleo Verbal (NV) del predicado." },
          { texto: "perfectamente", funcion: "CC de modo", pista: "Responde a la pregunta ¿cómo funcionó?" },
          { texto: "ayer", funcion: "CC de tiempo", pista: "Responde a la pregunta ¿cuándo funcionó?" }
        ],
        opcionesFunciones: ["MD", "N", "MI", "NV", "CC de modo", "CC de tiempo"]
      },
      {
        oracion: "Don Julián y el niño conversaron en el taller durante la tarde.",
        tipo: "OB • Sujeto Expreso Compuesto (SEC) • Predicado Verbal Simple (PVS)",
        bloques: [
          { texto: "Don Julián", funcion: "N", pista: "Primer núcleo del sujeto compuesto." },
          { texto: "y", funcion: "Nexo", pista: "Conector que une los dos núcleos del sujeto." },
          { texto: "el niño", funcion: "MD + N", pista: "Artículo ('el' = MD) + segundo sustantivo núcleo ('niño' = N)." },
          { texto: "conversaron", funcion: "NV", pista: "Verbo conjugado principal del predicado." },
          { texto: "en el taller", funcion: "CC de lugar", pista: "Responde a la pregunta ¿dónde conversaron?" },
          { texto: "durante la tarde", funcion: "CC de tiempo", pista: "Responde a la pregunta ¿cuándo conversaron?" }
        ],
        opcionesFunciones: ["N", "Nexo", "MD + N", "NV", "CC de lugar", "CC de tiempo"]
      },
      {
        oracion: "Las manos del relojero trabajaban con mucha precisión.",
        tipo: "OB • Sujeto Expreso Simple (SES) • Predicado Verbal Simple (PVS)",
        bloques: [
          { texto: "Las", funcion: "MD", pista: "Artículo que modifica directamente a 'manos'." },
          { texto: "manos", funcion: "N", pista: "Sustantivo principal del sujeto (Núcleo)." },
          { texto: "del relojero", funcion: "MI", pista: "Construcción encabezada por 'del' (de + el) que modifica a 'manos'." },
          { texto: "trabajaban", funcion: "NV", pista: "Verbo conjugado que funciona como Núcleo Verbal." },
          { texto: "con mucha precisión", funcion: "CC de modo", pista: "Responde a ¿de qué manera o cómo trabajaban?" }
        ],
        opcionesFunciones: ["MD", "N", "MI", "NV", "CC de modo"]
      },
      {
        oracion: "La antigua biblioteca del barrio conservaba numerosos documentos.",
        tipo: "OB • Sujeto Expreso Simple (SES) • Predicado Verbal Simple (PVS)",
        bloques: [
          { texto: "La", funcion: "MD", pista: "Artículo que acompaña directamente a 'biblioteca'." },
          { texto: "antigua", funcion: "MD", pista: "Adjetivo que modifica directamente a 'biblioteca'." },
          { texto: "biblioteca", funcion: "N", pista: "Núcleo del sujeto." },
          { texto: "del barrio", funcion: "MI", pista: "Construcción con 'del' que modifica al núcleo 'biblioteca'." },
          { texto: "conservaba", funcion: "NV", pista: "Verbo conjugado del predicado." },
          { texto: "numerosos documentos", funcion: "OD / Modificador verbal", pista: "Es lo conservado por el verbo 'conservaba' (no indica tiempo, lugar ni modo)." }
        ],
        opcionesFunciones: ["MD", "N", "MI", "NV", "OD / Modificador verbal"]
      },
      {
        oracion: "Martina y Tomás encontraron una caja misteriosa debajo de la mesa.",
        tipo: "OB • Sujeto Expreso Compuesto (SEC) • Predicado Verbal Simple (PVS)",
        bloques: [
          { texto: "Martina", funcion: "N", pista: "Primer núcleo del sujeto compuesto." },
          { texto: "y", funcion: "Nexo", pista: "Conector que une 'Martina' y 'Tomás'." },
          { texto: "Tomás", funcion: "N", pista: "Segundo núcleo del sujeto compuesto." },
          { texto: "encontraron", funcion: "NV", pista: "Núcleo verbal del predicado." },
          { texto: "una caja misteriosa", funcion: "OD / Modificador verbal", pista: "Responde a ¿qué encontraron?" },
          { texto: "debajo de la mesa", funcion: "CC de lugar", pista: "Indica dónde ocurrió el hallazgo (¿dónde?)." }
        ],
        opcionesFunciones: ["N", "Nexo", "NV", "OD / Modificador verbal", "CC de lugar"]
      },
      {
        oracion: "Los cuadernos de Elena permanecían cuidadosamente guardados allí.",
        tipo: "OB • Sujeto Expreso Simple (SES) • Predicado Verbal Simple (PVS)",
        bloques: [
          { texto: "Los", funcion: "MD", pista: "Artículo que modifica directamente a 'cuadernos'." },
          { texto: "cuadernos", funcion: "N", pista: "Núcleo del sujeto." },
          { texto: "de Elena", funcion: "MI", pista: "Construcción encabezada por 'de' que modifica a 'cuadernos'." },
          { texto: "permanecían", funcion: "NV", pista: "Verbo conjugado principal." },
          { texto: "cuidadosamente", funcion: "CC de modo", pista: "Indica cómo permanecían guardados (¿cómo?)." },
          { texto: "allí", funcion: "CC de lugar", pista: "Indica dónde estaban (¿dónde?)." }
        ],
        opcionesFunciones: ["MD", "N", "MI", "NV", "CC de modo", "CC de lugar"]
      },
      {
        oracion: "La bibliotecaria revisó los documentos durante la mañana.",
        tipo: "OB • Sujeto Expreso Simple (SES) • Predicado Verbal Simple (PVS)",
        bloques: [
          { texto: "La", funcion: "MD", pista: "Artículo que modifica directamente a 'bibliotecaria'." },
          { texto: "bibliotecaria", funcion: "N", pista: "Núcleo del sujeto." },
          { texto: "revisó", funcion: "NV", pista: "Verbo conjugado del predicado." },
          { texto: "los documentos", funcion: "OD / Modificador verbal", pista: "Responde a ¿qué revisó?" },
          { texto: "durante la mañana", funcion: "CC de tiempo", pista: "Responde a ¿cuándo lo revisó?" }
        ],
        opcionesFunciones: ["MD", "N", "NV", "OD / Modificador verbal", "CC de tiempo"]
      }
    ]
  }
};