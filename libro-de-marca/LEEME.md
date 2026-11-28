# IntegraDogs · Libro de marca (web)

Este libro de marca es una sola página web, pensada para celular primero. Studio Gloz se lo presenta a Fátima Chahud (IntegraDogs) como propuesta privada. Cuando ella lo apruebe, sirve de dirección de arte para la landing.

Para verlo, abrí `index.html` en Chrome. Para verlo como en un celular: clic derecho › Inspeccionar › ícono de celular › iPhone SE o 375 px.

## Qué hay en la carpeta

| Archivo o carpeta | Qué es |
|---|---|
| `index.html` | La página. Arriba tiene un sprite: el logo vectorizado, el cocker por piezas (de perfil `c-*` y de frente `cf-*`, solo para la portada), los garabatos y los íconos. Cada pieza que se mueve lleva su punto de giro en su atributo, por ejemplo `data-pata="131 232"`. Cada capítulo empieza y termina con un comentario `<!-- ===== 0X Nombre (inicio/fin) ===== -->`. |
| `css/libro.css` | Colores, letras y diseño. Los valores de la marca están arriba, en `:root`. |
| `js/libro.js` | Movimiento: la entrada de la portada, la correa, los comandos del cocker, las apariciones al bajar y los enlaces de WhatsApp. |
| `img/logo/logo.svg` | Logo redibujado en vector, con dos piezas: `logo__huella` y `logo__letras`. Toma el color del texto (`currentColor`). |
| `img/fotos/` | Fotos de @integradogs_cr en WebP (un formato de imagen liviano), de 900 px o menos. |
| `img/cocker-original.webp` | El cocker plano original, recortado de su flyer. |
| `img/favicon.svg`, `img/apple-touch-icon.png`, `img/og-libro.jpg` | El ícono de la pestaña, el ícono para iPhone (180 px) y la tarjeta que se ve al compartir el enlace (1200 × 630). |
| `fonts/` | Outfit, Montserrat y League Spartan en versión variable, solo con los caracteres latinos. |
| `vendor/` | GSAP 3.13.0 (con ScrollTrigger y SplitText) y Lenis 1.3.11. |

## Capítulos

| # | Capítulo | Gesto de movimiento |
|---|---|---|
| 00 | Vista previa de su portada: «Educar desde el vínculo.» El título va primero y completo; debajo, el texto, el botón con el dato del curso y la nota «Probalo». El cocker **de frente** y el sello girando forman una escena aparte. **Escritorio:** dos columnas, todo lo escrito a la izquierda y la escena a la derecha, a todo lo alto. **Tableta (600 a 899 px):** título a lo ancho y, debajo, el texto a la izquierda con la escena a la derecha. **Celular:** igual que tableta, pero el texto corto (sin la segunda frase), el sello sobre el cocker y la nota a todo lo ancho. El tamaño de «vínculo.» (`--gig`) sale del ancho **y** del alto de la pantalla, así nada se corta en laptops bajitas (probado en 1280 × 600, 1366 × 650 y 1536 × 730). Al fondo, 12 garabatos que flotan (flores, estrellas, corazones, hueso, huella, pelota y destellos), en celular solo en las franjas libres de arriba y de abajo. | Firma: las letras rebotan, el cocker entra de un salto y aterriza junto al sello, la estrella de graduación cae sobre la «l» de «el» y la correa se dibuja desde su placa hasta el botón, con un rizo que pasa siempre por debajo y a la derecha del texto. Después le da la pata hacia el botón. |
| 01 | Esencia: cita, 4 pilares, lo que nunca usan, respaldo | Los pilares se pegan como stickers, los collares se tachan y las cifras cuentan. |
| 02 | Logo: versiones, aire, tamaños mínimos, usos incorrectos | La huella se estampa y las letras se asientan. |
| 03 | Color: la aurora, 10 pelotitas y la proporción | Las pelotitas rebotan. Al tocarlas se copia el código. |
| 04 | Letras: Outfit, League Spartan, Montserrat y un mini flyer | Los títulos entran palabra por palabra. |
| 05 | Mascota: el antes y el después, cómo usarlo y «Dale una orden» | Comandos «Mírame», «Dame la pata» y «¡Bien hecho!». |
| 06 | Elementos: los 6 garabatos, las losetas del patrón, la correa, la estrella y el sello | Los garabatos se dibujan solos y el sello gira. |
| 07 | Fotografía: álbum de 4 polaroids (graduación con montañas, retrato con bandana, westie con certificado y familia con golden) y qué sí y qué evitar | Las polaroids caen y se pegan, cada una con su inclinación. |
| 08 | Voz: rasgos, «no / sí» en burbujas de chat y vocabulario | Las burbujas aparecen como en un chat. |
| 09 | Tu página vende: embudo de 4 pasos, chat, servicios con su botón | La correa recorre los pasos al bajar y el chat responde. |
| 10 | Cierre: «¿Así se siente tu marca?» con dos botones a Studio Gloz | El cocker saluda con la pata. |

