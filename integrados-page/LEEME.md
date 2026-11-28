# IntegraDogs · Web

Página única en Angular 22, prerenderizada como HTML estático para Cloudflare Pages.
Referencia de diseño: la composición y el estilo «sticker» salen del libro 1 (`../libro-de-marca/`); los recursos (logo, cocker, íconos, aurora, fuentes y colores) salen del libro 2 (`../libro-de-marca-2/`). Datos: `../fase1-recursos/BRAND-KIT.md`.

## Estado

**Capa 1 (cimientos), lista.** Funciona el prerender, ya están los valores de la marca, las fuentes propias, el contenido tipado y el esqueleto de las 8 secciones con su contenido real, todavía sin diseño ni movimiento.

**Secciones diseñadas (2026-11-28):** Portada y menú, Curso grupal, Cómo trabajo, Teacher Fati, Graduados, A domicilio, Preguntas y Contacto, aprobadas. El pie está hecho y espera aprobación. Falta el menú fijo al bajar, la barra fija de WhatsApp en celular, el SEO, la página 404 y `_headers`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm start` | Servidor de desarrollo en `http://localhost:4200` |
| `npm run build` | Genera el sitio estático en `dist/integrados-page/browser/`, que es la carpeta que se sube a Cloudflare Pages |

## Vista previa en GitHub Pages

Cada push a `main` que toque `integrados-page/`, `libro-de-marca/` o el workflow publica la vista previa para el cliente (`.github/workflows/pages.yml`, en la raíz del repo):

- Landing: https://holaagloz.github.io/integradogs/
- Libro de marca: https://holaagloz.github.io/integradogs/libro-de-marca/

Pages sirve el sitio en una subcarpeta, y el código pide los recursos con rutas absolutas (`url(/img/...)`), que solo funcionan en la raíz. Por eso el workflow hace el build con `--base-href /integradogs/` y después corre `herramientas/preparar-pages.mjs`, que antepone la subcarpeta a esas rutas y agrega `noindex`. El código fuente no cambia y el build para Cloudflare sigue siendo `npm run build`. Para probarlo en Windows con Git Bash, antepone `MSYS_NO_PATHCONV=1`; si no, `/integradogs/` se convierte en una ruta de Windows.

## Estructura

```
src/
├── index.html            ← head base, guardia no-js/js, precarga de fuentes
├── styles.css            ← @font-face, valores de la marca (:root), base y piezas comunes
└── app/
    ├── app.ts            ← compone la página en el orden aprobado
    ├── core/             ← lógica sin interfaz
    │   ├── content/      ← content.model.ts (tipos) y site-content.ts (todos los datos)
    │   ├── whatsapp/     ← enlaces wa.me con mensaje por botón
    │   └── format/       ← colones (₡70.000) y fechas en español
    ├── shared/           ← dato (marcador amarillo), boton-whatsapp, fuente, revelar (aparecer al bajar)
    ├── layout/           ← encabezado (menú) y pie
    └── sections/         ← portada, curso-grupal, como-trabajo, teacher-fati,
                            graduados, domicilio, preguntas, contacto
public/
├── fonts/                ← League Spartan, Quicksand, Montserrat (latin + latin-ext) y sus licencias OFL
└── img/                  ← copia de libro-de-marca-2/img (logo, íconos, cocker, fondos, favicon)
                            y las capas del cocker: sentado-magenta-solo y -destello-1 a 6
herramientas/
└── separar_destellos.py  ← separa los destellos del cocker oficial (Pillow + numpy)
```

## Qué editar fácil

- **Textos, precios, fechas y mensajes de WhatsApp:** todo está en `src/app/core/content/site-content.ts`.
- **Un dato pendiente** se escribe `pendiente('[ASÍ]')` y aparece en la página como marcador amarillo. Cuando Fátima lo confirme, se reemplaza por el valor.
- **Colores, letras, radios y tiempos:** `:root` de `src/styles.css`.

## Decisiones técnicas

