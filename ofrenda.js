const estadoCopia = document.querySelector('#estado-copia');

for (const boton of document.querySelectorAll('.copiar-cuenta')) {
  const numero = boton.previousElementSibling;
  boton.hidden = false;

  boton.addEventListener('click', async () => {
    estadoCopia.textContent = '';
    try {
      await navigator.clipboard.writeText(numero.textContent.trim());
      estadoCopia.textContent = 'Número de cuenta copiado.';
    } catch {
      const rango = document.createRange();
      rango.selectNodeContents(numero);
      const seleccion = window.getSelection();
      seleccion.removeAllRanges();
      seleccion.addRange(rango);
      estadoCopia.textContent = 'Número seleccionado. Usa la opción Copiar de tu navegador.';
    }
  });
}
