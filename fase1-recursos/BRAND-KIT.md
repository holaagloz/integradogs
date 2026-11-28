# IntegraDogs — Brand Kit (Fase 1)

> Fuente: perfil de Instagram [@integradogs_cr](https://www.instagram.com/integradogs_cr/), revisado el 27-nov-2026.
> Se revisaron la bio, las 6 historias destacadas (portadas), las 3 publicaciones fijadas, ~60 miniaturas recientes (nov-2026 → ene-2026), 14 textos completos y la destacada "Q&A".
> Marcas: **[confirmado]** = leído directamente · **[estimado]** = deducido por análisis visual, hay que validarlo con la clienta.

---

## 1. Esencia de marca

| | |
|---|---|
| **Nombre** | IntegraDogs (se escribe también "Integradogs") |
| **Fundadora / instructora** | Fátima Chahud Wadsworth — "Teacher Fati" |
| **Tagline** [confirmado] | **"Educar desde el vínculo."** |
| **Qué es** | Escuela de educación canina respetuosa y libre de crueldad en Costa Rica |
| **Bio actual** | 🐾 Educación canina respetuosa y libre de crueldad · 🌟 Women Owned Business · 🩷 Contamos con respaldo internacional · ✨ Modificación conductual · 📍 Costa Rica |

**Manifiesto, en sus propias palabras** (reel de presentación de Fátima):
> "Integradogs nació desde una convicción: educar no debería significar imponer, sino enseñar desde el respeto, la empatía y el vínculo."
> "No existen perros que necesiten ser sometidos, existen perros que necesitan ser comprendidos."
> "Aquí no trabajamos desde el miedo, los castigos ni las imposiciones."

**Pilares para la web**
1. **Respeto y cero crueldad.** Sin collares de ahorque, púas ni eléctricos, y sin ninguna herramienta que cause dolor o miedo.
2. **Vínculo familia–perro.** "El entrenamiento no se trata de 'arreglar' perros, sino de enseñar a las familias a entenderlos."
3. **Transparencia.** La familia participa en el proceso y se lleva las herramientas para mantener los resultados.
4. **Respaldo profesional.** Certificación internacional.
5. **Mujer en un campo masculino.** "Women Owned Business", con un post del 8M sobre abrir camino.
6. **Celebración.** Graduaciones con certificado y una ⭐ estrella para cada estudiante.

**Tono de voz** [confirmado]
- Voseo costarricense: "Querés", "Escribime", "Aprovechá", "Comentá".
- Cálido, cercano y muy emotivo. Emojis frecuentes: 🐾 💗 🩷 ✨ ⭐ 🥹.
- Vocabulario propio: *alumnitos*, *estudiantes*, *graduación*, *cuadro de honor*, *Embajadogs*, *Teacher Fati*, *#TrainingTips*, *perris / peludos*.
- Orgullo por cada caso de éxito ("¡Estamos demasiado orgullosos de vos, Kay!").

---

## 2. Identidad visual

### Logo — [confirmado]
- Wordmark **"INTEGRA DOGS"** en tipografía display gruesa, redondeada y *unicase* (la "n" y la "e" en minúscula entre mayúsculas). Una **huella de perro de trazo blanco** se integra a la izquierda: sus dedos son óvalos y la almohadilla abraza la "D".
- Siempre en **blanco sobre el degradado** de marca.
- Archivos (extraídos del avatar a 1080 px, **no son vectoriales**):
  - `logo/avatar-perfil.jpg`: original, logo sobre degradado
  - `logo/logo-blanco-transparente.png`: PNG con fondo transparente, para fondos oscuros o el degradado
  - `logo/logo-violeta-transparente.png`: versión en violeta de marca para fondos claros (variante propuesta por nosotros, la marca no la usa)
- Existe una **variante de sello circular**: huella con "INTEGRADOGS" en curva, como marca de agua en los flyers.
- ⚠️ **Pedir el archivo original** (SVG, PDF o el diseño de Canva) para la versión final.

### Paleta de color — [estimado por extracción de píxeles]
La marca se reconoce por un **degradado multicolor con textura granulada (grain)**, entre rosa magenta, coral, lila y celeste, que parece una aurora pastel.

| Rol | Color | HEX | Dónde aparece |
|---|---|---|---|
| Primario | Rosa magenta | `#ED4A99` | Portada Q&A, botón "Inscripciones", títulos |
| Primario | Violeta | `#694ABF` | Portada Embajadores, caja de información de los flyers |
| Secundario | Coral / salmón | `#F78A69` | Portada Curso grupal, texto "Domicilio" |
| Secundario | Celeste | `#8BD6F5` | Portada Comunidad, la "A" de "a domicilio" |
| Acento | Rosa chicle claro | `#EA9BC7` / `#F9CBD4` | Mascota cocker |
| Acento | Amarillo destello | `#F9D24A` aprox. | Destellos ✨ junto a la mascota |
| Degradado (tonos medios) | Lila `#A288DC` · Rosa viejo `#D888A6` · Malva `#C3599E` · Azul niebla `#ADBAD0` | | Fondo del avatar y de los flyers |
| Neutro | Blanco | `#FFFFFF` | Logo y textos sobre el degradado |
| Neutro (propuesta) | Tinta violeta oscura | `#24193D` aprox. | Para textos largos en la web (la marca usa negro solo en el flyer de Black Friday) |

CSS de referencia para recrear el degradado:
```css
background:
  radial-gradient(at 15% 10%, #ED4A99 0, transparent 55%),
  radial-gradient(at 85% 20%, #F78A69 0, transparent 50%),
  radial-gradient(at 80% 75%, #8BD6F5 0, transparent 55%),
  radial-gradient(at 10% 90%, #694ABF 0, transparent 60%),
  #A288DC;
/* + capa de ruido (SVG feTurbulence) al ~8–12 % de opacidad para el grain */
```

### Tipografías — [estimado, los diseños están hechos en Canva]
| Uso | Fuente observada | Equivalente web (Google Fonts) | Confianza |
|---|---|---|---|
| Logo | Display unicase redondeada y gruesa | Usar el logo como imagen. No recrearlo con texto | — |
| Titulares grandes ("Entrenamiento Básico Canino") | Geométrica *heavy* con "a" de un piso | **Outfit 800** o **Lexend 800** | Media |
| Titulares en mayúsculas ("PROGRAMAS A DOMICILIO", "RED FLAGS!!!", "YA SOMOS 2000!") | **League Spartan** Bold | League Spartan | Alta |
| Cuerpo, subtítulos y datos ("Curso Grupal", "Inversión", listas, "@integradogs_cr" espaciado) | **Montserrat** Light / Regular / Bold | Montserrat | Alta |

### Elementos gráficos — [confirmado]
- **Mascota ilustrada:** cocker spaniel rosa de perfil, con orejas fucsia rizadas y destellos amarillos. Aparece en todos los flyers y en la portada "Alumnitos" (`imagenes/destacadas/alumnitos.jpg`). Es ideal como personaje de la web.
- **Patrón de doodles** en línea blanca: huesos, huellas, pelotas, corazones y estrellas de 4 y 8 puntas. Se ve en las portadas de las destacadas.
- **Cajas redondeadas** violeta con iconos de línea (calendario, reloj, pin) para los datos de cada curso.
- **Botón tipo píldora** magenta: "INSCRIPCIONES: 7184-9174 Fátima Chahud".
- **Recursos tipo scrapbook:** polaroids con cinta washi y fichas de "Conocé al primer grupo" (nombre, edad, raza).
- Fotos reales con luz natural sobre césped. Los perros llevan la **bandana de IntegraDogs** (estampado del degradado con el logo).

---

## 3. Servicios

### A) Curso grupal: Entrenamiento Básico Canino (servicio estrella) — [confirmado]
- **Qué incluye:** obediencia básica (mírame, caminata con correa, sentado, echado, quieto, venga y más), propiocepción, problemas sencillos de comportamiento, socialización adecuada y tips de educación.
- **Duración:** 6 semanas, 1 clase semanal de 1 h 30 min.
- **Próximo inicio:** **sábado 9 de enero de 2027**, de 8:30 a 10:00 a. m. (ediciones anteriores: domingos de 9:30 a 11:00 a. m.).
- **Lugar:** Residencial Naturaleza del Este, Tres Ríos.
- **Inversión:** **₡70.000 por perro** · **₡132.000 por 2 perros** del mismo hogar.
- **Reserva:** 50 % del valor (₡35.000).
- **Grupos:** 8–10 perros, con 10 cupos por edición.
- **Requisitos:** al menos la **3.ª vacuna**. No hay edad máxima: han recibido perros desde 3 meses hasta 11 años.
- **Pecheras:** publicaron una "guía rápida de pecheras aprobadas".
- **Cierre:** graduación con **certificado** y **estrella ⭐**. Hay un "cuadro de honor" con los mejores promedios.
- **Promo vigente:** Black Friday, **15 % de descuento** al matricular del 27 al 29 de noviembre.
- **Escala:** "La escuela canina que ha graduado a más de 170 estudiantes."

### B) Programas a domicilio — [confirmado, sin precio publicado]
> "Te acompaño paso a paso en el proceso educativo de tu perro, desde la comodidad de tu hogar. Fortalecemos el vínculo, corregimos conductas y creamos una convivencia más armoniosa."

### C) Modificación conductual — [confirmado en la bio, con casos reales]
Reactividad, miedo y timidez. Casos publicados:
- **Kay** (cruce de boyero australiano), reactiva a motos, carros y perros.
- **Toby**, reactividad.
- **Taquito**, de "sumamente tímido, con mucho miedo y cero obediencia" a uno de los mejores promedios en 6 semanas.
- **Simón**, cachorro de 3 meses con miedo a otros perros.

### D) Comunidad
- **Embajadogs:** programa de tutores creadores de contenido, lanzado en 2026 con formulario y fecha límite.
- **#TrainingTips con Teacher Fati:** consejos en video.
- Destacadas: Comunidad, Testimonios, Alumnitos, Embajadores, Q&A y Curso grupal.

---

## 4. Preguntas frecuentes (de la destacada "Q&A") — [confirmado]
| Pregunta | Respuesta de la marca |
|---|---|
| ¿Precio? | ₡70.000 por perro o ₡132.000 por dos perros del mismo núcleo familiar (que vivan en la misma casa). Para reservar se pide el 50 % (₡35.000). |
| ¿Edad mínima o máxima? | No distinguen por edad. Solo piden que el perro tenga al menos la tercera vacuna. No hay tope: han recibido perros desde 3 meses hasta 11 años. |
| ¿Cuándo empezar? | A cualquier edad pueden aprender. Recomiendan empezar lo antes posible por el periodo de socialización (de 2 a 7–8 meses), cuando se forma el temperamento. |
| ¿Tienen que ser cachorros? | ¡No! Aceptan perritos de todas las edades. |
| ¿Grupal o individual? | Grupal, con grupos de 8–10 perritos aproximadamente. Para trabajo individual existen los programas a domicilio. |
| Mi perro jala mucho la correa, ¿le sirve? | Sí. La caminata con correa es uno de los objetivos del curso. |

---

## 5. Prueba social y credenciales — [confirmado]
- **Certificación:** Fátima completó el curso "Instructor Canino" de **AAS DISCAN** (Associació d'Acció Social Discan, Barcelona): 150 horas en 2025, con calificación APTA. La entidad es Full Member de **Dog Training International (DTI)** y está acreditada por la Generalitat de Catalunya. Imagen: `imagenes/seleccion-web/certificacion-discan.jpg`.
- **Cifras:** +170 graduados · +125 perros y familias acompañados (según el reel de Fátima) · **2.376 seguidores** · 139 publicaciones. Celebraron "¡Ya somos 2000!".
- **Testimonios en video:** Simón, Toby, Gala y Elfie, Taquito y Kay.
- **Aliados y marcas etiquetadas:** @animalfriendcr, @doghood_cr, @ruffwearcostarica, @perrocaffecr, @lavete_cr, @alaskasbakery09 (queques de graduación).
- **Embajadoras:** @chomchis_, @alestilodeoli.

---

## 6. Contacto — [confirmado]
| Canal | Dato |
|---|---|
| WhatsApp / teléfono (inscripciones) | **+506 7184-9174** (Fátima Chahud) |
| Instagram de la marca | [@integradogs_cr](https://www.instagram.com/integradogs_cr/) |
| Instagram personal de Fátima | [@fati_chahud](https://www.instagram.com/fati_chahud/) |
| Lugar de clases | Residencial Naturaleza del Este, Tres Ríos (zona este de San José y Cartago) |
| Llamado a la acción habitual | "Envíanos un DM" / "Comentá ADIESTRAMIENTO" |
| Correo, sitio web, link en bio | **No encontrados.** Los posts mencionan un "link in bio" para formularios, pero hoy no hay enlace visible. |

---

## 7. Inventario de archivos
```
fase1-recursos/
├── BRAND-KIT.md                    ← este documento
├── logo/                           ← avatar original + 2 PNG transparentes
├── imagenes/
│   ├── seleccion-web/   (20)       ← fotos curadas para la propuesta (Fátima, graduados, mascota, certificación)
│   ├── posts/           (60)       ← miniaturas de publicaciones (00-xx = fijadas o más recientes)
│   └── destacadas/      (6)        ← portadas con el patrón de doodles en cada color de marca
└── raw/
    ├── posts-index.json            ← archivo ↔ URL ↔ texto alternativo / caption
    ├── captions.txt                ← 14 textos completos clave
    └── historias/qa-*.png          ← capturas de la destacada Q&A
```

---

## 8. Pendientes para la Fase 2 (pedir a la clienta)
1. **Logo vectorial** (SVG o PDF) y el **acceso o plantilla de Canva**, para confirmar las tipografías exactas.
2. **Fotos en alta resolución.** Instagram comprime: las miniaturas miden de 1080 a 1440 px y los reels están en baja.
3. **Precios y alcance** de los programas a domicilio y de modificación conductual.
4. **Correo**, horario de atención, si quiere formulario o solo WhatsApp, y si ya tiene **dominio**.
5. **Permiso de uso de imagen** de las familias y los perros que aparecen en las fotos y testimonios, antes de publicar la web.
6. Testimonios escritos (nombre del perro + frase corta) con autorización.

## 9. Ideas para el "¡Waoo!" (insumo para la Fase 2)
- **Hero** con el degradado *aurora* granulado y animado suavemente, el logo blanco y la mascota cocker con destellos que parpadean.
- Tagline grande: **"Educar desde el vínculo."** Debajo, un CTA píldora magenta: *"Reservá tu campo · Curso inicia 9 de enero"*.
- Sección **"Sin dolor, sin miedo"** con iconos tachados (ahorque, púas, eléctrico) frente a lo que sí hacen.
- **Muro de graduados** tipo polaroid con cinta washi, que da vuelta a la tarjeta para mostrar la historia (Kay, Taquito…). Usa su propio lenguaje de scrapbook.
- **"Conocé a Teacher Fati"**, con el collage de su infancia con perritos (ya lo publicó) y la certificación DISCAN/DTI.
- Contador animado de **+170 graduados ⭐**.
- FAQ en acordeón con las respuestas reales de la sección 4.
- Botón flotante de WhatsApp (+506 7184-9174) con su voseo: *"¡Escribime!"*.