- **Estático puro:** `outputMode: "static"`, sin servidor Express. Cloudflare Pages solo sirve archivos.
- **Sin router:** es una sola página. Quitarlo bajó el JavaScript inicial de 75 a 55 kB transferidos. Si algún día hay más páginas, se agrega `provideRouter`.
- **Fuentes:** dos archivos por familia con `unicode-range`. El `latin` es el mismo del libro 2. El `latin-ext` trae el ₡ (comprobado en los tres archivos) y el navegador solo lo descarga cuando la página lo usa. Origen: `@fontsource-variable/*` 5.3.0 (archivos de Google Fonts). Se precargan League Spartan y Montserrat latin.
- **Colones sin `Intl`:** `es-CR` agrupa con espacio (₡70 000) y la marca escribe ₡70.000.
- **Fechas sin `Date`:** se leen como texto para no correrse un día por la zona horaria de la máquina.
- **Botón con letra tinta:** 4.85:1 sobre magenta. Al pasar el cursor, se aclara a `#F06BAD` (5.97:1).
- **Preguntas con `<details>`:** se abren aunque falle el JavaScript.
- **Portada:** coreografía 100 % CSS, sin librerías. El único código traza la correa (`portada.ts`) midiendo con `offsetLeft/Top`, que no cuenta las transformaciones de la animación. Todo lo que se mueve está bajo `prefers-reduced-motion: no-preference` y `.js`: sin JavaScript o con «Reducir movimiento» se ve completa y quieta.
- **Cocker oficial con movimiento sin redibujarlo:** `herramientas/separar_destellos.py` saca los 6 destellos amarillos a archivos propios y rellena con el color plano de la oreja lo que tapaba el destello grande. Encima de la imagen van, en SVG, un collar violeta con placa (de ahí sale la correa) y dos párpados del tono de su cara (`#E48CC1`) para el parpadeo. Las capas vacías `salto`, `arco`, `aterriza` y `respira` sostienen un movimiento cada una.
- **Tiempos de la firma:** ceja 0.05 s · garabatos 0.1 s (escalón 0.07 s) · palabras 0.15 s · letras 0.35 s (escalón 0.055 s) · salto 0.85 s (0.62 s) · aterriza 1.47 s · destello del título 1.2 s · texto 1.55 s · destellos del cocker 1.75 s (escalón 0.09 s) · correa 1.8 s (0.85 s) · sello 2.2 s · botón 2.45 s · dato 2.6 s. Vida propia: respira cada 3.2 s, parpadea cada 5.2 s, la placa se mece cada 6 s y cada destello titila a su ritmo (2.2 s + 0.37 s por destello).
- **Botón sticker:** borde de tinta de 2.5 px, sombra sólida `0 6px 0` y el ícono de WhatsApp en un círculo de tinta. Al presionar se hunde (cambia la forma, no el color).
- **Aparecer al bajar:** la directiva `appRevelar` solo esconde, ya en el navegador, lo que está debajo de la pantalla, y lo revela al llegar (clases `por-revelar` → `revelado`). Sin JavaScript o con «Reducir movimiento» no esconde nada. `data-revela` sube y aparece, `data-revela="pop"` crece con rebote, y `--d` marca el turno (× 80 ms).
- **Piezas comunes del libro 1** en `styles.css`: `.cabeza` (ceja oscura con destello y título grande) y `.hoja` (papel con borde de tinta y sombra sólida).
- **Curso grupal:** ficha de papel con calendario, datos, precio con corte de boleto y botón; «Así funciona» como rastro de huellas que se estampan; «Lo que aprende» con estrellas que destellan. Los pasos se arman con los datos de `curso` (reserva, requisito, duración, grupo y cierre), sin repetir cifras a mano.
- **Cómo trabajo:** frase de Fátima con «comprendidos.» resaltado en amarillo; hoja con los pilares y el busto celeste asomado detrás, con un corazón que late (gesto de la sección).
- **Preguntas:** acordeón nativo (`<details name>`): funciona sin JavaScript y abre una pregunta a la vez; la primera viene abierta. Cada pregunta es una tarjeta sticker con un hueso que se menea al abrir (gesto de la sección). Al lado, el cocker celeste con un globo «?» sentado sobre la tarjeta amarilla para escribirle a Fati. La altura se anima solo en navegadores con `interpolate-size`.
- **Contacto:** la aurora es clara (zonas celeste y amarilla), así que el texto no va directo sobre ella, sino en dos stickers de papel. Un globo de chat con el titular y el botón, con el busto coral asomado arriba (lleva un borde blanco de sticker para que no se pierda en los tonos cálidos). Y una tarjeta blanca con WhatsApp, Instagram, correo, horario y zona. El correo se vuelve enlace `mailto:` solo cuando deja de estar pendiente. Gesto: la pelota toma impulso, salta, rebota y el cocker levanta la nariz siguiéndola; se mueve aunque la página abra directo en `#contacto`.
- **Pie:** violeta con el patrón en blanco muy suave y el logo principal en blanco, como pide el libro 2, sin movimiento propio. Tiene la marca y el lema, los enlaces a las secciones, WhatsApp e Instagram (íconos en círculos amarillos con borde de tinta) y una base con los derechos, «Volver arriba» y la firma. Los títulos van en la pastilla de tinta de las cejas, porque el amarillo directo sobre violeta da 4.27:1. El foco del teclado pasa a amarillo dentro del pie.
- **Firma de Studio Gloz:** el mismo texto y logo de las otras webs del estudio («Página creada por · Studio» + logo Gloz en curvas, enlace a studiogloz.com), con la forma de esta web: un sticker azul Gloz (`#024AA9`, 8.2:1 con blanco) con borde de tinta, sombra sólida y un leve giro. Se endereza al pasar el cursor y se hunde al presionar. El azul Gloz solo aparece ahí.
- **Presupuesto de estilos por componente:** subido a 16 kB de aviso y 24 kB de error. La portada mide unos 13 kB.

