# Sitio de Grupo Primo Importaciones (GPI)

Sitio estático bilingüe (español / inglés) listo para GitHub Pages en gpimportaciones.mx.

## Páginas
| Archivo | Contenido |
|---|---|
| index.html | Inicio: GPI, Giffard como marca estrella, a quién atendemos, proceso, cocteles, cobertura |
| giffard.html | Historia de Giffard, catálogo de 22 licores + Frambuesa, línea sin alcohol (próximamente), West Cup |
| cocteles.html | 8 recetas |
| donde-comprar.html | Mapa y lista de los 10 distribuidores |
| nosotros.html | Visión y filosofía de GPI |
| contacto.html | Formulario de prospectos |
| privacidad.html | Aviso de privacidad (falta llenar datos) |

## Qué editar (todo está en `assets/js/data.js`)
- **Correo, WhatsApp e Instagram de GPI**: bloque `GPI_CONFIG` al inicio. Lo que quede vacío no aparece en el sitio.
- **Contacto de distribuidores**: llena `web`, `telefono`, `whatsapp`, `email` o `instagram` de cada uno en `GPI_DISTRIBUIDORES`. Mientras estén vacíos, el sitio muestra "Solicitar contacto" y el lead te llega a ti.
- **Catálogo y recetas**: `GPI_SKUS` y `GPI_RECETAS`.

## Pendientes antes de publicar
1. Confirmar que existe el buzón `ventas@gpimportaciones.mx` (o cambiarlo en `GPI_CONFIG`).
2. El primer envío del formulario manda un correo de activación de FormSubmit a ese buzón: hay que darle clic una vez.
3. Crear el buzón admin@gpimportaciones.mx (correo para derechos ARCO del aviso de privacidad) si no existe.
4. Fichas técnicas: están en `assets/fichas/`. Faltan las de Pimiento de Espelette y Crema de Frambuesa; al tenerlas, guárdalas como `giffard-espelette-ficha-tecnica.pdf` y `giffard-framboise-ficha-tecnica.pdf` y agrega `ficha:true` a esos licores en `data.js`.
5. Cuentas que ya sirven Giffard: se editan en `GPI_CUENTAS` al final de `data.js`.

## Enlaces para campañas de correo
El formulario se llena solo con parámetros en la liga:
- `https://gpimportaciones.mx/contacto.html?tipo=hotel&ciudad=Cancun`
- `https://gpimportaciones.mx/?lang=en` abre el sitio en inglés
- `tipo` acepta: hotel, cadena, bar, distribuidor, bartender
- Agrega `utm_source`, `utm_medium` y `utm_campaign` y llegarán en cada solicitud para saber qué campaña funcionó.

## Publicar en GitHub Pages
1. Crea un repositorio (por ejemplo `gpi-sitio`) en la cuenta u organización de GPI.
2. Sube **todo el contenido de esta carpeta** (incluyendo `assets`, `CNAME` y `.nojekyll`) a la raíz del repositorio.
3. Settings > Pages > Source: rama `main`, carpeta `/ (root)`.
4. En el DNS de gpimportaciones.mx:
   - Registros A del dominio raíz hacia 185.199.108.153, 185.199.109.153, 185.199.110.153 y 185.199.111.153
   - CNAME `www` hacia `<usuario-u-organizacion>.github.io`
   - No toques los registros MX (correo de Google Workspace).
5. Cuando GitHub valide el dominio, activa "Enforce HTTPS".
