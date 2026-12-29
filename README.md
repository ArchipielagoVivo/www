# Archipiélago Vivo — Web anterior y medición de visitas

> **La web ya no se edita aquí.** La portada, la agenda, el blog y los textos legales están en la carpeta `web/` de [`archipielagovivo-app`](https://github.com/ArchipielagoVivo/archipielagovivo-app), junto al mapa y la inscripción, y desde allí se publican en [archipielagovivo.org](https://archipielagovivo.org/). Lo que se cambie en estas páginas no sale en la web.

## Qué queda aquí

| Archivos | Qué son |
|---|---|
| `Code.gs` | Receptor de la medición de visitas, en Google Apps Script |
| `ANALYTICS_SETUP.md` | Notas de cuando se puso en marcha la medición |
| Todo lo demás (`index.html`, `mapa.html`, `agenda.html`, `blog/`, `styles.css`, `analytics.js`…) | Copia de la web anterior, sin uso |

El `analytics.js` que usan la web y la TV es el de [`web/analytics.js`](https://github.com/ArchipielagoVivo/archipielagovivo-app/blob/main/web/analytics.js) en `archipielagovivo-app`. Los cambios se hacen allí.

## Cómo funciona la medición

```text
Navegador → analytics.js → Google Apps Script → hoja de Google, pestaña «Eventos»
```

No usa Google Analytics, cookies ni almacenamiento del navegador.

- **Sesión.** Cada visita recibe un identificador aleatorio que viaja en los enlaces entre `archipielagovivo.org` y sus subdominios (`av_session`, `av_entry`). No se guarda en el navegador.
- **Origen.** Se conservan los parámetros `utm_*`, `av_location`, `av_island` y `av_municipality` de la dirección. La página externa de la que llega la visita (`referrer`) no se envía.
- **Subdominios.** Se anotan con una ruta propia: `https://tv.archipielagovivo.org/` es `/@tv/`.
- **Pruebas.** Con `?nostats=1` en la dirección no se envía nada, tampoco al seguir enlaces internos.

### Eventos propios

Además de cada página vista, una página puede enviar otros eventos:

```js
AVAnalytics.track('tv_channel_change', { channel_id: 'general', action_from: 'fuerteventura' });
```

Los valores pueden ser textos, números o sí/no. Hoy los usa la TV. En algunos, como el inicio de la emisión y los errores, añade datos técnicos: plataforma, tipo de dispositivo y conexión. El navegador (`user_agent`) no se envía aunque una página lo pase.

### El receptor

> El `Code.gs` de este repositorio solo guarda las páginas vistas, con las 15 columnas de `EXPECTED_HEADERS`: anota cualquier evento como `pageview` e ignora los demás datos. **Puede no coincidir con el que está en uso en Google.** Antes de cambiarlo, comparen los dos.

Para instalarlo en una hoja:

1. Abrir la hoja que tiene la pestaña `Eventos`, con esas columnas en la primera fila.
2. **Extensiones → Apps Script** y pegar `Code.gs`.
3. Ejecutar `configurar()` una vez y dar los permisos.
4. Implementarlo como aplicación web con acceso anónimo.
5. Poner la dirección `/exec` en `web/analytics.js`, en `archipielagovivo-app`.

Si cambia lo que se recoge, hay que actualizar también las páginas de privacidad y cookies, en `web/`.
