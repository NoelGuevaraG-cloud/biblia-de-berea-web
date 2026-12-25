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

// Cada versión conserva un evento GoatCounter y un activo GitHub independientes.
const versiones = [
  { enlace: '#descargar-apk', clics: '#total-clics', descargas: '#total-descargas', etiqueta: 'v0.9.6', nombre: 'Biblia-de-Berea-v0.9.6.apk' },
  { enlace: '#descargar-apk-099', clics: '#total-clics-099', descargas: '#total-descargas-099', etiqueta: 'v0.9.9', nombre: 'Biblia-de-Berea-v0.9.9.apk' },
];
const codigo = document.querySelector('#alcance').dataset.goatcounterSite;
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
  for (const version of versiones) {
    const evento = document.querySelector(version.enlace)?.dataset.goatcounterClick;
    const destino = document.querySelector(version.clics);
    if (evento && destino) {
      mostrarContador(
        destino,
        `${sitio}/counter/${encodeURIComponent(evento)}.json`,
        totalGoatCounter,
        true
      );
    }
  }
}

const repositorio = 'NoelGuevaraG-cloud/biblia-de-berea-web';
for (const version of versiones) {
  const enlace = document.querySelector(version.enlace);
  const destino = document.querySelector(version.descargas);
  const urlEsperada = `https://github.com/${repositorio}/releases/download/${version.etiqueta}/${version.nombre}`;
  if (!destino || enlace?.href !== urlEsperada) continue;
  const api = `https://api.github.com/repos/${repositorio}/releases/tags/${version.etiqueta}`;
  mostrarContador(destino, api, datos => {
    if (datos?.tag_name !== version.etiqueta || datos?.draft || datos?.prerelease) return null;
    const adjunto = Array.isArray(datos?.assets) &&
      datos.assets.find(activo => activo?.name === version.nombre && activo?.browser_download_url === urlEsperada);
    return Number.isSafeInteger(adjunto?.download_count) && adjunto.download_count >= 0
      ? new Intl.NumberFormat('es-NI').format(adjunto.download_count)
      : null;
  });
}
