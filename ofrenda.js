const estadoCopia = document.querySelector('#estado-copia');
let temporizadorCopia;

for (const boton of document.querySelectorAll('.copiar-cuenta')) {
  const numero = boton.previousElementSibling;
  const [banco, moneda] = boton.closest('div').querySelector('dt').textContent.trim().split(' · ');
  boton.hidden = false;

  boton.addEventListener('click', async () => {
    clearTimeout(temporizadorCopia);
    estadoCopia.textContent = '';
    try {
      await navigator.clipboard.writeText(numero.textContent.trim());
      estadoCopia.textContent = `Cuenta ${banco} en ${moneda.toLocaleLowerCase('es')} copiada.`;
      temporizadorCopia = setTimeout(() => { estadoCopia.textContent = ''; }, 4500);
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