## Dirección de arte «Aurora de recreo» (valores técnicos)

- **Colores:**
  - Violeta `#694ABF`: fondo, con su patrón de garabatos al 12 %.
  - Tinta `#24193D`: derivada del violeta; es el trazo de los dibujos y el texto sobre claro.
  - Magenta `#ED4A99`: botones.
  - Magenta para texto `#BE2475`: solo la letra chica magenta sobre blanco o papel (5.68:1 sobre blanco). El magenta normal ahí daba 3.5:1.
  - Papel `#FFF6FB`: las hojas.
  - Coral `#F78A69`, celeste `#8BD6F5`, lila `#A288DC`, amarillo `#F9D24A`, rosa chicle `#F6A8CE` y fucsia `#E8489A`.
  - Derivados: violeta hondo `#4C3299` (sombra), magenta claro `#F57DB6` (hover), chicle claro `#F9BEDB` y papel 2 `#FBE6F1`.
- **Contrastes (fórmula WCAG):**
  - Tinta sobre magenta (el botón): 4.71:1. Por eso el botón lleva letra oscura; la blanca daba 3.48:1 y no pasaba.
  - Blanco sobre violeta: 6.30:1.
  - Tinta sobre papel: 15.47:1.
  - Violeta sobre papel: 5.95:1.
  - Gris `#5E4F7A` sobre papel: 6.90:1.
  - Sobre la aurora, el texto blanco se apoya en un velo violeta arriba y en una sombra de tinta. La palabra gigante lleva contorno y sombra de tinta.
- **Letras:**
  - Outfit de 600 a 900 para titulares.
  - League Spartan en mayúsculas para cejas y etiquetas.
  - Montserrat de 300 a 800 para el texto.
- **Forma:**
  - Radios de 32, 24, 16 y 10 px.
  - Trazo de tinta de 2.5 px.
  - Sombra sólida de 6 px en tinta, y de 8 px en violeta hondo para las hojas.
- **Movimiento:**
  - Entradas con `power3.out`, de 0.8 s, escalonadas cada 0.07 s y con un recorrido de 28 px.
  - Piezas chicas con `back.out(1.7)`.
  - La correa con `power2.inOut`.
  - Lenis con `lerp 0.1`.
  - El trazo tiembla porque `feTurbulence` cambia de semilla cada 140 ms.
  - La firma dura unos 3.3 s y se salta con un toque en la portada.
- **Sin JavaScript y con «Reducir movimiento»:** todo se ve completo y quieto. La correa se dibuja quieta y los comandos del cocker siguen respondiendo, con el bocadillo. Lo revisó `revisar-sitio.mjs` a 375 px y a 1440 px: sin desbordes ni errores de consola. Las librerías cargan.

## Qué editar fácil

- **Textos:** en `index.html`, dentro de cada capítulo.
- **Mensajes de WhatsApp:** en el atributo `data-msj` de cada botón. `data-wa="fatima"` va al +506 7184-9174 y `data-wa="studio"` al +506 6265-2841. Los números están en la constante `NUM` de `js/libro.js`. El `href` escrito en el HTML es el respaldo por si falla el JavaScript.
- **Colores:** en `:root` de `css/libro.css`.
- **Cambios ya publicados:** subí el número de `?v=2` de `libro.css` y `libro.js` en `index.html`, así los navegadores no muestran la versión vieja guardada (eso se llama caché).

