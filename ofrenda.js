let copiaActiva;
const alternativaCopia = 'Número seleccionado. Cópialo desde el menú.';

for (const boton of document.querySelectorAll('.copiar-cuenta')) {
  const numero = boton.previousElementSibling;
  const espacio = boton.nextElementSibling;
  const estado = espacio.querySelector('.estado-copia');
  const fila = boton.closest('div');
  const [banco, moneda] = fila.querySelector('dt').textContent.trim().split(' · ');
  const confirmacion = `Cuenta ${banco} en ${moneda.toLocaleLowerCase('es')} copiada.`;
  espacio.dataset.confirmacion = confirmacion;
  espacio.dataset.alternativa = alternativaCopia;
  boton.hidden = false;

  boton.addEventListener('click', async () => {
    if (copiaActiva) {
      clearTimeout(copiaActiva.temporizador);
      copiaActiva.estado.textContent = '';
    }
    const copia = { estado };
    copiaActiva = copia;
    try {
      await navigator.clipboard.writeText(numero.textContent.trim());
      if (copiaActiva !== copia) return;
      estado.textContent = confirmacion;
      copia.temporizador = setTimeout(() => { estado.textContent = ''; }, 4500);
    } catch {
      if (copiaActiva !== copia) return;
      const rango = document.createRange();
      rango.selectNodeContents(numero);
      const seleccion = window.getSelection();
      seleccion.removeAllRanges();
      seleccion.addRange(rango);
      estado.textContent = alternativaCopia;
    }
  });
}
