let copiaActiva;

for (const boton of document.querySelectorAll('.copiar-cuenta')) {
  const numero = boton.previousElementSibling;
  const estado = boton.nextElementSibling;
  const fila = boton.closest('div');
  const [banco, moneda] = fila.querySelector('dt').textContent.trim().split(' · ');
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
      estado.textContent = `Cuenta ${banco} en ${moneda.toLocaleLowerCase('es')} copiada.`;
      copia.temporizador = setTimeout(() => { estado.textContent = ''; }, 4500);
    } catch {
      if (copiaActiva !== copia) return;
      const rango = document.createRange();
      rango.selectNodeContents(numero);
      const seleccion = window.getSelection();
      seleccion.removeAllRanges();
      seleccion.addRange(rango);
      estado.textContent = 'Número seleccionado. Usa la opción Copiar de tu navegador.';
    }
    fila.scrollIntoView({ block: 'nearest' });
  });
}