## De dónde sale cada dato

Todo sale del Instagram @integradogs_cr, revisado el 27 de noviembre de 2026 (ver `../fase1-recursos/BRAND-KIT.md`):

- El curso grupal: 9 de enero de 2027, sábados de 8:30 a 10:00 a. m., 6 semanas, Residencial Naturaleza del Este en Tres Ríos, ₡70.000 o ₡132.000. Viene del flyer fijado de noviembre de 2026.
- La reserva del 50 % y los grupos de 8 a 10 perros: de la destacada «Q&A».
- Los +170 graduados: de un reel de abril de 2026.
- La certificación AAS DISCAN y DTI, 150 h: del post fijado del 7 de junio de 2026.
- La cita de Fátima: de su reel de presentación de noviembre de 2026.

## Por validar (lo que decidió Studio Gloz)

1. El **logo** se vectorizó a partir de la foto de perfil (1080 px). Hay que compararlo con el original.
2. Los **colores** son los leídos de sus publicaciones. **Tinta**, **papel** y los demás derivados son nuestros.
3. Las **letras** son las gratuitas más parecidas a sus diseños de Canva. Los títulos de los flyers no están confirmados como Outfit.
4. El **botón** es magenta con letra oscura, no blanca, para que se lea bien.
5. El **cocker** se redibujó de cuerpo entero con el trazo a mano de la referencia de Pets & Health: sentado de perfil en los capítulos y **de frente en la portada**. La pose de frente es nueva; la original de Fátima es solo de perfil.
6. Las **piezas nuevas** son nuestras: la correa, la estrella de graduación como tilde, el sello giratorio y el sello «Certificada».
7. El **lema** de la portada es «Educar desde el vínculo», tomado de su post sobre Kay.
8. El **titular** del capítulo de esencia es «No arreglamos perros. Enseñamos a entenderlos.», adaptado de su texto sobre las red flags.
9. Los **pilares** (Respeto, Vínculo, Transparencia, Celebración) y la tabla de voz «no / sí» los redactamos nosotros con sus ideas.
10. Las **reglas de foto** y las de uso del logo (aire, mínimos de 100 px y 2,5 cm, usos incorrectos) también son nuestras.
11. La **respuesta del chat** de ejemplo («Para reservar se paga el 50 %…») la escribimos nosotros a partir de su Q&A.
12. **Studio Gloz** es la firma y el +506 6265-2841 es el número de los botones del cierre. Hay que confirmar que es el correcto.
13. Las **4 fotos del álbum** las elegimos nosotros de su Instagram. En `img/fotos/` quedan otras sin usar (clase grupal, chihuahua, perro de bandana) por si ella prefiere cambiar alguna.
14. Los botones de la portada y de servicios van **al número de Fátima**: si ella comparte el enlace antes de aprobarlo, sus clientes podrían escribirle desde la propuesta.
15. El **orden de la portada** cambió: título completo primero y el cocker con el sello como escena aparte, en lugar del título partido con el texto en medio. La **flor** de cinco pétalos de los garabatos de fondo es nueva; las demás piezas ya estaban en su patrón.

## Pendientes

- [¿CÓMO SE LLAMA TU COCKER?]: el nombre de la mascota.
- [PRECIO O DESDE] de los programas a domicilio y de modificación conductual.
- El logo original (SVG o Canva) y los códigos de color oficiales, si existen.
- Fotos en alta resolución y **permiso de cada familia** que aparece antes de usarlas en la landing pública.
- Al publicar el libro: subir la carpeta completa. Para que la tarjeta de WhatsApp muestre la imagen, `og:image` tiene que llevar la dirección completa (`https://…/img/og-libro.jpg`). La página tiene `noindex` para que Google no la muestre.

## Cómo publicarlo para enviárselo

Se puede publicar igual que Pets & Health, en GitHub Pages con un repositorio propio, o en Netlify Drop con sesión iniciada, arrastrando la carpeta `libro-de-marca`. En los dos casos pasá a `og:image` la dirección completa antes de compartir el enlace.
