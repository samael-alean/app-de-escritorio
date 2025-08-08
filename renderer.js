let idioma = 'es';

document.getElementById('guardar').addEventListener('click', () => {
  const nombre = document.getElementById('nombre').value;
  if (nombre.trim() === '') return;
  window.electronAPI.guardarDato({ nombre });
});

document.getElementById('saludar').addEventListener('click', () => {
  const nombre = document.getElementById('nombre').value;
  const mensaje = nombre ? `¡Hola, ${nombre}!` : '¡Hola!';
  document.getElementById('respuesta').textContent = mensaje;
});

document.getElementById('limpiar').addEventListener('click', () => {
  document.getElementById('nombre').value = '';
  document.getElementById('respuesta').textContent = '';
});

document.getElementById('info').addEventListener('click', () => {
  alert('Esta es una app de escritorio hecha con JavaScript y Electron 🚀');
});

document.getElementById('abrirArchivo').addEventListener('click', () => {
  window.electronAPI.abrirArchivo();
});

document.getElementById('cambiarFondo').addEventListener('click', () => {
  document.body.style.background = getColorAleatorio();
});

document.getElementById('cambiarIdioma').addEventListener('click', () => {
  idioma = idioma === 'es' ? 'en' : 'es';
  actualizarTexto();
});

window.electronAPI.onDatoGuardado((mensaje) => {
  document.getElementById('respuesta').textContent = mensaje;
});

function getColorAleatorio() {
  const colores = [
    'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)',
    'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)'
  ];
  return colores[Math.floor(Math.random() * colores.length)];
}

function actualizarTexto() {
  document.querySelector('h1').textContent = idioma === 'es' ? 'App de Escritorio Bonita 😍' : 'Beautiful Desktop App 😍';
  document.getElementById('guardar').textContent = idioma === 'es' ? 'Guardar en archivo' : 'Save to file';
  document.getElementById('saludar').textContent = idioma === 'es' ? 'Saludar' : 'Greet';
  document.getElementById('limpiar').textContent = idioma === 'es' ? 'Limpiar entrada' : 'Clear input';
  document.getElementById('info').textContent = idioma === 'es' ? 'Mostrar info' : 'Show info';
  document.getElementById('abrirArchivo').textContent = idioma === 'es' ? 'Abrir archivo' : 'Open file';
  document.getElementById('cambiarFondo').textContent = idioma === 'es' ? 'Cambiar fondo' : 'Change background';
  document.getElementById('cambiarIdioma').textContent = idioma === 'es' ? 'Cambiar idioma' : 'Change language';
}
