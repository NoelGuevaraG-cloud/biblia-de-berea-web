# Biblia de Berea

Sitio estático independiente. Abre `index.html` en un navegador para verlo localmente. La página usa HTML, CSS, un icono local y fuentes del sistema. No requiere instalación ni compilación.

## GitHub Pages

El destino es el repositorio público `NoelGuevaraG-cloud/biblia-de-berea-web`. En **Settings → Pages**, selecciona **Deploy from a branch**, la rama `main` y la carpeta `/(root)`. El archivo `.nojekyll` indica que Pages debe servir el sitio estático sin procesarlo con Jekyll.

La URL prevista es `https://noelguevarag-cloud.github.io/biblia-de-berea-web/`. Para confirmar el despliegue, abre la URL sin iniciar sesión y comprueba que carga la portada y que se ven los estilos, el icono y el estado de descarga.

## APK de prueba

La página enlaza el APK firmado 0.9.6 de la publicación `v0.9.6` de este repositorio web. Para actualizar la descarga, comprueba la firma, el identificador y la versión del nuevo APK. Adjunta el archivo a una publicación del repositorio web y verifica el enlace antes de actualizarlo en `index.html`.

## Contadores

- **Visitas.** Crea o abre el sitio en GoatCounter. En **Settings**, activa **Allow adding visitor counts on your website** y deja desactivado el registro de visitas individuales. En `index.html`, completa `data-goatcounter-site` con el código del sitio, la parte que va antes de `.goatcounter.com`. Con el código configurado, la página consulta el total desde el 5 de diciembre de 2026, fecha de activación. GoatCounter puede tardar hasta cuatro horas en reflejar visitas nuevas en su contador público.
- **Descargas.** Al habilitar el próximo APK, conserva `id="descargar-apk"` en el enlace directo de GitHub Releases. El contador lee las descargas del archivo concreto enlazado. Durante la pausa, no consulta la API ni muestra un cero.
