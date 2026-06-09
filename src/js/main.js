const boton = document.getElementById("mostrar-anuncio");
const popup = document.getElementById("popup-overlay");

boton.addEventListener("click", function () {
  popup.style.display = "flex";
});

setTimeout(function () {
  popup.style.display = "flex";
}, 5000);

popup.addEventListener("click", function () {
  popup.style.display = "none";
});

// Cajas

const palanca = document.getElementById("palanca");
const botonParar = document.getElementById("boton-parar");
const cajas = document.querySelectorAll(".caja");

let enMovimiento = false;
let temporizador;

function detenerAnimacion() {
  if (!enMovimiento) return;

  cajas.forEach((caja) => {
    caja.style.animationPlayState = "paused";
  });

  enMovimiento = false;
  clearTimeout(temporizador);
  palanca.textContent = "Palanca (Mover)";
}

function iniciarAnimacion() {
  cajas.forEach((caja) => {
    caja.style.animationPlayState = "running";
  });

  enMovimiento = true;
  palanca.textContent = "Palanca (Parar)";

  temporizador = setTimeout(() => {
    detenerAnimacion();
  }, 4000);
}

palanca.addEventListener("click", function () {
  if (enMovimiento === true) {
    detenerAnimacion();
  } else {
    iniciarAnimacion();
  }
});

botonParar.addEventListener("click", detenerAnimacion);

cajas.forEach((caja) => {
  caja.addEventListener("click", detenerAnimacion);
});

// Semaforo
const botonSemaforo = document.getElementById('buttonSemaforo');
const colorApagado = '#282827';
const luces = [
    {elemento: document.getElementById('verde'), colorActivo: "#21f325"},
    {elemento: document.getElementById('amarillo'), colorActivo: "#f3e921"},
    {elemento: document.getElementById('rojo'), colorActivo: "#f32121"},
]
let indiceActual = 0;
let intervalo = null;

function apagarLuces(){
    luces.forEach(luz => {
        luz.elemento.style.backgroundColor = colorApagado;
    })
}

function ciclo() {
    apagarLuces();
    const luzActual = luces[indiceActual];
    luzActual.elemento.style.backgroundColor = luzActual.colorActivo;

    indiceActual = (indiceActual + 1) % luces.length;
  }

function cambiarColorSemaforo() {

  if (intervalo !== null) {
    clearInterval(intervalo);
    intervalo = null;
    botonSemaforo.textContent = 'iniciar';
    apagarLuces();
    return;
  }

  botonSemaforo.textContent = 'parar'; 
  ciclo();
  intervalo = setInterval(ciclo, 1500);
}

botonSemaforo.addEventListener('click', cambiarColorSemaforo);