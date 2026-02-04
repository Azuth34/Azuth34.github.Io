const fechaInicio = new Date('January 03, 2026 00:00:00').getTime();

function actualizarContador() {
    const ahora = new Date().getTime();
    const distancia = ahora - fechaInicio;
    document.getElementById('dias').innerText = Math.floor(distancia / (1000 * 60 * 60 * 24));
    document.getElementById('horas').innerText = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById('minutos').innerText = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById('segundos').innerText = Math.floor((distancia % (1000 * 60)) / 1000);
}

function abrirCarta() {
    document.querySelector('.contenedor-sobre').classList.toggle('abierta');
}

function crearCorazon() {
    const el = document.createElement('div');
    el.classList.add('corazon-flotante');
    const esNombre = Math.random() > 0.85;
    el.innerHTML = esNombre ? 'Leah ❤️' : '❤️';
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = esNombre ? '22px' : (Math.random() * 20 + 10) + 'px';
    el.style.color = '#c9184a';
    el.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
}

setInterval(actualizarContador, 1000);
setInterval(crearCorazon, 400);
actualizarContador();