## Por validar

1. Los mensajes de WhatsApp de cada botón (en `llamado.mensajes`).
2. El titular de la portada: hoy es el lema, «Educar desde el vínculo.».
3. «¡Escribime y te cuento todo!» como titular de Contacto (el libro 1 lo usa como ejemplo de la voz de la marca), y «Preguntale a Fati» y «Consultá el programa a domicilio» como botones secundarios.
4. El nombre en texto: «IntegraDogs» (la marca también escribe «Integradogs»).
5. Los tres pilares de «Cómo trabajo», redactados con frases de su Instagram y de su tarjeta.
6. Lo que sigue del libro 2: Montserrat para el texto, los colores derivados y la forma plana.
7. Collar violeta con placa amarilla agregado a la ilustración oficial, para que la correa tenga de dónde salir. La ilustración original no lo trae.
8. Sello de la portada: «Instructora canina · Certificada · AAS DISCAN». El libro 1 decía también «Dog Training International», pero el certificado es de DISCAN, que es miembro de DTI; por eso no se nombra a DTI.
9. Debajo del botón va el lugar del curso («Residencial Naturaleza del Este, Tres Ríos»), y la fecha queda en la ceja.
10. Logo principal (apilado) en el menú, como en el libro 1, en lugar del horizontal.
11. Cómo trabajo, en positivo como pide el brief: se quitaron la lista «Lo que no usamos» y la frase «Aquí no trabajamos desde el miedo…». Titular «No arreglamos perros. Enseñamos a entenderlos.» (del libro 1, a partir de sus palabras) y pilares Respeto, Vínculo y Transparencia, redactados con frases de su reel, su tarjeta y el libro 1.
12. «Fundadora de IntegraDogs» debajo de su nombre en la cita.
13. Textos de los pasos de «Así funciona» («Reservá tu campo», «Preparate para la primera clase», «Aprenden juntos cada sábado», «¡Graduación!»).
14. Debajo del nombre del curso va la frase de las edades («Sin edad máxima…»).
15. Teacher Fati: su presentación sale del post que ella escribió, recortada y en cuatro momentos (Reina, 2019, Cory y la certificación). El titular «¡Hola! Yo soy Fátima.», los títulos de cada momento y el orden son nuestros.
16. Pies de foto: «Teacher Fati y Cory», «Mini Fátima y Reina», «Certificada por DISCAN», y en el álbum «El logro se celebra», «Nuestros Embajadogs», «Con cariño» y «Toda la familia aprende».
17. Graduados: titular «Perros felices, familias orgullosas.» (del libro 1), la frase de debajo y el título «Cuadro de honor».
18. Sello oficial (la huella) estampado sobre su foto, como sticker redondo.
19. Preguntas: titular «Lo que más me preguntan.» y la tarjeta «¿Te quedó otra duda? Escribime y te respondo por WhatsApp.».
20. Contacto: título de la tarjeta «Dónde encontrarme» y la etiqueta «Clases» para la zona. Solo va el Instagram de la marca, no el personal (@fati_chahud).
21. Pie: títulos «En esta página» y «Escribime», la línea «© 2026 IntegraDogs · Tres Ríos, Costa Rica» y el mensaje de WhatsApp del pie («Vi la web de IntegraDogs y quiero más información.»).

## Pendientes

| Dato | Dónde |
|---|---|
| Dominio (canonical, Open Graph, sitemap) | `sitio.dominio` |
| Correo y horario de atención | `contacto` |
| Precio y zona del programa a domicilio | `domicilio` |
| Fotos oficiales de Fátima (las de ahora son de relleno: `fatima.webp` y `fatima-nina-reina.webp`) y certificado DISCAN en alta (hoy es el post de Instagram) | `teacherFati` |
| Permiso de imagen de las familias; las 4 fotos del álbum son de relleno (las del libro 1). Fotos de Kay, Taquito, Toby y Simón | `graduados` |
| Testimonio escrito real, con autorización | `graduados.testimonio` |
| Enlace a la guía de pecheras aprobadas | `curso.guiaPecheras` |

## Próximas capas

SEO (meta, Open Graph, canonical y sitemap con el marcador de dominio, `robots.txt`), página 404 y `_headers` para Cloudflare. Después, el diseño de cada sección según la tabla «En la web» del libro 2, las fotos optimizadas en WebP, el menú móvil, la barra fija de WhatsApp y el movimiento.
