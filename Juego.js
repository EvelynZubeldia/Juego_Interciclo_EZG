//Referencia a los elementos del HTML
const tablero = document.getElementById("tablero");
const nivelEl = document.getElementById("nivel");
const puntosEl = document.getElementById("puntos");
const metaEl = document.getElementById("meta");
const tiempoEl = document.getElementById("tiempo");
const pantallaInicio = document.getElementById("pantallaInicio");
const btnIniciar = document.getElementById("btnIniciar");
const badgePuntos = document.getElementById("badge");


//Aquí está la dificultad de los cinco niveles
const niveles = [
    { nivel: 1, meta: 200,  tiempo: 24, intervalo: 650, duracion: 2.60, probTrampa: 0.20,   extraEstrellas: 0 },
    { nivel: 2, meta: 420,  tiempo: 23, intervalo: 540, duracion: 2.20, probTrampa: 0.35,   extraEstrellas: 1 },
    { nivel: 3, meta: 700,  tiempo: 22, intervalo: 440, duracion: 1.90, probTrampa: 0.50,   extraEstrellas: 2 },
    { nivel: 4, meta: 1050, tiempo: 21, intervalo: 360, duracion: 1.60, probTrampa: 0.68,   extraEstrellas: 3 },
    { nivel: 5, meta: 1450, tiempo: 20, intervalo: 290, duracion: 1.35, probTrampa: 0.85,   extraEstrellas: 4 },
];


//Variables de estado de la partida 
let indiceNivel = 0;
let puntos = 0;
let tiempo = 24;
let timerSegundos = null;
let timerObjetos = null;
let partidaActiva = false;


//Objetos que caen
const objetos = [
    { src: 'images/regalo 1.png',   alt: 'Regalo rojo',     puntos: 10,     tipo: 'regalo' },
    { src: 'images/regalo 2.png',   alt: 'Regalo verde',    puntos: 10,     tipo: 'regalo' },
    { src: 'images/regalo 3.png',   alt: 'Regalo azul',     puntos: 10,     tipo: 'regalo' },
    { src: 'images/regalo 4.png',   alt: 'Regalo a rayas',  puntos: 10,     tipo: 'regalo' },
    { src: 'images/carbon.png',     alt: 'Carbón',          puntos: -15,    tipo: 'carbón' }
];

const estrellas = [
    { src: 'images/estrella1.png', alt: 'Estrell1a', puntos: 25, tipo: 'estrella' },
    { src: 'images/estrella2.png', alt: 'Estrella2', puntos: 25, tipo: 'estrella' }
];

//Para actualizar nivel, puntos, meta y tiempo en pantalla
function actualizarPantalla() {
    const actual = niveles[indiceNivel];
    nivelEl.textContent = actual.nivel;
    puntosEl.textContent = puntos;
    metaEl.textContent = actual.meta;
    tiempoEl.textContent = tiempo;
    badgePuntos.classList.toggle('meta-cumplida', puntos >= actual.meta);
}


//Esto es para limpiar intervalos, temporizadores y objetos del tablero cuando se termina la partida
function limpiarTodo() {
    clearInterval(timerSegundos);
    clearTimeout(timerObjetos);
    tablero.querySelectorAll('.objeto-cayendo,  .testo-flotante').forEach(nodo => nodo.remove());
}


//Esto es lo que al pulsar el objeto se muestre flotando la puntuación obtenida (+10, +25 o -15) 
// y se actualice el marcador de puntos
function mostrarCambioPuntos(x, y, cambio) {
    const aviso = document.createElement('span');
    aviso.className = `texto-flotante ${cambio >= 0 ? 'positivo' : 'negativo'}`;
    aviso.textContent = `${cambio >= 0 ? '+' : ''}${cambio}`;
    aviso.style.left = `${x}px`;
    aviso.style.top = `${y}px`;
    tablero.appendChild(aviso);
    setTimeout(() => aviso.remove(), 650);
}


//Seleccionar un objeto teniendo en cuenta las estrellas del nivel
function elegirObjeto(cfg) {
    const lista = [...objetos, ...estrellas];
    for (let i = 0; i < cfg.extraEstrellas; i++) {
        lista.push(estrellas[i % estrellas.length]);
    }
    return lista[Math.floor(Math.random() * lista.length)];
}


//Con esto vamos a crear un objeto cayendo y gestiona la pulsación
function generarObjeto() {
    if (!partidaActiva) return;

    const cfg = niveles[indiceNivel];
    const item = elegirObjeto(cfg);

    const caja = document.createElement('div');
    caja.className = 'objeto-cayendo';

    const imagen = document.createElement('img');
    imagen.src = item.src;
    imagen.alt = item.alt;
    caja.appendChild(imagen);

    const anchoMax = Math.max(0, tablero.clientWidth - 92);
    const duracion = cfg.duracion + Math.random() * 0.25;

    caja.style.left = `${Math.random() * anchoMax}px`;
    caja.style.setProperty('--alto-tablero', `${tablero.clientHeight}px`);
    caja.style.setProperty('--duracion-caida', `${duracion}s`);

    let tipoActual = item.tipo;
    let valorActual = item.puntos;
    let yaTocada = false;

    let avisoTimer = null;
    let mutarTimer = null;

    if (item.tipo === 'estrella' && Math.random() < cfg.probTrampa) {
        const tiempoMutacion = duracion * 1000 * 0.5;
        avisoTimer = setTimeout(() => {
            
    }
}
