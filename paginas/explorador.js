function Explorador() {
  const root = document.getElementById('root');
  root.innerHTML = `
    <h2>🎯 Adivina la Misión</h2>
    <div id="pistas"></div>
    <div id="imagenMision" class="imagen-mision"></div>
    <div id="opciones" class="opciones"></div>
    <p id="resultado"></p>
    <button id="nuevoJuego">🔄 Nueva ronda</button>
  `;

  const pistasDiv = document.getElementById('pistas');
  const imagenDiv = document.getElementById('imagenMision');
  const opcionesDiv = document.getElementById('opciones');
  const resultadoP = document.getElementById('resultado');
  const nuevoJuegoBtn = document.getElementById('nuevoJuego');

  let misiones = [];
  let misionCorrecta;

  async function cargarMisiones() {
    const res = await fetch('https://api.spacexdata.com/v4/launches');
    const data = await res.json();
    misiones = data.filter(m => m.name && m.date_utc && m.rocket && m.launchpad);
  }

  function nuevaRonda() {
    if (misiones.length < 3) return;
    resultadoP.textContent = '';

    // Seleccionar 3 misiones aleatorias
    const opciones = [];
    while (opciones.length < 3) {
      const random = misiones[Math.floor(Math.random() * misiones.length)];
      if (!opciones.includes(random)) opciones.push(random);
    }

    // Escoger la correcta
    misionCorrecta = opciones[Math.floor(Math.random() * opciones.length)];

    // Mostrar pistas
    pistasDiv.innerHTML = `
      📅 Año: ${new Date(misionCorrecta.date_utc).getFullYear()} <br>
      🚀 ID Cohete: ${misionCorrecta.rocket} <br>
      📍 ID Plataforma: ${misionCorrecta.launchpad}
    `;

    // Mostrar imagen si existe
    const imagenUrl = misionCorrecta.links?.patch?.large || misionCorrecta.links?.patch?.small;
    if (imagenUrl) {
      imagenDiv.innerHTML = `<img src="${imagenUrl}" alt="Misión ${misionCorrecta.name}">`;
    } else {
      imagenDiv.innerHTML = `<p>🛰️ Sin imagen disponible</p>`;
    }

    // Crear botones de opciones
    opcionesDiv.innerHTML = '';
    opciones.forEach(m => {
      const btn = document.createElement('button');
      btn.textContent = m.name;
      btn.onclick = () => verificarRespuesta(m);
      opcionesDiv.appendChild(btn);
    });
  }

  function verificarRespuesta(mision) {
    // Desactivar botones para evitar clicks múltiples
    const botones = opcionesDiv.querySelectorAll('button');
    botones.forEach(b => b.disabled = true);

    if (mision === misionCorrecta) {
      resultadoP.textContent = '✅ ¡Correcto! Era ' + misionCorrecta.name;
      resultadoP.style.color = 'lightgreen';
    } else {
      resultadoP.textContent = '❌ Incorrecto. Era ' + misionCorrecta.name;
      resultadoP.style.color = 'red';
    }

    // Esperar 2 segundos y pasar a la siguiente ronda
    setTimeout(() => {
      nuevaRonda();
    }, 2000);
  }

  nuevoJuegoBtn.addEventListener('click', nuevaRonda);

  // Cargar misiones al entrar a la vista
  cargarMisiones().then(() => nuevaRonda());
}
