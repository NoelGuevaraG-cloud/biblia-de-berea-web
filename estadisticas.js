async function mostrarContador(destino, url, formatear, admitirSinRegistros = false) {
  try {
    const respuesta = await fetch(url, {
      credentials: 'omit',
      cache: admitirSinRegistros ? 'no-cache' : 'default',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(8000),
    });
    if (!respuesta.ok && !(admitirSinRegistros && respuesta.status === 404)) return;
    const total = formatear(await respuesta.json());
    if (total !== null) destino.textContent = total;
  } catch {
    // El mensaje de la página sigue visible si el servicio no responde.
  }
}

function totalGoatCounter(datos) {
  return typeof datos?.count === 'string' && datos.count.trim() ? datos.count : null;
}

const codigo = document.querySelector('#alcance').dataset.goatcounterSite;
const enlace = document.querySelector('a#descargar-apk');
if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(codigo)) {
  const sitio = `https://${codigo}.goatcounter.com`;
  const rutaPortada = '/biblia-de-berea-web';

  const medicion = document.createElement('script');
  medicion.async = true;
  medicion.referrerPolicy = 'no-referrer';
  medicion.dataset.goatcounter = `${sitio}/count`;
  medicion.dataset.goatcounterSettings = JSON.stringify({ path: rutaPortada });
  medicion.src = 'https://gc.zgo.at/count.js';
  document.head.append(medicion);

  mostrarContador(
    document.querySelector('#total-visitas'),
    `${sitio}/counter/${rutaPortada}.json?start=2026-12-05`,
    totalGoatCounter
  );
  const evento = enlace?.dataset.goatcounterClick;
  if (evento) {
    mostrarContador(
      document.querySelector('#total-clics'),
      `${sitio}/counter/${encodeURIComponent(evento)}.json`,
      totalGoatCounter,
      true
    );
  }
}

const repositorio = 'NoelGuevaraG-cloud/biblia-de-berea-web';
const prefijo = `/${repositorio}/releases/download/`;
const archivo = enlace && new URL(enlace.href);
if (archivo?.origin === 'https://github.com' && archivo.pathname.startsWith(prefijo)) {
  const [etiqueta, nombre, extra] = archivo.pathname.slice(prefijo.length).split('/');
  if (etiqueta && nombre?.toLowerCase().endsWith('.apk') && extra === undefined) {
    const descargas = document.querySelector('#total-descargas');
    descargas.textContent = 'Datos todavía no disponibles';
    const api = `https://api.github.com/repos/${repositorio}/releases/tags/${etiqueta}`;
    mostrarContador(descargas, api, datos => {
      const adjunto = Array.isArray(datos?.assets) &&
        datos.assets.find(activo => activo?.browser_download_url === archivo.href);
      return Number.isSafeInteger(adjunto?.download_count) && adjunto.download_count >= 0
        ? new Intl.NumberFormat('es-NI').format(adjunto.download_count)
        : null;
    });
  }
}
