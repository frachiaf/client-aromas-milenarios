# Changelog

Todos los cambios relevantes del theme se documentan en este archivo. Cada agente debe leerlo antes de trabajar y actualizarlo al finalizar una modificación.

El formato se inspira en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las fechas usan `AAAA-MM-DD`.

## Unreleased

### Añadido — Precio con transferencia

- Objetivo (2026-12-11): mostrar el importe estimado por transferencia antes de comprar.
- Archivos: `snippets/am--transfer-price.liquid`, precios de ficha y tarjetas, resumen de carrito, Tienda Virtual, ajuste global, locales, guía de arquitectura y `tests/am-commerce.test.mjs`.
- Impacto: la línea se muestra en ficha, tarjetas de catálogo, búsqueda predictiva, recomendados, Tienda Virtual y ambos carritos. Usa el precio vigente de la variante o el total de productos después de descuentos. Los valores iniciales son activo, 10% y «con transferencia». El cálculo y el formato monetario se resuelven en Liquid. La presentación se actualiza con los refrescos de Pitch.
- Validación: Shopify Theme Check finalizó sin errores y con las mismas 74 advertencias de `main` en CLI 5.2.4. El validador de Shopify aprobó 59 archivos. Chromium aprobó 23 comprobaciones del flujo y 70 de regresión del carrito. La vista previa de desarrollo confirmó los importes en ARS en ficha con dos variantes, colección, ambas búsquedas y carrito con y sin productos. Se usó una copia temporal para sortear un error previo de carga del snippet SEO. Queda pendiente verificar el guardado en el Theme Editor.
- Reversión: apagar **Mostrar precio con transferencia** en Configuración del tema. La función es visual y no requiere una migración.

### Añadido

- Objetivo (2026-12-11): preparar Preguntas frecuentes y consolidar los datos estructurados de la tienda para buscadores y lectores de Schema.org.
- Archivos: `layout/theme.liquid`, `sections/am--faq.liquid`, `templates/page.faq.json`, snippets de marcado y navegación, cinco secciones con emisores anteriores, traducciones y `tests/am-structured-data.test.mjs`.
- Impacto: la plantilla `faq` trae las 15 preguntas del borrador de Shopify con sus respuestas y enlaces. Cada bloque completo genera un acordeón nativo y su entidad `Question`. La página conserva el ancho, la jerarquía tipográfica y el esquema de Pitch. El grafo global centraliza marca, búsqueda, navegación, catálogo y artículos, con ofertas en ARS y políticas compartidas de devolución y envío.
- Validación: Theme Check aprobó con las 31 advertencias preexistentes y el validador Shopify aprobó 67 archivos. Las cinco pruebas LiquidJS cubren el grafo por plantilla, variantes y precios en ARS, fotos, políticas, fechas, bloques completos y navegación. En Chromium, a 390 y 1440 px, las 15 preguntas y respuestas coincidieron con el JSON-LD y Enter abrió el acordeón nativo. La suite de carrito aprobó 70 comprobaciones y corroboró el umbral de ARS 125.000 en la configuración local.
- Reversión: volver a asignar la plantilla predeterminada a la página si se había activado `faq`. El cuerpo original sigue disponible en el recurso de Shopify. Revertir el grafo central junto con el retiro de los cinco emisores originales.
- Integración con Shopify: se conservaron las traducciones y la documentación de Arrepentimiento junto a las de FAQ. Las pruebas de carrito y datos estructurados identifican el hito de Envío Gratis por su etiqueta y verifican el monto con la configuración vigente de ARS 125.000 en el segundo hito.

### Corregido

- Objetivo (2026-12-11): corregir el error Liquid de los datos estructurados en el layout global.
- Archivos: `snippets/am--structured-data.liquid` y este changelog.
- Impacto: el snippet arma la URL del buscador con `capture` y serializa el resultado como JSON. El marcador `{search_term_string}` queda fuera de la expresión Liquid que provocaba el error de sintaxis. Al sincronizar el snippet con Shopify, el layout puede cargar el grafo global.
- Validación: Ruby Liquid analiza el snippet y conserva la URL de búsqueda esperada. Las cinco pruebas de datos estructurados y el validador de Shopify aprobaron. Theme Check reportó cero errores y las mismas 74 advertencias que antes del cambio.

- Objetivo (2026-12-03): dejar un solo enlace de arrepentimiento, el que está junto a «Términos y políticas».
- Archivos: `sections/footer-utilities.liquid`, `docs/theme-architecture.md`, `tests/am-withdrawal.test.mjs` y este changelog.
- Impacto: `footer-utilities` ya no imprime el snippet después de los bloques. El enlace queda solo dentro de `footer-policy-list`, con la misma tipografía y alineación. Desaparece la segunda línea debajo de la barra, en escritorio a la izquierda y en móvil centrada. El checkbox del grupo Arrepentimiento sigue apagándolo. No se editó `settings_data.json` ni `footer-group.json`.
- Validación: `node tests/am-withdrawal.test.mjs` aprobó 12 comprobaciones. La barra con el bloque de políticas contiene un solo `data-am-withdrawal-link`. `footer-utilities` y `footer` no renderizan el snippet. Con el checkbox apagado, el enlace no aparece. No se publicó el theme.
- Reversión: volver a renderizar el snippet al final de `footer-utilities` duplica el enlace. No hay migración de datos.

### Modificado

- Objetivo (2026-12-03): mover el enlace de arrepentimiento a la barra inferior del footer y quitar la pastilla de arriba.
- Archivos: `sections/footer.liquid`, `sections/footer-utilities.liquid`, `blocks/footer-policy-list.liquid`, `snippets/am--withdrawal-link.liquid`, `config/settings_schema.json`, `locales/*.schema.json`, `docs/boton-arrepentimiento.md`, `docs/theme-architecture.md`, `tests/am-withdrawal.test.mjs` y este changelog.
- Impacto: el enlace `BOTÓN DE ARREPENTIMIENTO` queda en `.utilities`, al lado de «Términos y políticas», con la tipografía de 0.75rem de esa barra y sin fondo ni borde. El checkbox «Mostrar botón de arrepentimiento en la barra inferior del footer» nace activo en el grupo Arrepentimiento. Apagado, el enlace no se imprime. La grilla de tres columnas no suma un ítem suelto mientras el bloque de políticas siga en la barra. No se editó `settings_data.json` ni `footer-group.json`.
- Validación: `node tests/am-withdrawal.test.mjs` aprobó 12 comprobaciones. El enlace queda en la barra, a 12 px, en el color atenuado, sin fondo, y en la misma fila que «Términos y políticas». Con el bloque de políticas, la clase sigue en `utilities--blocks-3` y el enlace no se duplica. Sin ese bloque, la barra igual lo imprime. El checkbox apagado lo oculta. No se publicó el theme.
- Reversión: volver a renderizar el snippet al inicio de `footer` restaura la pastilla. No hay migración de datos.

### Añadido

- Objetivo (2026-11-30): ofrecer el botón de arrepentimiento en la home y en el resto del sitio, con un formulario de contacto que no pide cuenta y un código de solicitud.
- Archivos: `sections/am--withdrawal-form.liquid`, `sections/footer.liquid`, `snippets/am--withdrawal-link.liquid`, `snippets/scripts.liquid`, `assets/am--withdrawal.js`, `templates/page.arrepentimiento.json`, `config/settings_schema.json`, `locales/*.json`, `locales/*.schema.json`, `docs/boton-arrepentimiento.md`, `docs/theme-architecture.md`, `tests/am-withdrawal.test.mjs` y este changelog.
- Impacto: el footer muestra el enlace `BOTÓN DE ARREPENTIMIENTO` hacia `/pages/arrepentimiento` sin depender de un menú. El texto y la URL se editan en el grupo Arrepentimiento; vacíos o inseguros, vuelven a esos defaults. La plantilla `page.arrepentimiento` explica el plazo de 10 días corridos y envía el formulario de contacto de Shopify. Al enviar, el navegador genera `ARR-AAAAMMDD-XXXX`, lo manda en el mail y lo muestra después de la confirmación, junto con el aviso de respuesta por mail dentro de las 24 horas. No se editó `settings_data.json` ni `footer-group.json`. La página del admin hay que crearla a mano: [Botón de arrepentimiento](docs/boton-arrepentimiento.md).
- Validación: `node tests/am-withdrawal.test.mjs` aprobó 11 comprobaciones con Liquid real y Chromium: código `ARR-AAAAMMDD-XXXX` con fecha de Argentina, campos del contacto, envío, error del formulario vacío, confirmación con el código guardado y enlace del footer en 18 px blanco sobre fondo oscuro. El validador Liquid de Shopify aprobó los 62 archivos del cambio. Hay capturas locales del formulario, la confirmación y el footer en 1440 px y 390 px. No se publicó el theme.
- Reversión: quitar la sección, la plantilla, el snippet, el módulo, el render del footer y los settings oculta el enlace y el formulario. Las páginas que usen la plantilla deben volver a la plantilla por defecto. No hay migración de datos.

### Modificado

- Objetivo (2026-11-29): alinear el hito de envío gratis con los $125.000 reales y actualizar el texto del aviso de sucursales.
- Archivos: `config/settings_data.json`, `config/settings_schema.json`, `tests/am-commerce.test.mjs`, `docs/theme-architecture.md` y este changelog.
- Impacto: la barra exige umbrales estrictamente ascendentes, así que Envío Gratis no puede quedar en el nivel 1 por encima de los regalos. Los hitos guardados pasan a nivel 1, 1er Regalo (`regalo-1`) en 80000; nivel 2, 2do Regalo (`regalo-2`) en 100000; nivel 3, Envío Gratis sin producto en 125000. Los regalos siguen al producto de cada slot. Etiquetas de línea, mensajes pendientes y alcanzados no estaban guardados y no se movieron. Un carrito que ya tenga un regalo con el número de nivel anterior lo suelta y lo vuelve a agregar con el nivel nuevo en la próxima reconciliación. El aviso de sucursales cambia solo el texto por defecto del schema. `settings_data.json` no guardaba ese texto, así que el default es el que se muestra. El enlace «Buscar sucursales» y la aclaración «Escribí la localidad sin tildes.» siguen igual. Los locales del schema solo nombran los campos del editor y no contienen el texto del aviso.
- Validación: `AM_QA_CORREO_ONLY=1 node tests/am-commerce.test.mjs` aprobó el aviso con el texto nuevo, el enlace «Buscar sucursales», la aclaración de tildes y el buscador oficial antes de pagar. `node tests/am-tier-gifts.test.mjs` aprobó 17 comprobaciones. `AM_QA_TIERS_ONLY=1 node tests/am-commerce.test.mjs` aprobó 70 comprobaciones y 24 escrituras locales en Chromium, incluidos drawer y página a 390 y 1440 px. Esa suite también comprueba que `settings_data.json` guarda 80000 / 100000 / 125000 con `regalo-1`, `regalo-2` y Envío Gratis sin producto. `AM_QA_DENSITY_ONLY=1` completó las comprobaciones de la barra, el footer y el checkout de 320 a 1837 px. No se publicó el theme.
- Reversión: devolver los tres niveles a Envío Gratis 65000, 1er Regalo 80000 con `regalo-1` y 2do Regalo 100000 con `regalo-2`, y restaurar el default anterior del aviso. No hay migración de productos.

### Añadido

- Objetivo (2026-11-28): mostrar, antes de pagar, un enlace al buscador oficial de sucursales de Correo Argentino para quien vaya a elegir envío a sucursal.
- Archivos: `snippets/am--correo-branch-notice.liquid`, `snippets/cart-summary.liquid`, `config/settings_schema.json`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: el aviso sale en la página de carrito y en el drawer, dentro del resumen y antes del botón de pagar, solo si hay productos y el checkbox «Mostrar aviso de buscador de sucursales Correo» está activo. Viene encendido. El texto, el enlace, la URL y la aclaración de tildes se editan en Carrito. El enlace abre el buscador en una pestaña nueva. El carrito vacío, el botón de pagar y las actualizaciones AJAX no cambian. No se editó `settings_data.json`.
- Validación: `AM_QA_CORREO_ONLY=1 node tests/am-commerce.test.mjs` renderizó el resumen con Liquid real. Con productos, el aviso queda antes de pagar, con el texto, el enlace oficial, `target="_blank"` y `rel="noopener noreferrer"`. Una URL que no es http(s) vuelve al buscador oficial. Sin texto ni etiqueta, con el checkbox apagado o con el carrito vacío, el aviso no se imprime y el botón de pagar sigue. Una vista local con los colores del esquema 1 muestra el aviso en 390 px y en 480 px, encima de Pagar. `shopify theme check` revisó el theme sin errores y con las 31 advertencias ya existentes.
- Reversión: apagar el checkbox oculta el aviso. Quitar el snippet y los settings restaura el resumen anterior. No hay migración de datos.

### Añadido

- Objetivo (2026-11-20): mostrar una colección como tienda virtual, con una pared por colección del listado y un carrusel en perspectiva.
- Archivos: `sections/am-virtual-store.liquid`, `templates/collection.tienda-virtual.json`, `locales/*.json`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: la plantilla alternativa `tienda-virtual` no modifica la grilla ni `collection.json`. El merchant la asigna a las colecciones que tengan el metafield `custom.listado_de_colecciones` con acceso a la tienda online. Cada colección con productos es una pared, hasta 12 por defecto y 24 como máximo, en el orden de esa colección. El arrastre y la rueda mueven el riel; las pestañas cambian de pared con una transición de 550 ms. El click abre la ficha. Sin el listado, la tienda muestra un texto y el editor una ayuda. Header, footer y carrito no cambian. Con movimiento reducido no hay giro, inercia ni transición.

### Validación

- El validador Liquid de Shopify aprobó `sections/am-virtual-store.liquid` y `templates/collection.tienda-virtual.json`.
- `shopify theme check --path .` inspeccionó 346 archivos sin errores y con las 31 advertencias ya existentes.
- En Velas, `collection.metafields.custom` solo expone `foto_coleccion_mobile` y `segunda_imagen_featured`. `listado_de_colecciones` no llega al theme, así que `/collections/velas?view=tienda-virtual` muestra el texto de tienda vacía hasta que la definición tenga acceso a la tienda.
- Con tres colecciones publicadas conectadas de forma temporal al setting, el preview local mostró la pared de Velas sin JavaScript y, con JavaScript, en escritorio y en 390 px: arrastre con inercia que se detiene en un producto, rueda, pestaña con transición y hash, recarga con `#rituales-del-alma`, flecha derecha, click a la ficha y movimiento reducido sin giro ni transición. Las pestañas miden 44 px. `/collections/velas` y `/collections/cremas` siguen en la grilla. Después de esa prueba la plantilla volvió a la fuente dinámica.

### Reversión

- Quitar la sección y la plantilla `collection.tienda-virtual` vuelve a dejar solo la grilla. No hay migración de datos. Las colecciones que usen esa plantilla deben volver a la plantilla por defecto.

### Modificado

- Objetivo (2026-11-20): hacer que el carrusel de la tienda virtual ocupe el ancho, con separación configurable, Quick Buy, darken de tarjetas y pestañas fijas.
- Archivos: `sections/am-virtual-store.liquid`, `templates/collection.tienda-virtual.json`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: el paso llega a los bordes. Separación ajusta la distancia y, con Separación completa, las fotos no se solapan. El darken de las tarjetas se aplica a estas fotos cuando ese ajuste está activo. Quick Buy queda encendido: el click abre el modal y, si falla, la ficha. El hover agranda la foto. Las pestañas centran el texto, las no elegidas llevan outline y la píldora sigue el borde inferior hasta el final de la sección. La tipografía de las pestañas usa los preajustes del theme.

### Validación

- El validador Liquid aprobó la sección y la plantilla. `shopify theme check --path .` inspeccionó 346 archivos sin errores y con las 31 advertencias ya existentes.
- En el preview local, con tres colecciones conectadas de forma temporal, el carrusel llega a los bordes en escritorio y en 390 px. Las fotos usan darken, el hover las agranda y el click abre Quick Buy. Las pestañas centran el texto, las no elegidas tienen outline y, al scrollear hasta el final, dejan de estar fijas para que se vea el footer. Después de la prueba la plantilla volvió a la fuente dinámica.

### Reversión

- Volver el paso a `ancho × 0.76`, quitar Quick Buy y dejar las pestañas en el flujo restaura la tienda anterior. No hay migración de datos.

### Modificado

- Objetivo (2026-11-20): distinguir el producto central de la tienda virtual, acercar la fila y fijar la barra de pestañas completa.
- Archivos: `sections/am-virtual-store.liquid`, `templates/collection.tienda-virtual.json`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: el centro queda en escala 1.42, con título y precio, y el encaje al soltar dura 450 ms. Espacio vertical, 24 px por defecto, achica el aire arriba y abajo de la fila. La barra fija ocupa todo el ancho, con el fondo del esquema y 20 px de aire sobre y bajo los botones. Con movimiento reducido el centro sigue más grande y el cambio de posición es instantáneo. El paso usa el ancho de layout de la foto, así la escala no altera la separación.

### Validación

- El validador Liquid aprobó la sección y la plantilla. `shopify theme check --path .` inspeccionó 346 archivos sin errores y con las 31 advertencias ya existentes.
- En el preview local de Rituales del Alma, en escritorio y en 390 px, el centro mide 1.42, el vecino cerca de 1.1 y el siguiente cerca de 0.78. El título y el precio crecen con la foto y no se cortan. Al arrastrar y soltar, escala y posición llegan juntas en 450 ms. Espacio vertical queda en 24 px y la sala mide la fila. La barra tiene fondo y 20 px de aire. En una ventana más baja queda fija al borde y, al scrollear hasta el footer, vuelve al flujo. Con movimiento reducido no hay giro ni transición y el centro sigue más grande. Velas sigue vacía porque ese metafield no llega al theme.

### Reversión

- Volver la escala a un 7% y la sala a `100svh` restaura el vacío y el producto central poco distinguible. No hay migración de datos.

### Modificado

- Objetivo (2026-11-20): alinear el carrusel de la tienda virtual, agregar flechas laterales y hacer opcional la navegación con scroll.
- Archivos: `sections/am-virtual-store.liquid`, `templates/collection.tienda-virtual.json`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: los productos quedan en la misma línea horizontal y el centro sigue en escala 1.42. Las flechas usan el botón principal del esquema y cada paso, incluido el arrastre al soltar, dura 450 ms. Navegar con el scroll viene encendido; apagado, la rueda no mueve el carrusel. Con movimiento reducido el cambio es instantáneo.

### Validación

- El validador Liquid aprobó la sección y la plantilla. `shopify theme check --path .` inspeccionó 346 archivos sin errores y con las 31 advertencias ya existentes.
- En el preview local de Rituales del Alma, en escritorio y en 390 px, los centros de las fotos quedan en la misma línea. La flecha avanza con una transición de 450 ms y la rueda mueve un solo producto. Con el setting apagado, la rueda no mueve el carrusel ni bloquea el scroll. El precio no se corta y las flechas usan el botón principal del esquema.

### Reversión

- Volver el giro y la profundidad, y quitar las flechas, restaura la fila en V. No hay migración de datos.

### Modificado

- Objetivo (2026-11-20): mostrar el botón de Quick Buy en la tienda virtual, ubicar las flechas y corregir el color de las pestañas en móvil.
- Archivos: `sections/am-virtual-store.liquid`, `templates/collection.tienda-virtual.json`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: solo el botón de elegir abre el modal; el resto del producto se arrastra y un click corto abre la ficha. Posición de las flechas ofrece arriba, centro y abajo. En táctil la pestaña no conserva el color de hover.

### Validación

- El validador Liquid aprobó la sección y la plantilla. `shopify theme check --path .` inspeccionó 346 archivos sin errores y con las 31 advertencias ya existentes.
- En el preview local de Rituales del Alma, en escritorio y en 390 px, el botón de elegir queda abajo a la derecha de la foto central. Arrastrar la foto mueve el carrusel y arrastrar el botón no. Las flechas quedan al centro, arriba alineadas con las fotos y abajo antes de las pestañas. En táctil, la pestaña elegida usa su color normal y no conserva el foco.

### Reversión

- Quitar el botón y volver el click del producto al modal restaura el Quick Buy anterior. No hay migración de datos.

### Modificado

- Objetivo (2026-11-20): dejar las flechas y las pestañas de la tienda virtual debajo del menú, arrastrar la foto y separar la tipografía del título y del precio.
- Archivos: `sections/am-virtual-store.liquid`, `templates/collection.tienda-virtual.json`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: la sección aísla sus capas y la barra de pestañas queda por debajo del header, fija o no. La foto, el título y el precio arrastran el carrusel; el botón de Quick Buy no, y conserva el tamaño de las tarjetas aunque el centro esté agrandado. Posición de las pestañas queda abajo por defecto y, arriba, deja de fijarse al borde inferior. El título y el precio tienen preajuste propio. El centro sigue agrandando ese texto junto con la foto.

### Validación

- El validador Liquid aprobó la sección y la plantilla. `shopify theme check --path .` inspeccionó 346 archivos sin errores y con las 31 advertencias ya existentes.
- En el preview local de Rituales del Alma, en escritorio y en 390 px, la foto arrastra el carrusel y el botón de Quick Buy no. El botón del centro y el de un vecino miden 36 px, el tamaño de las tarjetas. El título queda en 14 px, mayúsculas y acento; el precio en 16 px y el cuerpo; las pestañas siguen en su preajuste. Con las pestañas arriba, la barra queda antes de la fila y no se fija. En 390 px, con la barra fija, el menú hamburguesa cubre las flechas y las pestañas.

### Reversión

- Quitar el aislamiento, la posición de las pestañas y los preajustes del título y del precio restaura el menú tapado y la tipografía fija. No hay migración de datos.

### Modificado

- Objetivo (2026-11-20): mostrar el botón de Quick Buy solo en el producto centrado y usar el aspecto de la pestaña elegida al pasar el mouse sobre una no elegida.
- Archivos: `sections/am-virtual-store.liquid`, `docs/theme-architecture.md` y este changelog.
- Impacto: el anterior y el siguiente ocultan el botón, también con hover o foco. El del centro sigue abajo a la derecha y en 36 px. En escritorio, la pestaña no elegida toma el color y el fondo de la seleccionada y pierde el outline. La elegida conserva su hover. En táctil ese color no queda fijo.

### Validación

- El validador Liquid aprobó `sections/am-virtual-store.liquid`. `shopify theme check --path .` inspeccionó 346 archivos sin errores y con las 31 advertencias ya existentes.
- En el preview local de Rituales del Alma, en escritorio y en 390 px, la pared activa muestra un solo botón de Quick Buy, el del producto centrado. Arrastrar la foto mueve el carrusel. La pestaña no elegida, al pasar el mouse, toma el color y el fondo de la elegida y pierde el outline.

### Reversión

- Volver a mostrar el botón con hover y el hover anterior de las pestañas restaura los botones de los vecinos. No hay migración de datos.

### Añadido

- Objetivo (2026-11-20): mostrar primero la segunda foto en la grilla de colección cuando el checkbox de la colección está activo y el producto tiene el tag «segunda imagen featured».
- Archivos: `blocks/_product-card.liquid`, `snippets/am--card-second-image.liquid`, `snippets/card-gallery.liquid`, `snippets/product-card.liquid`, `docs/theme-architecture.md` y este changelog.
- Impacto: solo la grilla de la página de colección. El metafield `custom.segunda_imagen_featured` tiene que existir en el admin como booleano de colección con acceso a la tienda. Apagado, ausente o sin el tag, la card conserva la foto destacada. Encendido, la segunda foto ocupa el primer slide y la destacada queda en el siguiente, incluso si es imagen de variante. Videos y modelos no cuentan como esa foto. El hover, el carrusel y la transición a la ficha usan ese orden. Búsqueda, home, recomendaciones y quick buy no cambian. No se editaron templates ni `settings_data.json`.

### Validación

- El validador Liquid de Shopify aprobó el bloque, la galería, la card y el snippet nuevo.
- `shopify theme check --path .` inspeccionó 344 archivos sin errores y con las 31 advertencias ya existentes.
- Un render local del snippet devolvió la segunda foto solo con página de colección, ancho de grilla, checkbox activo, tag exacto y al menos dos fotos. Sin el tag, con el checkbox apagado, fuera de la colección, sin el ajuste de grilla, con una sola foto o con otra capitalización, no devolvió id. Un video entre las dos fotos no se eligió.
- En el preview local `http://127.0.0.1:9292`, Velas ya tiene el checkbox activo. Vela Celta y Vela Oriente, con el tag, abren con su segunda foto y dejan la destacada en el slide siguiente. Vela Candelabro, sin el tag, sigue con su primera foto. En Experiencia Milenaria y Todos, Vela Celta vuelve a la foto destacada.

### Reversión

- Quitar la lectura del metafield y el snippet restaura el orden de la foto destacada. No hay migración de datos.

### Modificado

- Objetivo (2026-11-15): achicar el confeti y anclarlo al hito que se acaba de completar.
- Archivos: `assets/am--cart-progress.js`, `assets/am--cart.css`, `docs/theme-architecture.md` y este changelog.
- Impacto: cada nivel nuevo suelta unas 8 piezas de 4–6 px por 6–8 px desde su propio círculo, con deriva de 4 a 14 px y caída de 28 a 46 px, durante cerca de 1,1 s. Si una actualización completa dos o tres niveles, cada uno muestra su estallido. No aparece al cargar ni al perder un nivel, y se omite con movimiento reducido.
- Validación: pendiente de `node --check` y del preview.

### Modificado

- Objetivo (2026-11-15): achicar el confeti del hito para que no tape el drawer.
- Archivos: `assets/am--cart-progress.js`, `assets/am--cart.css`, `docs/theme-architecture.md` y este changelog.
- Impacto: al completar un nivel caen unas 20 piezas de 8–12 px por 14–20 px desde arriba de la barra, entre 120 y 200 px, durante cerca de 1,4 s. No aparece al cargar ni al perder un nivel, y se omite con movimiento reducido.
- Validación: `node --check assets/am--cart-progress.js`. En el preview, el drawer mostró 20 piezas de 8–12 px por 14–20 px, con caída de 120–200 px. A 1,1 s iban entre 38 y 115 px; la barra mide 92 px, así que las más largas apenas cruzan el inicio del listado.

### Modificado

- Objetivo (2026-11-14): hacer visible el confeti del hito, más grande y repartido en toda la barra.
- Archivos: `assets/am--cart-progress.js`, `assets/am--cart.css`, `docs/theme-architecture.md` y este changelog.
- Impacto: al completar un nivel caen unas 28 piezas de 14–22 px por 22–36 px desde arriba de la barra, entre 220 y 380 px, durante cerca de 1,8 s. No aparece al cargar ni al perder un nivel, y se omite con movimiento reducido.
- Validación: `node --check assets/am--cart-progress.js`. En el preview, con la contraseña de la tienda, el drawer mostró 28 piezas montadas en `.am-cart-progress--drawer`, de 14×22 a 20×31 px, repartidas en el ancho y a 156–184 px de caída a los 1,6 s.

### Modificado

- Objetivo (2026-11-14): hacer que el confeti del hito sea más grande y caiga de arriba hacia abajo.
- Archivos: `assets/am--cart-progress.js`, `assets/am--cart.css`, `docs/theme-architecture.md` y este changelog.
- Impacto: al completar un nivel caen unas 24 piezas de 8 por 14 px, en varios colores, desde arriba del check durante cerca de 1,2 s. No aparece al cargar ni al perder un nivel, y se omite con movimiento reducido.

### Validación

- `node --check` aprobó `assets/am--cart-progress.js`. El CSS servido por el preview usa piezas de 8 por 14 px y la animación termina más abajo, con deriva horizontal.

### Reversión

- Volver a los círculos de 4 px y al estallido hacia arriba restaura el confeti anterior. No hay migración de datos.

### Modificado

- Objetivo (2026-11-14): limitar el ancho en porcentaje de Product Hotspots al escritorio y separar el fondo de la marca en los hitos del carrito.
- Archivos: `sections/product-hotspots.liquid`, `config/settings_schema.json`, `snippets/am--cart-progress.liquid`, `assets/am--cart.css`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: el porcentaje de Product Hotspots solo achica el contenido desde 1024 px. El checkbox lo aclara en el editor. Cada hito tiene fondo y color de borde y marca. Vacíos, el pendiente sigue sin relleno y el alcanzado conserva el botón principal, con el tilde en blanco o negro si no hay color de marca. No se editó `settings_data.json`.

### Validación

- El schema de settings y el de Product Hotspots parsean como JSON. El validador Liquid aprobó la sección, el snippet del carrito, el CSS y el schema.
- En el preview local, a 1440 px el contenido pasa de 1080 px a 810 px con el porcentaje al 60 %. A 390 px se queda en 358 px. El fondo, el borde y la marca del hito pendiente toman los colores indicados.

### Reversión

- Quitar el media query vuelve a aplicar el porcentaje en todos los anchos. Quitar el fondo pendiente y la marca alcanzada deja un color por estado. No hay migración de datos.

### Añadido

- Objetivo (2026-11-14): elegir el ancho de Product Hotspots en porcentaje y agregar su subtítulo, con la alineación del subtítulo del video aplicada al texto interno.
- Archivos: `sections/product-hotspots.liquid`, `assets/am--video-with-carousel.css`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: Ancho queda en Página y Completo. El checkbox Ancho en porcentaje nace apagado y, al activarlo, muestra el rango de 50 % a 100 %. El contenido se centra sobre la columna de página o sobre el ancho total, según Ancho; el fondo sigue a sangre. El subtítulo nace vacío debajo del título, con tipografía, tamaño, alineación y color. En el video, la alineación del subtítulo también alinea párrafos y encabezados. No se editaron templates.

### Validación

- El schema de `sections/product-hotspots.liquid` parsea como JSON. El validador Liquid de Shopify aprobó esa sección y `assets/am--video-with-carousel.css`.
- `shopify theme check --path .` inspeccionó 343 archivos sin errores y con las 31 advertencias ya existentes. Product Hotspots no suma una advertencia de settings.
- En el preview local, el subtítulo de Product Hotspots no se imprime vacío y la sección no trae el ancho personalizado. Con el checkbox simulado al 60 %, el contenido mide 810 px sobre 1350 px y queda centrado. El párrafo interno del subtítulo del video hereda la alineación derecha. El editor de tema hay que recargarlo para ver el checkbox.

### Reversión

- Quitar el checkbox, el rango y el subtítulo de Product Hotspots restaura el ancho anterior. Quitar `text-align: inherit` deja la alineación del video solo en el contenedor. No hay migración de datos.

### Añadido

- Objetivo (2026-11-14): personalizar los hitos del carrito, la presentación numerada, el video con carrusel y el ancho de página en escritorio.
- Archivos: `config/settings_schema.json`, `snippets/am--cart-progress.liquid`, `snippets/am--cart-features.liquid`, `snippets/scripts.liquid`, `snippets/theme-styles-variables.liquid`, `assets/am--cart.css`, `assets/am--cart-progress.js`, `assets/am--numbered-slideshow.js`, `assets/am--numbered-slideshow.css`, `assets/am--video-with-carousel.css`, `assets/base.css`, `sections/am--video-with-carousel.liquid`, `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: los colores de check pendiente y alcanzado nacen vacíos y conservan el aspecto actual. El confeti nace apagado y solo aparece en el hito que acaba de completarse. El autoplay de la presentación numerada se pausa al posar el puntero sobre un hotspot y el botón de pausa sigue siendo manual. La barra de autoplay se ve también en mobile. En mobile, el toque de un hotspot abre Quick Buy y, si el modal falla, muestra la card. El contenido del video acepta ancho, separación y padding por dispositivo, con los valores actuales como default, y un subtítulo richtext opcional. El ancho de página en escritorio nace en 100 % y puede bajar hasta 50 % desde 1024 px. No se editaron `settings_data.json` ni templates.

### Validación

- `node --check` aprobó `assets/am--cart-progress.js` y `assets/am--numbered-slideshow.js`. El schema de la sección y `config/settings_schema.json` parsean como JSON.
- El validador Liquid de Shopify revisó 12 archivos y quedó válido. La única advertencia es `AssetPreload` ya existente en el video.
- `shopify theme check --path .` inspeccionó 343 archivos sin errores y con 31 advertencias. `ExcessiveSettingsCount` de AM Video + Carrusel pasa a 63 settings; el resto ya existía.
- En el preview local `http://127.0.0.1:9292`, con colores y confeti vacíos, el check conserva el borde y el texto del tema y no carga el módulo. Al simular un nivel recién completado aparecen 12 partículas y ninguna al recordar el estado inicial. El autoplay no se pausa sobre la imagen, sí sobre el hotspot, y el botón de pausa sigue manual. La barra ocupa su fila en 390 px y permanece en la línea de escritorio. El punto móvil mide 44 px con círculo de 36 px. Los hotspots de la home están agotados, así que no hay Quick Buy y la card queda visible. El contenido al 60 % queda centrado y el ancho de página al 50 % mide la mitad de la base angosta. No se editaron `settings_data.json` ni templates.

### Reversión

- Quitar los settings, el módulo de confeti, los listeners de hotspot y el factor `--am-page-width-desktop` restaura el comportamiento anterior. No hay migración de datos.

### Modificado

- Objetivo (2026-11-12): la foto y el título de la nota y el envoltorio dejan de abrir su ficha desde el carrito.
- Archivos: `snippets/cart-products.liquid`, `tests/am-gift-limits.test.mjs`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: la línea queda sin enlace cuando es el producto elegido de nota o envoltorio, o cuando trae `_am_gift_service` en `note` o `wrapping`. La foto usa el contenedor sin enlace y el título queda en texto. La papelera, el mensaje y el resto de la línea no cambian. Drawer y página comparten este listado.

### Añadido

- Objetivo (2026-11-12): AM Video + Carrusel puede empezar a descargar el MP4 principal al leer la página.
- Archivos: `sections/am--video-with-carousel.liquid`, `tests/am-gift-limits.test.mjs` y `CHANGELOG.md`.
- Impacto: el checkbox «Cargar el video al entrar a la página» nace apagado y conserva `preload="metadata"`. Encendido, el video usa `preload="auto"` y `fetchpriority="high"`, y la sección incluye un preload del mismo MP4. Los videos de las diapositivas y la imagen de reemplazo no cambian. El schema ya superaba el máximo recomendado de settings; este control suma una advertencia más de Theme Check.

### Validación

- `node tests/am-gift-limits.test.mjs` aprobó 21 comprobaciones. La línea de nota no tiene enlace de foto ni de título; una línea normal sí. El preload del MP4 aparece solo con el checkbox activo.
- `shopify theme check --path .` inspeccionó 343 archivos sin errores y con 31 advertencias. La nueva es `AssetPreload` en el enlace de precarga del video, pedido por el comportamiento de descarga al leer el HTML. `ExcessiveSettingsCount` de la sección pasa a 51 settings.

### Reversión

- Devolver el enlace de foto y título en `cart-products` restaura la navegación a la ficha. Quitar `eager_video` y el preload deja el MP4 en `preload="metadata"`. No hay migración de datos.

### Añadido

- Objetivo (2026-11-12): la nota personalizada y el envoltorio de regalo pueden dejar de comprarse desde la tienda, y cada uno tiene un tope de cantidad en el carrito.
- Archivos: `config/settings_schema.json`, `snippets/am--is-gift-service-product.liquid`, `snippets/am--gift-service-config.liquid`, `assets/am--gift-limits.js`, los formularios de compra, el listado del carrito, `assets/am--cart-gifts.js`, `assets/product-form.js`, `assets/quick-order-list.js`, `locales/*.json`, `locales/*.schema.json`, `tests/am-gift-limits.test.mjs`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: en Servicios de regalo, el bloqueo nace desactivado y el tope nace en 1, hasta 20. Cada producto usa ese tope por separado. Con el bloqueo activo, la ficha muestra un texto y desaparecen el alta de la tarjeta, Quick Buy, la barra fija, hotspots, el upsell y el pedido rápido. El checkbox del carrito sigue agregando una unidad. Las líneas de esos productos no tienen selector. Si hay más unidades, el carrito baja primero las compras sueltas y después la del servicio. No se editó `config/settings_data.json`. El checkout que evita el theme no impone el tope.

### Validación

- `node tests/am-gift-limits.test.mjs` aprobó 17 comprobaciones: el tope por producto, la prioridad de las compras sueltas, el mensaje de la ficha y la ausencia de Quick Add.
- `node tests/am-tier-gifts.test.mjs` aprobó 17 comprobaciones. El render Liquid de desbloqueo de nivel también pasó.
- `shopify theme check --path .` inspeccionó 343 archivos sin errores y con 30 advertencias preexistentes en 11 archivos. La CLI volvió a cerrarse por su aserción interna de Node después del resumen.

### Reversión

- Quitar los settings, el snippet, el módulo y las exclusiones de compra restaura el alta directa. El tope vuelve a forzar una unidad solo en la línea marcada como servicio. No hay migración de datos.

### Modificado

- Objetivo (2026-11-11): el mensaje de desbloqueo de nivel queda debajo del botón Agregar al carrito y centrado respecto a ese botón.
- Archivos: `blocks/add-to-cart.liquid`, `blocks/am--product-tier-unlock.liquid`, `templates/product.json`, `templates/product.velas.json`, `templates/product.splash.json`, `tests/am-tier-unlock.test.mjs`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el bloque se anida en Agregar al carrito. Las tres fichas conservan el id, el texto vacío y el color `#FFC300`. El mensaje usa el ancho del botón, queda debajo y el texto está centrado. La cantidad sigue a la izquierda. Oculto, no suma alto. La barra fija y el resto de la ficha no cambian. Fuera de la PDP principal el host sigue oculto.

### Validación

- `node tests/am-tier-unlock.test.mjs` aprobó el cálculo, el render Liquid y el anidado de las tres plantillas. En Chrome, a 1280 px y 390 px, el centro del texto coincidió con el del botón (`centerDelta` 0), quedó debajo, dentro de su ancho, y la cantidad permaneció a la izquierda y alineada. Con el mensaje oculto, la fila midió la misma altura que sin el bloque.
- `shopify theme check --path .` inspeccionó 341 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio.
- El validador Liquid aprobó los dos bloques y las tres plantillas.

### Reversión

- Devolver el bloque al grupo Product form y quitar el anidado de Agregar al carrito restaura el texto alineado a la izquierda bajo toda la fila. No hay migración de datos ni cambios de settings.

### Modificado

- Objetivo (2026-11-11): los subítems que apuntan a productos se despliegan como las demás tarjetas del menú, en escritorio y en el drawer, con una sola foto por ítem.
- Archivos: `snippets/am--menu-renders-link-image.liquid`, `snippets/link-featured-image.liquid`, `snippets/mega-menu-list.liquid`, `snippets/header-drawer.liquid`, `blocks/_header-menu.liquid`, `assets/am--header-menu-images.js`, `tests/am-header-menu-images.test.mjs`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: en `collection_images`, un hijo `product_link` abre la misma grilla que una colección y muestra su foto destacada en el recorte 16/9. Con cuatro o menos, cada uno ocupa dos columnas de la grilla ancha. El drawer usa dos columnas. Si hay una foto de subítem, reemplaza esa imagen y no queda como icono en el texto. La foto reemplazada sale del layout con `display: none !important`, porque `img { display: block }` de `base.css` la dejaba visible junto a la foto del bloque. Un listado que no es de productos ni de colecciones sigue en una sola columna, salvo que un hijo coincida con una foto de subítem. Los ítems principales, Volver y Más no cambian. No se editó `sections/header-group.json`.

### Validación

- `node tests/am-header-menu-images.test.mjs` aprobó 145 comprobaciones en Chromium. Cubre cuatro productos de Experiencias en una fila a 1440 px, su foto destacada, la grilla de dos columnas del drawer a 390 px, el reemplazo por la foto de subítem con `display: none` y una sola imagen visible por tarjeta, la restauración a `display: block`, Antique en el recuadro 16/9 y un listado de páginas que sigue en una columna.
- `shopify theme check --path .` inspeccionó 341 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La CLI volvió a cerrarse por su aserción interna de Node después del resumen.
- El validador Liquid aprobó el snippet nuevo, `link-featured-image`, `mega-menu-list` y `header-drawer`.

### Reversión

- Quitar el snippet y volver a agrupar los enlaces sin colección en una columna restaura el listado vertical. La foto del drawer vuelve al icono junto al nombre. No hay migración ni datos administrados.

### Añadido

- Objetivo (2026-11-11): al agregar un producto desde la PDP o una tarjeta, se puede abrir un Quick Buy del producto sugerido por sus metafields.
- Archivos: `snippets/am--product-upsell-attributes.liquid`, `blocks/buy-buttons.liquid`, `snippets/quick-add.liquid`, `snippets/quick-add-modal.liquid`, `snippets/quick-add-modal-styles.liquid`, `assets/product-form.js`, `assets/quick-add.js`, `assets/events.js`, `tests/am-commerce.test.mjs`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el theme lee `custom.upsell_enabled`, `custom.upsell_product` y `custom.upsell_heading`. No crea esas definiciones. El modal se abre solo si el booleano es `true`, la referencia está disponible para comprar y no es el mismo producto ni un regalo de nivel. El drawer sigue abriéndose cuando corresponde y el Quick Buy queda encima, con el texto del metafield. Si el texto está vacío, el modal no muestra encabezado. Un alta fallida, un hotspot, el upsell del drawer o el propio producto sugerido no vuelven a abrirlo. Si la ficha sugerida no carga, queda solo el drawer.

### Validación

- `AM_QA_PRODUCT_UPSELL_ONLY=1 node tests/am-commerce.test.mjs` aprobó 13 comprobaciones en Chrome. Cubre el snippet Liquid, la tarjeta a 1280 px y 390 px con el drawer abierto y el Quick Buy encima, el cierre con foco en el título del carrito, el encabezado vacío, el Quick Buy abierto desde la tarjeta, la ausencia de una segunda oferta, el hotspot, el alta fallida, la PDP y el movimiento reducido.
- `AM_QA_GALLERY_ONLY=1 node tests/am-commerce.test.mjs` aprobó 74 comprobaciones del Quick Buy existente.
- `shopify theme check --path .` inspeccionó 340 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La CLI volvió a cerrarse por su aserción interna de Node después del resumen.
- El validador Liquid aprobó el snippet, los formularios, el modal y sus estilos. No había preview de la tienda, así que no se conectó un metafield en el Theme Editor.

### Reversión

- Quitar el snippet, los atributos en los formularios, el encabezado del Quick Buy y la escucha del alta restaura el agregado anterior. No hay migración ni cambios en templates.

### Añadido

- Objetivo (2026-11-11): la info principal de la PDP puede mostrar un texto con brillo cuando agregar el producto desbloquea el próximo nivel de la barra.
- Archivos: `blocks/am--product-tier-unlock.liquid`, `assets/am--tier-unlock.js`, `snippets/scripts.liquid`, `blocks/_product-details.liquid`, `tests/am-tier-unlock.test.mjs`, `locales/*.json`, `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el bloque `AM Desbloqueo de nivel` se agrega desde el editor en los detalles o en Main information. No se modificaron templates. El texto usa `{benefit}` con la etiqueta del próximo nivel; vacío, usa la traducción. Se ve solo en la PDP principal si la barra es válida, la moneda coincide y el total del carrito más el precio de venta de la variante por la cantidad elegida alcanza ese nivel. El umbral se considera alcanzado con `>=`, igual que la barra. Si se cruzan varios niveles, nombra solo el próximo. No aplica descuentos de carrito. Un regalo reservado no lo renderiza. Quick Buy y el producto destacado no lo muestran. Cambiar cantidad, variante o carrito recalcula el mensaje. El texto es negrita y cursiva. El barrido vuelve cada letra del color de brillo, `#D4AF37` por defecto, solo un instante. Con movimiento reducido no hay barrido y el texto queda en el color de primer plano. En el editor, si no corresponde, queda una ayuda seleccionable.

### Validación

- `node tests/am-tier-unlock.test.mjs` cubrió el cálculo y un render Liquid real: umbral exacto, cantidad, nivel siguiente, salto de dos niveles, barra completa, moneda distinta, regalo reservado, agotado, editor y preview.
- En Chrome, a 1280 px y 390 px, una unidad por debajo del próximo umbral no mostró el texto y dos unidades mostraron el mensaje con el barrido. Fuera de la PDP el host quedó oculto. El mensaje visible usa negrita, cursiva y una franja `#D4AF37` en el degradado. Con movimiento reducido el texto quedó fijo en el color de primer plano, también en negrita y cursiva. Una respuesta de `cart.js` actualizó el nivel nombrado.
- `shopify theme check --path .` inspeccionó 339 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La CLI volvió a cerrarse por su aserción interna de Node después del resumen.
- El validador Liquid aprobó el bloque, el permiso en los detalles, el import map y los 51 locales.

### Reversión

- Quitar el bloque, su módulo, el permiso en los detalles y las claves de locale restaura la info principal anterior. No hay migración ni cambios en templates.

### Modificado

- Objetivo (2026-11-11): el modal de las pills queda centrado en la pantalla.
- Archivos: `blocks/am--product-siblings.liquid`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el diálogo de productos vinculados es una tarjeta centrada en horizontal y vertical, también bajo 750 px. Ya no hereda el alto de pantalla completa ni el margen superior en cero del diálogo global. Si el contenido no entra, hace scroll dentro de la tarjeta. Los demás modales del theme no cambian.

### Validación

- En Chrome, con las reglas globales de `.dialog-modal` cargadas después, el diálogo abierto quedó en el centro del viewport a 758 px (`dx` 0, `dy` 0, 158×159 px) y dentro de un marco de 390 px (`dx` 0, `dy` 0, 278×175 px). La animación usada es `modalSlideInTop`. Con el metafield en `false` no se creó el diálogo.
- `shopify theme check --path .` inspeccionó 338 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La CLI volvió a cerrarse por su aserción interna de Node después del resumen. El validador Liquid aprobó el bloque.

### Reversión

- Quitar las reglas de posición de `.am-sibling-pills__dialog.dialog-modal` devuelve el diálogo al comportamiento global. No hay migración ni datos administrados.

### Modificado

- Objetivo (2026-11-11): las pills de productos vinculados pueden abrirse en un modal cuando el producto lo pide.
- Archivos: `blocks/am--product-siblings.liquid`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: si `custom.alt_layout_pseudo_variante` es `true`, la etiqueta subrayada abre el mismo listado en un diálogo. Si la etiqueta está vacía, el botón usa el texto de la pill del producto cargado. Si tampoco hay texto, las pills siguen en la página. Ausente o `false` no cambia el layout. El theme lee esa clave y no crea la definición ni un setting nuevo. El orden, el recorte, la pill seleccionada, el tachado y la precarga siguen igual. Los enlaces no se interceptan. No hay cambios en templates.

### Validación

- Liquid real con el metafield en `true` y en el texto `true` renderizó el botón subrayado, `aria-haspopup="dialog"`, `aria-controls` y un solo `dialog` con `scroll-lock` y «Cerrar diálogo». El listado quedó dentro del diálogo, en orden `10 ml`, `2 ml`, `200 g`, con la pill actual marcada y sin su URL en la precarga.
- Con el metafield en `false` o ausente se conservó la leyenda y no se creó el diálogo. Sin etiqueta, el botón usó el texto de la pill cargada. Sin etiqueta y sin pill del producto cargado, el listado siguió visible.
- `shopify theme check --path .` inspeccionó 338 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. El validador Liquid aprobó `blocks/am--product-siblings.liquid`.

### Reversión

- Quitar la rama del diálogo y la lectura de `custom.alt_layout_pseudo_variante` restaura el listado siempre visible. No hay migración ni datos administrados.

### Modificado

- Objetivo (2026-11-11): las pills de productos vinculados mantienen su posición al cambiar de producto.
- Archivos: `blocks/am--product-siblings.liquid`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el listado se ordena por el texto visible de la pill, sin distinguir mayúsculas. Si dos textos coinciden, queda primero el id menor. El orden guardado en el metafield ya no cambia las posiciones. `10 ml` aparece antes que `2 ml`. La precarga usa ese mismo orden. No hay settings nuevos ni cambios en templates.

### Validación

- Liquid real ordenó el mismo conjunto en dos secuencias distintas y produjo las mismas pills y las mismas URLs de precarga: `10 ml`, `2 ml`, `200 g`, `mini`, `Mini`. `Mini` y `mini` quedan juntas, con el id menor primero. Un producto sin URL no ocupa un lugar.
- `shopify theme check --path .` inspeccionó 338 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La CLI volvió a cerrarse por su aserción interna de Node después del resumen.

### Reversión

- Volver a recorrer `block.settings.products` en su orden original restaura las posiciones del metafield. No hay migración ni datos administrados.

### Añadido

- Objetivo (2026-11-10): la info principal de la PDP puede mostrar productos de un metafield como pills que navegan a cada producto.
- Archivos: `blocks/am--product-siblings.liquid`, `blocks/_product-details.liquid`, `locales/*.schema.json`, `locales/*.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el bloque `AM Productos vinculados` se agrega desde el editor dentro de los detalles o del grupo Main information. Un setting `product_list` de hasta 20 productos se conecta a un metafield `list.product_reference`; el theme no fija la clave ni modifica templates. El texto de recorte se elimina del título y la etiqueta opcional funciona como leyenda. La pill de la URL cargada queda seleccionada. Las demás URLs se precargan y, en Chromium, pueden prerenderizarse al apuntarlas o tocarlas. El click sigue siendo una navegación real. Sin productos, el bloque no se ve en la tienda.

### Validación

- El schema del bloque se parseó: `product_list` con límite 20, dos settings de texto sin default y preset de producto. El recorte usa `remove` y `strip`. La pill actual compara `id` y emite `aria-current="page"`. Las reglas de precarga no incluyen esa URL.
- Los 20 schemas y los 31 locales de storefront que ya tenían `am_pdp` recibieron las claves. Español e inglés tienen texto propio; el resto usa inglés.
- Liquid real recortó `Vela de soja - 200 g` a `200 g`, conservó el título cuando el recorte lo dejaba vacío y no quitó una variante con otras mayúsculas. La URL cargada no entra en prefetch ni en prerender. El agotado conserva el enlace y anuncia «Agotado».
- `shopify theme check --path .` inspeccionó 338 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La CLI volvió a cerrarse por su aserción interna de Node después del resumen.
- Una página local con el CSS real comprobó, en Chrome a 980 px, el relleno, borde y texto de la pill seleccionada, el hover de la pill libre y de la seleccionada, el tachado del agotado y una sola fila. A 375 px de ancho, el padding pasa a 8 px y 20 px y las pills ocupan 3 filas. No había preview de la tienda, así que no se conectó un metafield en el Theme Editor.

### Reversión

- Quitar el bloque, su permiso en los detalles y las claves de locale restaura la info principal anterior. No hay migración ni cambios en templates.

### Añadido

- Objetivo (2026-11-10): la imagen de un ítem del menú puede apuntar a un subítem, además del ítem principal.
- Archivos: `blocks/_am--header-menu-image.liquid`, `assets/am--header-menu-images.js`, `blocks/_header-menu.liquid`, `snippets/header-drawer.liquid`, `snippets/mega-menu-list.liquid`, `tests/am-header-menu-images.test.mjs`, `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el selector Destino queda en Ítem principal. En el mega menú, la imagen de un subítem reemplaza `img.mega-menu__link-image` de la columna y no se agrega dentro de `.wrap-text`; los enlaces anidados quedan solo con texto. El drawer conserva la imagen cuadrada junto al nombre de hijos y nietos. Un principal y un subítem con el mismo nombre no comparten imagen. Volver, Más y la barra móvil no reciben imágenes de subítem. Los bloques ya guardados no cambian porque un nivel ausente sigue siendo principal. No se editó `sections/header-group.json`.

### Validación

- `node tests/am-header-menu-images.test.mjs` aprobó 134 comprobaciones locales en Chromium, sin excepciones. Cubre el destino principal, el reemplazo de la foto de columna, la copia de `sizes`, la restauración de la foto original, el nieto sin imagen en el mega menú, el drawer, Volver, Más y un setting de nivel ausente.
- `shopify theme check --path .` inspeccionó 337 archivos sin errores y con 30 advertencias preexistentes en archivos ajenos a este cambio.
- No se editó `sections/header-group.json` ni se probó el Theme Editor remoto.

### Reversión

- Quitar el selector, los marcadores `sub` y la clave nivel más nombre restaura la asociación solo con ítems principales. No hay migración ni cambios en datos administrados.

### Añadido

- Objetivo (2026-11-10): un ajuste global puede mostrar un fondo circular en las flechas que cambian la foto de las tarjetas de producto y de la galería de la PDP.
- Archivos: `config/settings_schema.json`, `snippets/card-gallery.liquid`, `snippets/product-media-gallery-content.liquid`, `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: `am_media_arrow_rounded_background` queda en Tarjetas de producto y desactivado por defecto. Activado, esas flechas usan un círculo de 44 px con el fondo y el texto del botón principal del esquema de la sección, también en hover. No aparecen flechas nuevas ni cambia el resto de carruseles. No se modificaron templates ni `settings_data.json`.

### Validación

- El schema del ajuste y los 20 locales se parsearon. El checkbox no está en `settings_data.json`, así que el default `false` conserva las flechas actuales.
- El validador Liquid aprobó `config/settings_schema.json`, los dos snippets y los 20 locales de schema.
- `shopify theme check --path .` inspeccionó 337 archivos sin errores y con 30 advertencias preexistentes en archivos ajenos a este cambio. La CLI volvió a cerrarse por su aserción interna de Node después del resumen.
- Una página local con el CSS real de las galerías comprobó, en Chrome a 1280 px, el círculo de 44 px, el fondo y la flecha del botón principal, el hover, `mix-blend-mode: normal` y la flecha centrada. Sin la clase circular se conserva la flecha blanca. Con el viewport bajo 750 px, las flechas de la card y el contenedor de la PDP quedan ocultos. No había preview de la tienda, así que no se activó el ajuste en el Theme Editor.

### Reversión

- Quitar el checkbox, `icon_shape` condicional y las reglas del círculo restaura las flechas blancas. No hay migración ni datos administrados por Shopify.

### Añadido

- Objetivo (2026-11-05): `AM Presentación numerada` ofrece un botón para pausar o reanudar la reproducción automática desde la esquina inferior derecha de la diapositiva.
- Archivos: `sections/am--numbered-slideshow.liquid`, `assets/am--numbered-slideshow.css`, `assets/am--numbered-slideshow.js`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el botón aparece solo con autoplay activo y al menos dos diapositivas. Usa las etiquetas existentes de pausa y reproducción. La pausa manual no se reanuda al salir el puntero; el hover, el foco y una pestaña oculta siguen pudiendo pausar de forma temporal. Con movimiento reducido el control arranca en pausa y solo avanza si la persona lo pide. La fila de info distribuye su contenido con `space-between`.

### Validación

- `shopify theme check --path .` inspeccionó 337 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La sección no aparece entre las advertencias. La CLI volvió a cerrarse por su aserción interna de Node después del resumen.
- Una página local con el CSS y el JS reales comprobó, en 1280 px y 390 px, el botón de 36 px a 12 px del borde inferior derecho. El hover pausa y al salir reanuda; la pausa manual se mantiene al salir y el segundo clic reanuda. Con movimiento reducido arranca en pausa y solo avanza si se pulsa reproducir. La fila de info usa `space-between`.
- La home local tiene `autoplay` desactivado en esta sección, así que el botón no se renderiza ahí. No se modificó `templates/index.json`.

### Reversión

- Quitar el botón, su estilo, `userPaused` y `justify-content: space-between` restaura el autoplay anterior. No hay cambios en templates ni en datos del editor.

### Añadido

- Objetivo (2026-11-05): cada diapositiva de `AM Presentación numerada` puede activar un cuarto hotspot de producto, con el mismo contrato que los tres existentes.
- Archivos: `sections/am--numbered-slideshow.liquid`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el grupo queda desactivado por defecto, en 40% horizontal y 75% vertical. Las instancias actuales no muestran el cuarto hotspot ni requieren editar templates JSON. El producto sigue siendo obligatorio en storefront y el selector permanece visible porque Shopify no admite `visible_if` en settings `product`.

### Validación

- El schema del bloque se parseó como JSON: 39 entradas, IDs `hotspot_4_*` únicos, checkbox desactivado y posición inicial 40%/75%. El selector de producto no usa `visible_if`. El render recorre `(1..4)`. No se modificaron templates ni assets.
- `shopify.cmd theme check --path .` inspeccionó 337 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La sección no aparece entre las advertencias.
- El preview local de la home renderizó las cuatro diapositivas con 2, 3, 1 y 3 hotspots, igual que la configuración ya guardada. Ninguna mostró un cuarto punto. No se activó el setting en el editor para no escribir `templates/index.json`.

### Reversión

- Retirar el grupo Hotspot 4, su inclusión en las condiciones de render y el rango `(1..4)` restaura el límite de tres hotspots. No hay migración ni cambios en datos administrados por Shopify.

### Modificado

- Objetivo (2026-11-02): el grupo Benefits de la PDP usa el metafield `custom.video_pdp_object_position` como zona visible del video de fondo.
- Archivos: `templates/product.json`, `templates/product.velas.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: se agregó solo `background_focal_point` junto al video existente, sin reformatear el resto del JSON. Si el metafield trae `top`, el video y su imagen usan ese encuadre. Si la definición no es legible en la tienda online, Liquid recibe vacío y el recorte sigue centrado.

### Validación

- Ambos templates conservan el comentario de cabecera de Shopify. El preview de `/products/spray-ambiente-textil-floral-fresco` renderiza el grupo Benefits con su video, pero `custom.video_pdp` sí tiene valor y `custom.video_pdp_object_position` llega vacío. Por eso `video-background-component` no incluye `--background-focal-point`.

### Reversión

- Quitar `background_focal_point` de los dos grupos Benefits devuelve la conexión anterior. No cambia el schema ni el recorte por defecto.

### Modificado

- Objetivo (2026-11-02): elegir qué zona del fondo de imagen o video de `Grupo` queda visible, con el valor conectado a un metafield de producto.
- Archivos: `blocks/group.liquid`, `snippets/group.liquid`, `snippets/background-media.liquid`, `assets/base.css`, `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el setting de texto `background_focal_point` aparece solo cuando el fondo es imagen o video y queda vacío por defecto. Acepta `center`, `top`, `bottom`, `left`, `right` y los pares de esas palabras, también en orden invertido. Un valor válido aplica `object-position` a la imagen, al video y al placeholder, en escritorio y móvil. Vacío o desconocido conserva el centro. El theme no fija namespace ni modifica templates. Los demás fondos que reutilizan el snippet no cambian.

### Validación

- El schema del bloque se parseó como JSON: el setting es `text`, no tiene default y solo se muestra con fondo de imagen o video. Una comprobación de la lista blanca aceptó centro, pares invertidos y espacios internos, y rechazó porcentajes y valores desconocidos.
- `shopify.cmd theme check --path .` inspeccionó 336 archivos sin errores y con 30 advertencias preexistentes en 11 archivos ajenos a este cambio. La CLI puede cerrar con su aserción interna de Node después del resumen.
- No había preview local: no se inició `shopify theme dev` para evitar subir el theme a una tienda no identificada. Queda por comprobar en el editor la conexión del metafield sobre el grupo de beneficios de la PDP.

### Reversión

- Retirar `background_focal_point`, su parámetro, la variable `--background-focal-point` y las reglas `object-position` restaura el recorte centrado. No hay migración ni cambios en templates.

### Modificado

- Objetivo (2026-09-30): ajustar la altura y el contenido de las cards de `AM Medio + Carrusel 60/40` para que queden centradas y más bajas que el medio principal, sin recortar textos largos.
- Archivos: `sections/am--media-product-carousel.liquid`, `blocks/am--media-carousel-card.liquid` y `CHANGELOG.md`.
- Impacto: el editor dispone de altura de cards en escritorio (50–90% del medio, 75% inicial) y móvil/tablet (260–520 px, 360 px inicial), padding textual (0–40 px, 16 px inicial) y fondo/texto opcionales compartidos por productos y bloques. Las imágenes llegan al borde y las cards crecen si el contenido supera la altura elegida. Los estilos del carrusel externo ya no añaden espacio al carrusel interno de productos; el solapamiento se calcula con una unidad de ancho de sección válida en el navegador. Los componentes nativos de producto, Quick Add y navegación se conservan.

### Validación

- Los schemas JSON y las referencias Liquid/settings de sección y bloque validaron correctamente. Una maqueta local del DOM en Chrome comprobó 50%, 75% y 90% en escritorio, 260, 360 y 520 px en móvil/tablet, ambos tipos de card, fondo/padding activados y desactivados, texto largo, una card y solapamientos 0%, 8% y 15% con ancho completo y de página. La galería de producto mantiene la imagen principal y la secundaria dentro de su viewport; no había storefront ni Theme Editor local para probar las interacciones reales.
- `shopify.cmd theme check --path .` inspeccionó 317 archivos sin errores y con las 29 advertencias preexistentes. Tras emitir el resumen, la CLI volvió a cerrarse por una aserción interna de Node.

### Reversión

- Retirar los seis settings de card, sus variables y reglas de estilo específicas restaura la altura y el contenido anteriores; no se modificaron templates ni datos administrados por Shopify.

### Añadido

- Objetivo: `AM Medio + Carrusel 60/40` combina imagen o video principal con texto y dos CTA sobre un carrusel de productos elegidos o cards editoriales, en columnas 60/40 de escritorio y apilado en móvil.
- Archivos: `sections/am--media-product-carousel.liquid`, `blocks/am--media-carousel-card.liquid` y `CHANGELOG.md`.
- Impacto: la nueva sección se agrega mediante un preset sin editar templates JSON. Expone ancho completo o de página, medio y portada, fuente del carrusel, autoplay, bucle y flechas chevron. El modo Productos reutiliza la card estática de Pitch y muestra placeholders solo en el editor cuando la lista está vacía; el modo Bloques permite reordenar cards y elegir texto sobre o debajo de la imagen. El selector de productos permanece visible en ambos modos porque Shopify no permite `visible_if` para `product_list`.

### Modificado

- Objetivo: las cards del carrusel avanzan sobre el borde final de la imagen o video en escritorio, como en la referencia, sin desplazar el fondo de la columna 40%.
- Archivos: `sections/am--media-product-carousel.liquid` y `CHANGELOG.md`.
- Impacto: el nuevo ajuste `Solapamiento del carrusel` permite de 0% a 15% del ancho real de la sección, con 8% por defecto. El valor 0 conserva la disposición anterior; hasta 1023 px se mantiene el apilado sin solapamiento. El contenido superpuesto al medio reserva espacio para las cards.

### Validación

- Los schemas de la sección y el bloque se parsearon como JSON, sus referencias Liquid corresponden a IDs existentes y el JavaScript embebido aprobó `node --check`.
- El schema y el contrato Liquid del solapamiento validaron su rango, default y referencia a setting. Se revisó estáticamente el desplazamiento con ambos anchos de sección y los valores 0%, 8% y 15%.
- `shopify theme check --path .` inspeccionó 317 archivos sin errores y mantuvo 29 advertencias preexistentes. La CLI emitió una aserción interna de Node al cerrar después del resumen.
- El validador de la skill Shopify Liquid no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; se usó Theme Check como verificación de Liquid y schema.
- No había preview local disponible para completar interacciones en navegador; quedan por verificar visualmente el ajuste 60/40, el arrastre táctil, la selección en el editor y la reproducción del video en storefront.

### Reversión

- Eliminar la sección y el bloque retira la capacidad nueva; no hay migración ni cambios en datos administrados por Shopify.
- Retirar `carousel_overlap` y sus reglas CSS de escritorio elimina el solapamiento sin modificar bloques ni templates JSON.

### Añadido

- Objetivo: cada diapositiva de `AM Presentación numerada` puede convertir opcionalmente su CTA en Quick Add mediante `Agregar producto al hacer clic` y `Producto del CTA`.
- Archivos: `sections/am--numbered-slideshow.liquid`, `snippets/am--numbered-slideshow-quick-add.liquid`, `assets/am--numbered-slideshow.css`, `assets/quick-add.js`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: la función queda desactivada por defecto. Con un producto accesible, una variante única se agrega directamente y los productos con opciones abren Quick Buy; si Shopify resuelve el producto como vacío, el CTA conserva su enlace configurado. El carrito mantiene sus eventos, anuncios y preferencia global de apertura del drawer.
- Objetivo: `AM Presentación numerada` permite activar hasta tres hotspots de producto por diapositiva, con posiciones independientes, título y enlace opcionales, imagen alternativa al hover y los tres modos de interacción de `Product Hotspots`. También incorpora numeración romana visual opcional y una animación respirante configurable por diapositiva para destacar sus hotspots.
- Archivos: `sections/am--numbered-slideshow.liquid`, `assets/am--numbered-slideshow.css`, `assets/am--numbered-slideshow.js`, `snippets/product-hotspot.liquid`, `assets/product-hotspot.css`, `assets/product-hotspot.js`, `blocks/_hotspot-product.liquid`, `sections/product-hotspots.liquid`, `snippets/quick-add.liquid`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: los tres hotspots, la numeración romana y la animación quedan desactivados por defecto y no alteran las instancias existentes ni requieren editar templates JSON. Cada slide comparte una sola capa de imagen hover; el producto sigue siendo obligatorio en storefront, mientras el Theme Editor conserva un marcador para configuraciones activas sin producto accesible. La numeración romana conserva índices arábigos accesibles y el halo solo se ejecuta en la diapositiva activa, se oculta durante la interacción y respeta `prefers-reduced-motion`.

### Modificado

- El CTA de producto de `AM Presentación numerada` usa un formulario dedicado con un solo botón visible y texto plano. Conserva el mismo layout de título y enlace que las diapositivas normales, sin incorporar el icono ni la animación duplicada de Quick Add para cards.
- `snippets/quick-add.liquid` conserva su contrato de presentación original; la URL explícita permanece como capacidad de `QuickAddComponent` para abrir productos multivariante desde el CTA del slideshow.
- El markup y los estilos de hotspot pasan a un snippet y asset compartidos sin cambiar el schema de `Product Hotspots`. Quick Add acepta un `instance_id` opcional para generar formularios únicos cuando una diapositiva contiene varios hotspots, y el slideshow cierra previews y restaura la imagen base al cambiar de slide.
- Shopify no admite `visible_if` en settings de tipo `product`: cada selector de producto permanece visible, mientras texto, URL, imagen hover y posiciones sí se ocultan hasta activar su checkbox.
- Los controles de la presentación pueden mostrarse con contadores CSS `upper-roman` hasta el límite de 12 diapositivas. El halo usa exclusivamente `transform` y `opacity`, sin modificar el tamaño ni la posición del hotspot.

### Validación

- El schema, los IDs y el contrato Liquid/settings/JavaScript del CTA Quick Add se verificaron mediante controles automatizados; `node --check assets/quick-add.js` y `git diff --check` fueron aprobados, sin cambios en templates ni configuración administrada.
- `shopify.cmd theme check --path .` inspeccionó 315 archivos sin errores y mantuvo 29 advertencias preexistentes; la CLI cerró con su aserción interna de Node después de emitir el resumen. El validador de Shopify Liquid no pudo iniciar porque falta la dependencia local `@shopify/theme-check-common`.
- El contrato estático confirmó un solo CTA renderizado por rama, sin markup de icono/checkmark, y la restauración exacta de `snippets/quick-add.liquid`. El QA remoto no pudo repetirse porque el preview redirige a `/password` y el navegador automatizado no obtuvo un canal CDP utilizable.
- Los schemas Liquid se parsearon como JSON y un control automatizado confirmó IDs únicos, 26 settings funcionales por slide, checkboxes desactivados, posiciones predeterminadas 25%/50%, 50%/50% y 75%/50%, tres modos de interacción y compatibilidad exacta del schema anterior de `Product Hotspots`.
- El contrato Liquid/CSS confirmó los defaults `false` de `use_roman_numerals` y `animate_hotspots`, la numeración visual `I`–`XII` sin alterar los nombres accesibles y la activación del halo únicamente en slides activos, con pausa durante hover, foco o card abierta y cancelación bajo movimiento reducido.
- `node --check assets/product-hotspot.js`, `node --check assets/am--numbered-slideshow.js` y `git diff --check` fueron aprobados; no hay cambios en `templates/` ni `config/`.
- `shopify.cmd theme check --path .` inspeccionó 314 archivos sin errores y mantuvo 29 advertencias preexistentes; la CLI volvió a emitir su aserción interna de Node después del resumen.
- El validador de la skill Shopify Liquid no pudo iniciar porque falta la dependencia local `@shopify/theme-check-common`; se utilizó Theme Check como fallback oficial sin instalar ni modificar dependencias.
- El chequeo `checkJs` estricto no pudo ejecutarse porque `tsc` no está instalado en el entorno. No se inició `shopify theme dev` para evitar subir el theme a una tienda no identificada; responsive, foco, estados inactivos y fallbacks de imagen se revisaron estáticamente.

### Reversión

- Retirar los dos settings del CTA, su snippet dedicado, el render condicional y el fallback `data-product-url` restaura los enlaces anteriores sin migrar datos ni modificar templates JSON.
- Retirar los settings y el render por slide, las clases y keyframes de numeración/animación, restaurar el markup/estilos internos de `Product Hotspots` y eliminar el parámetro opcional `instance_id` devuelve el comportamiento anterior sin migrar datos ni modificar templates JSON.

### Modificado

- Objetivo: `AM Video + Carrusel` permite elegir una relación de aspecto común para el medio principal y todas las diapositivas.
- Archivos: `sections/am--video-with-carousel.liquid`, `assets/am--video-with-carousel.css`, `CHANGELOG.md`.
- Impacto: el selector existente `section_height` conserva su ID y pasa a llamarse “Relación de aspecto”; ofrece Automática, 21:9, 16:9, 4:3, 1:1 y 3:4, con 16:9 como default para nuevas secciones. Cuando se selecciona una proporción, se aplica en escritorio, tablet y móvil y los medios se recortan con `object-fit: cover`; Automática preserva las dimensiones intrínsecas, incluidos los videos de diapositivas.
- Objetivo: el CTA general del carrusel incorpora un rango para ajustar únicamente su margen superior entre 0 y 120 px.
- Impacto: `carousel_button_margin_top` conserva los 24 px actuales por defecto; el wrapper mantiene su ancho del 90%, centrado horizontal y alineación interna controlada por “Posición del botón”.
- Objetivo: `AM Video + Carrusel` permite limitar la imagen de fondo al área de contenido, dejando el encabezado fuera de su cobertura.
- Impacto: el nuevo checkbox `background_image_on_content` está desactivado por defecto; al activarlo traslada visualmente la imagen a `.am--video-with-carousel__content`, mantiene el color sobre toda la sección y conserva las capas animadas de nieve en la raíz.
- Objetivo: los bloques `Grupo` y la sección `AM Video + Carrusel` permiten configurar una imagen de fondo específica para móvil.
- Archivos: `blocks/group.liquid`, `snippets/group.liquid`, `snippets/background-media.liquid`, `sections/am--video-with-carousel.liquid`, `assets/am--video-with-carousel.css` y `CHANGELOG.md`.
- Impacto: hasta 749 px, `Grupo` usa una fuente móvil mediante `<picture>` sin descargar simultáneamente la imagen de escritorio; hasta 767 px, `AM Video + Carrusel` cambia su fondo CSS preservando las capas de nieve y la opción de limitarlo al contenido. En ambos componentes la imagen principal funciona como fallback y una imagen móvil configurada por sí sola también evita mostrar un fondo vacío.

### Validación

- El schema JSON y el contrato Liquid validaron el ID preservado, el nuevo default y las seis opciones de `section_height`; el contrato CSS confirma que el marco proporcional y el ajuste `cover` no están limitados a escritorio.
- El schema JSON y el contrato Liquid/CSS de `carousel_button_margin_top` validaron sus valores mínimo, predeterminado y máximo (0, 24 y 120 px); el wrapper conserva `margin-inline: auto` y el botón mantiene `justify-content: var(--am-button-align)`.
- El schema y el contrato Liquid/CSS de `background_image_on_content` validaron los estados desactivado, activo, sin imagen y combinado con nieve; el contenido usa `cover` centrado y sin repetición, mientras la raíz conserva tres capas animadas y excluye la imagen base.
- Los schemas JSON y el contrato Liquid/CSS de `background_image_mobile` validaron correctamente; el bloque pasa el setting explícitamente al snippet compartido, el `<source>` móvil declara `srcset`, `sizes`, ancho y alto, y la sección conserva los fallbacks en sus variantes normal, con nieve y con fondo sobre el contenido.
- `git diff --check` fue aprobado.
- `shopify.cmd theme check --path .` inspeccionó 313 archivos sin errores y reportó 29 advertencias existentes; mantiene `ExcessiveSettingsCount` en esta sección, ahora con 50 settings funcionales. La CLI volvió a mostrar una aserción interna de Node al cerrar tras emitir el resumen.
- El validador de la skill Shopify Liquid no pudo iniciar porque falta la dependencia local `@shopify/theme-check-common`.
- La comprobación visual en navegador no se ejecutó: el entorno bloqueó `shopify theme dev` porque el comando podía subir el theme a una tienda o cuenta no identificada. El `<picture>` y la cascada de la variable móvil se verificaron estáticamente para sus breakpoints y combinaciones con fallback, nieve y fondo limitado al contenido.

### Reversión

- Restaurar el label, opciones y default de `section_height`, junto con las reglas de proporción limitadas a escritorio, devuelve el comportamiento anterior sin migrar configuraciones guardadas.
- Retirar `carousel_button_margin_top`, su variable CSS y restaurar `margin: 1.5rem auto 0` devuelve el espaciado fijo anterior.
- Retirar `background_image_on_content`, su clase modificadora y las reglas CSS asociadas restaura el fondo exclusivo del contenedor raíz.
- Retirar `background_image_mobile`, su parámetro en los snippets y las reglas responsive asociadas restaura el uso de una única imagen de fondo sin requerir migraciones de datos.

### Añadido

- `AM Video + Carrusel` incorpora un botón general configurable para todo el carrusel, renderizado debajo de las cards y sus controles cuando la etiqueta y el enlace están completos.
- Archivos: `sections/am--video-with-carousel.liquid`, `assets/am--video-with-carousel.css`, `CHANGELOG.md`.
- Impacto: el Theme Editor expone `Etiqueta del botón general` y `Enlace del botón general` bajo “Contenido del carrusel”; las instancias existentes no muestran el nuevo CTA porque ambos settings quedan vacíos por defecto. El storefront conserva los CTA individuales de cada card, usa el botón primario nativo de Pitch para el CTA general y hereda la alineación del setting existente “Posición del botón”.

### Validación

- El schema JSON de `sections/am--video-with-carousel.liquid` validó correctamente y el contrato Liquid/schema confirma `carousel_button_label` y `carousel_button_link` con render condicionado por ambos valores.
- `git diff --check` fue aprobado.
- `shopify.cmd theme check --path .` inspeccionó 313 archivos sin errores y reportó 29 advertencias; se mantiene la advertencia nueva `ExcessiveSettingsCount` porque la sección declara 47 settings tras sumar el CTA general y se preservaron settings históricos por compatibilidad editorial. La CLI cerró con una aserción interna de Node al finalizar el resumen.
- El validador de la skill Shopify Liquid no pudo iniciar porque falta la dependencia local `@shopify/theme-check-common`.
- La comprobación responsive en navegador no se ejecutó desde este entorno; el CSS del wrapper fue verificado estáticamente para alinear el botón debajo del viewport del carrusel con `--am-button-align`, sin tocar autoplay, flechas ni CTA individuales.

### Reversión

- Retirar `carousel_button_label`, `carousel_button_link`, el render del CTA global y su wrapper CSS restaura el carrusel anterior sin migrar datos editoriales.

### Corregido

- `AM Video + Carrusel` reserva desde el render inicial la proporción intrínseca de cada diapositiva configurada con video Shopify y precarga sus metadatos, evitando cambios de altura al descubrir el medio.
- Archivos: `sections/am--video-with-carousel.liquid`, `assets/am--video-with-carousel.css`.
- Impacto: los videos de diapositivas mantienen la reproducción exclusiva del item activo; solo se solicitan metadatos, no los archivos completos, y no se modifican schema ni templates JSON administrados por Shopify.

### Validación

- `shopify.cmd theme check --path .` finalizó correctamente y `git diff --check` fue aprobado.
- La comprobación visual responsive no pudo completarse: el preview local no logra subir el theme por referencias preexistentes a videos Shopify no aplicables en `templates/index.json` y `templates/product.velas.json`; la automatización de navegador además cerró su canal CDP al iniciarse.

### Reversión

- Restaurar `preload: 'none'` y retirar la variable de proporción y sus reglas CSS devuelve la carga y el dimensionamiento anteriores sin migrar datos editoriales.

### Pendiente

### Añadido

- `AM Explorador interactivo`, `AM Video + Carrusel` y `AM Presentación numerada` permiten elegir en escritorio una altura automática, pequeña (21:9), mediana (16:9) o grande (4:3) para sus marcos visuales.
- `AM Presentación numerada` permite ajustar entre 50% y 100% el ancho centrado de las diapositivas y su panel informativo en escritorio; móvil y tablet conservan el ancho completo.
- `AM Video + Carrusel` permite ajustar en escritorio los anchos del medio y de la columna completa del carrusel entre 20% y 80%, además de distribuir ambas columnas al inicio, centro, final o con tres variantes de espaciado.
- `AM Video + Carrusel` permite ocultar en conjunto las flechas, el control de pausa/reproducción y las barras de progreso sin desactivar el autoplay.
- Los CTA textuales de `AM Explorador interactivo`, `AM Presentación numerada` y `AM Video + Carrusel` usan directamente el botón primario nativo de Pitch, sin un selector editorial de estilo.

### Modificado

- Archivos: `sections/am--hover-explorer.liquid`, `sections/am--video-with-carousel.liquid`, `sections/am--numbered-slideshow.liquid`, `assets/am--hover-explorer.css`, `assets/am--video-with-carousel.css` y `assets/am--numbered-slideshow.css`.
- Impacto: las instancias existentes mantienen su presentación mediante los defaults `auto` y `100%`; las proporciones y el recorte con `object-fit: cover` solo se activan desde 1024 px, sin modificar templates JSON, JavaScript ni datos editoriales.
- Impacto: `AM Video + Carrusel` conserva por defecto los anchos 40%/38% y `space-around`; desde 1024 px permite ampliarlos sin el límite anterior de 680 px y los reduce proporcionalmente si no caben en una fila. Sus imágenes comunican al navegador el ancho editorial configurado y el layout apilado de tablet/móvil no cambia.
- La interfaz completa de los schemas de `AM Divisor de color`, `AM Explorador interactivo`, `AM Presentación numerada` y `AM Video + Carrusel` se tradujo al español sin cambiar IDs, values ni contenido editorial predeterminado.
- Archivos: `sections/am--color-divider.liquid`, `sections/am--hover-explorer.liquid`, `sections/am--numbered-slideshow.liquid`, `sections/am--video-with-carousel.liquid`, `assets/am--hover-explorer.css`, `assets/am--numbered-slideshow.css` y `assets/am--video-with-carousel.css`.
- Impacto: las instancias existentes conservan controles visibles y adoptan colores, tipografía, bordes, espaciado y hover del botón primario del esquema activo. Los settings históricos de apariencia del CTA de video se preservan por compatibilidad, aunque ya no modifican el storefront.

### Validación

- Los tres schemas JSON y el contrato de `section_height` y `slide_width_desktop` fueron validados; `shopify theme check --path .` inspeccionó 313 archivos sin errores y mantuvo 24 advertencias preexistentes de `ValidScopedCSSClass`; `git diff --check` fue aprobado.
- El schema de `AM Video + Carrusel` validó `media_width_desktop`, `slide_width_desktop` y `content_justify_desktop`, incluidos sus defaults, rangos y seis valores permitidos; Theme Check volvió a finalizar sin errores, con las mismas 24 advertencias preexistentes.
- El validador de la skill no pudo iniciar porque el entorno no dispone de `@shopify/theme-check-common`; Theme Check cubrió la validación Liquid y de schemas del theme.
- El preview local respondió HTTP 200. En 1440 px, el ancho simulado de 50% quedó centrado en 690 px, el marco 21:9 midió 690 × 296 px y los dos marcos de `AM Video + Carrusel` respetaron 4:3 con `object-fit: cover`; en 768 px y 390 px las diapositivas recuperaron el ancho completo y los medios su proporción natural.
- El preview activo respondió HTTP 200 y renderizó los defaults 40%/38%/`space-around`, una presentación numerada configurada al 85% y los dos CSS actualizados. Las aserciones de flexión confirmaron que 80% + 80% permanece en una fila y se reduce a 658 px por columna en 1440 px y 450 px en 1024 px; la automatización visual no pudo iniciarse porque el entorno cerró el canal CDP.
- Los cuatro schemas JSON, el setting nuevo de controles y el contrato Liquid/schema fueron validados correctamente; todos los CTA textuales usan la clase `button` sin overrides visuales locales.
- `shopify theme check --path .` inspeccionó 313 archivos sin errores y mantuvo 24 advertencias preexistentes de `ValidScopedCSSClass`; `git diff --check` fue aprobado.

### Reversión

- Retirar `section_height`, `slide_width_desktop`, las variables y las reglas CSS asociadas restaura las alturas naturales y el ancho completo sin migrar templates ni valores existentes.
- Retirar `media_width_desktop`, `content_justify_desktop` y el `slide_width_desktop` de `AM Video + Carrusel`, junto con sus variables y reglas desktop, restaura los anchos fijos 40%/38%, el límite de 680 px y `space-around`; retirar `__info` del selector compartido devuelve su ancho completo.
- Retirar `show_slider_controls` y sus condiciones Liquid restaura los controles anteriores; restaurar las clases y reglas locales de los CTA devuelve su presentación previa. Revertir las cadenas de schema devuelve la interfaz del editor al inglés sin afectar los valores guardados.

### Modificado

- Los bloques Product Hotspots obtienen el producto exclusivamente desde `block.settings.product`. Esto permite que los hotspots configurados rendericen su producto, disponibilidad y `quick-add-component` fuera de un contexto de producto.
- La etiqueta "VER MÁS" se mide a ancho intrínseco fuera del flujo del botón. En hover o foco de escritorio reemplaza el punto por una píldora centrada con el texto completo; al salir restaura el hotspot circular y en dispositivos táctiles permanece compacto.
- La medición anterior quedaba condicionada por el ancho cero y la escala del estado oculto, y el layout flex volvía a comprimir el botón al diámetro del círculo. Ahora usa el `scrollWidth` intrínseco del label, vuelve a medir al cargar fuentes o cambiar el texto y evita `flex-shrink`, por lo que no recorta etiquetas personalizadas.
- En el modo "Compra rápida al hacer clic", un hotspot con producto disponible entrega su URL explícitamente al modal global Quick Add; la card local queda reservada para productos reales agotados, un modal ausente o una carga fallida.
- Los product settings que Shopify resuelve vacíos por estar sin publicar o fuera del mercado ya no generan hotspots ni cards placeholder en storefront. En Theme Editor conservan un marcador no interactivo y seleccionable con estado "No disponible".
- Se añadió la etiqueta traducible del texto hover de Quick Buy a los schemas regionales, evitando referencias de traducción incompletas en Theme Check.
- `product-hotspot.js` declara los tipos JSDoc de sus campos privados y eventos, cancela animaciones y observers al desmontarse, y limita hover/imagen alternativa a desktop con puntero fino y sin entrada táctil.
- El posicionamiento de la card se calcula de forma sincrónica: se eliminó la espera artificial restante de 100 ms y `showDialog()` evita aperturas duplicadas.
- El contenido editorial de Product Hotspots permite elegir alineación automática, inicio, centro o final. La opción automática conserva la alineación derivada de sus nueve posiciones y las opciones lógicas inicio/final son compatibles con RTL.
- La imagen alternativa de Product Hotspots se oculta al cambiar de hotspot y solo reaparece después de que la nueva URL cargue y se decodifique. Las solicitudes se identifican y cachean por URL, por lo que una respuesta tardía o fallida no puede mostrar momentáneamente la imagen del hotspot anterior.
- Los tres modos de interacción desktop tienen flujos excluyentes: hover/foco con Quick Add al click, preview alternable al click o Quick Add directo con fallback. Solo puede permanecer una card abierta y su trigger sincroniza `aria-expanded`, cierre por Escape, click exterior y salida del foco.

- El modal global de Quick Add ahora se renderiza siempre una vez desde `layout/theme.liquid`, aunque la preferencia global oculte los botones en tarjetas de producto.
- `QuickAddComponent.open()` carga y monta el producto antes de abrir el modal y devuelve `opened`, `unavailable`, `failed` o `aborted`; Product Hotspots espera ese resultado para usar su card solo como fallback.
- En el modo de escritorio “Compra rápida al hacer clic”, el hotspot revela una etiqueta configurable al hover o foco. El valor inicial es `VER MÁS` y en dispositivos táctiles se mantiene compacto.

### Documentado

- Se documentó el contrato, el modal global único, el fetch+morph y los fallbacks de Quick Add en `docs/theme-architecture.md`.
- Se documentó la matriz de los tres modos desktop y el contrato de carga segura de imágenes hover en Product Hotspots.
- `AGENTS.md` exige inspeccionar cambios staged, unstaged y untracked al cerrar una tarea, y entregar un único commit message general en formato Conventional Commits sin ejecutar el commit automáticamente.

### Archivos

- `layout/theme.liquid`, `assets/quick-add.js`, `assets/product-hotspot.js`, `blocks/_hotspot-product.liquid`, `sections/product-hotspots.liquid`, `locales/*.schema.json`, `AGENTS.md`, `CHANGELOG.md` y `docs/theme-architecture.md`.

### Validación

- `node --check` para `assets/quick-add.js` y `assets/product-hotspot.js`, validación JSON de los schemas y `git diff --check` aprobados.
- El validador de la skill no pudo iniciar por una dependencia ausente (`@shopify/theme-check-common`). Theme Check detectó las referencias regionales y el atributo dimensional que se corrigieron; las ejecuciones posteriores no devolvieron resultado antes del límite interactivo de 60 segundos.
- El preview anterior mostró un bloque configurado como `vela-oceano` usando el placeholder, lo que confirmó que `closest.product` no estaba disponible en esa sección.
- La inspección autenticada previa a la corrección confirmó un único `#quick-add-dialog`, cinco hotspots con `data-product-url=""` y respuestas 404 para los handles de vela configurados. Un producto publicado de control respondió 200 e incluyó `[data-product-grid-content]`.
- En una captura intermedia, el storefront del mismo preview omitió correctamente los hotspots mientras esos productos seguían inaccesibles y conservó una única instancia global de `#quick-add-dialog`.
- El chequeo `checkJs` con `strictNullChecks`, `noImplicitAny` y `noUncheckedIndexedAccess` pasó de 17 a cero diagnósticos para `assets/product-hotspot.js`; `node --check` también fue aprobado.
- La corrección de la píldora "VER MÁS" conserva cero diagnósticos `checkJs`, sintaxis JavaScript válida, `git diff --check` limpio y aprobación del Theme Check de Shopify para el JavaScript y la sección; el schema JSON original de Product Hotspots permanece intacto.
- El QA final del preview confirmó que Shopify sirve el asset minificado corregido sin el delay de 100 ms, con guards de puntero fino/touch y limpieza de ciclo de vida. Los cinco hotspots actuales resuelven URL y producto reales, contienen `quick-add-component`, usan `click-quick-buy` y comparten un único modal global; `vela-oceano` respondió 200 con `[data-product-grid-content]` y formulario de producto.
- La automatización de interacción no obtuvo un canal CDP utilizable, por lo que no pudo ejecutar el click real ni la emulación touch desde este entorno.
- La regla de entrega documenta el formato, alcance global y tipos permitidos del commit sugerido; contempla `git status --short`, `git diff`, `git diff --cached` y archivos nuevos, y diferencia expresamente la sugerencia de la autorización para ejecutar `git commit`.
- El schema de Product Hotspots acepta `overlay_content_alignment` con los valores `auto`, `start`, `center` y `end`; reutiliza traducciones existentes y no requiere cambios en templates JSON ni JavaScript.
- Shopify Theme Check aprobó el markup, los estilos lógicos y el schema del nuevo control de alineación editorial.
- `node --check` y el chequeo `checkJs` estricto aprobaron `assets/product-hotspot.js` sin diagnósticos; los schemas de sección y bloque conservaron sus values válidos.

### Reversión

- Restaurar la asignación anterior del producto, el render de placeholders, los estilos y la medición de etiqueta en Product Hotspots revierte esta corrección sin modificar IDs ni `block_order`.
- Restaurar el intercambio inmediato de `src` y los listeners anteriores revierte la carga segura y la coordinación de previews sin modificar settings ni datos guardados.

### Corregido

- Se eliminó una llave CSS sobrante de Product Hotspots que impedía que se aplicaran las reglas de tamaño del diálogo.
- La card de preview ahora usa un ancho responsive de 260–330 px, limitado a 90vw, con una grilla que no colapsa el texto ni el contenido de producto.

### Archivos

- `sections/product-hotspots.liquid`.

### Impacto

- Los hotspots con producto conservan una card legible en desktop y viewports estrechos.
- Los hotspots sin producto siguen mostrando el placeholder solo en Theme Editor y permanecen ocultos en el storefront según la lógica existente.

### Validación

- `node --check assets/product-hotspot.js`, validación JSON de los schemas de sección y bloque, y `git diff --check` aprobados.
- Theme Check se ejecutó desde la raíz, pero no devolvió un resultado dentro del límite interactivo de 55 segundos.

### Reversión

- Restaurar las reglas de diálogo de `sections/product-hotspots.liquid` elimina esta corrección sin afectar los settings ni los datos del editor.

### Añadido

- La sección Product Hotspots admite una imagen alternativa por hotspot al hover, contenido editorial sobre la imagen y nueve posiciones para ese contenido.
- El click de un hotspot con producto disponible abre el modal Quick Buy en desktop y dispositivos táctiles; los hotspots sin Quick Add conservan su diálogo informativo.
- Se añadió el modo de interacción desktop para elegir entre preview al hover con Quick Buy al click, preview al click o Quick Buy al click.
- El cambio de imagen de hover ya no espera una precarga artificial y su fundido se redujo a 150 ms.

### Archivos

- `sections/product-hotspots.liquid`, `blocks/_hotspot-product.liquid`, `assets/product-hotspot.js`.
- `locales/en.default.schema.json`, `locales/es.schema.json`.

### Impacto

- El merchant puede configurar las nuevas opciones desde Theme Editor sin modificar templates JSON existentes.
- La imagen principal se mantiene como fallback cuando no hay imagen de hover o el dispositivo no admite hover.

### Validación

- `node --check assets/product-hotspot.js` y controles estáticos de settings/atributos nuevos aprobados.
- Los schemas Liquid y las claves nuevas en los 20 archivos `*.schema.json` fueron verificados de forma estática.
- `git diff --check` aprobado.
- Theme Check completo se ejecutó desde la raíz, pero excedió el límite interactivo antes de devolver su resultado.
- El QA remoto del preview no pudo completarse porque el navegador automatizado no obtuvo un canal CDP utilizable en este entorno.

### Reversión

- Eliminar los nuevos settings y restaurar los tres archivos funcionales para volver al comportamiento anterior.

## 2026-11-29 — Botón con modal en los detalles del producto

### Añadido

- Objetivo. Agregar un botón que abra un modal con imagen y texto enriquecido desde Información del producto → Detalles.
- Archivos. `blocks/_am--product-info-modal.liquid`, `blocks/_product-details.liquid`, `locales/*.json` y `docs/theme-architecture.md`.
- Impacto. El editor permite elegir el texto del botón y dos esquemas de color independientes. El modal muestra la imagen arriba y el texto abajo, u omite el campo vacío. En el storefront solo aparece en la ficha principal. Producto destacado muestra un aviso en modo editor. El bloque se agrega desde el editor a cada plantilla que lo necesite.

### Validación

- El validador Liquid de Shopify aprobó los 53 archivos del theme modificados. Theme Check registró cero errores y las 31 advertencias preexistentes.
- En Chromium, un render local a 1440 y 390 px verificó apertura por teclado y toque, cierre por X, Escape y fondo, retorno de foco, scroll interno, imagen sola, texto solo y dos instancias independientes. El fixture verificó la visibilidad en la ficha, Producto destacado y Compra rápida, y conservó la asociación de cada botón al reordenar el DOM. La prueba en el Theme Editor de Shopify queda pendiente.

### Modificado

- Objetivo. Habilitar el mismo bloque dentro de Botones de compra, debajo de los controles de compra del formulario de producto.
- Archivos. `blocks/buy-buttons.liquid`, `blocks/_am--product-info-modal.liquid` y `docs/theme-architecture.md`.
- Validación. Theme Check registró cero errores y 31 advertencias preexistentes. El render local en Chromium a 1440 y 390 px confirmó que el modal abre y cierra sin enviar el formulario y que Agregar al carrito conserva la variante y cantidad. Queda pendiente verificar el selector de bloques en el Theme Editor de Shopify.

### Añadido

- Objetivo. Configurar la alineación y el estilo del botón, la alineación del texto, el radio y el borde del modal, y un video de Shopify. La X muestra el cursor de mano.
- Archivos. `blocks/_am--product-info-modal.liquid`, `locales/*.json` y `docs/theme-architecture.md`.
- Impacto. El estilo inicial es Primario y las alineaciones quedan al Inicio. El radio vacío usa el del theme y el borde opcional mide 1 px con el color de texto del esquema del modal. El video usa la imagen como portada, arranca en bucle y en silencio al abrir, y se pausa al cerrar.
- Validación. Theme Check registró cero errores y 31 advertencias preexistentes. El validador Liquid aprobó el bloque y los 51 archivos de traducciones. En Chromium a 1440 y 390 px se verificaron los estilos, alineaciones, bordes, la portada antes del primer fotograma con carga lenta, la pausa al cerrar y la integración con el formulario. Queda pendiente la comprobación en el Theme Editor de Shopify.

### Reversión

- Quitar las instancias desde el Theme Editor antes de revertir el bloque y sus registros en Detalles y Botones de compra.

## 2026-11-18 — Mezcla de imágenes con el fondo del esquema

### Añadido

- Objetivo: integrar las fotos de producto con el fondo de su esquema mediante dos controles globales independientes, uno para tarjetas y otro para PDP y Quick Buy.
- Archivos: `config/settings_schema.json`, los 20 `locales/*.schema.json`, `snippets/card-gallery.liquid`, `blocks/_product-media-gallery.liquid`, `snippets/product-media-gallery-content.liquid`, `snippets/product-media-gallery-content-styles.liquid`, `tests/am-commerce.test.mjs`, `docs/theme-architecture.md` y este changelog.
- Impacto: Ajustes del tema > Imágenes de producto incluye «Mezclar imágenes de tarjetas con el fondo» y «Mezclar imágenes de PDP y Quick Buy con el fondo», ambos apagados inicialmente. Cada ajuste aplica `mix-blend-mode: darken` al `<img>` y el fondo `var(--color-background)` a su padre, con aislamiento local. El primero cubre imágenes principales/secundarias y carruseles de tarjetas Original/Circular; el segundo incluye fotos, miniaturas, zoom y las galerías de Quick Buy, también al cambiar variantes. El modo compacto móvil de Quick Buy se conserva. Las vistas previas de video/modelo sí se mezclan; los medios reproducidos, controles, badges y las demás imágenes del sitio mantienen sus estilos. No se agrega JavaScript ni se editan templates o datos administrados.
- Contrato: `product-media-gallery-content` acepta `blend_images` como booleano opcional, falso por omisión; el bloque de galería de PDP lo pasa explícitamente. Los demás consumidores conservan el comportamiento previo.

### Corregido

- Las miniaturas del zoom entregan el HTML de `image_tag` directamente, en lugar de mostrarlo como texto escapado, conservando el tratamiento nativo de sus atributos.

### Validación

- El validador de Shopify aprobó los 25 archivos de theme modificados. El schema global y los 20 locales parsean correctamente; ambos controles tienen default `false` y sus cinco traducciones están presentes en cada locale de schema.
- `AM_QA_GALLERY_ONLY=1` en `node tests/am-commerce.test.mjs` aprobó 139 comprobaciones de mezcla y regresión de galerías: imágenes y miniaturas, zoom, variantes, teclado, desktop/mobile, medios mixtos y Quick Buy desde tarjetas, hotspots y upsell. `AM_QA_BLEND_ONLY=1` aprobó las 69 comprobaciones finales, incluidas las adicionales de fondo oscuro y transparencia. No hubo escrituras de carrito ni excepciones de navegador.
- Las cuatro combinaciones de controles se verificaron a 390 y 1440 px. Las capturas de un píxel confirmaron blanco sin mezcla al desactivar y el RGB exacto del esquema al activar, también con fondos oscuros e imágenes transparentes. La vista local de la tarjeta se revisó en Chromium.
- `shopify.cmd theme check --path . --output json` terminó sin errores y con las 31 advertencias existentes. `node --check tests/am-commerce.test.mjs` y `git diff --check` aprobaron. No se publicó el theme ni se guardaron cambios en Theme Editor.

### Reversión

- Desactivar cada checkbox recupera el aspecto anterior de sus imágenes. Retirar los controles, las clases y el parámetro opcional elimina la función sin migración de datos; la corrección de miniaturas del zoom es independiente.

## 2026-11-18 — X alineada con el título de la tarjeta móvil

### Corregido

- Objetivo: quitar la franja vacía que ocupaba el cierre de las tarjetas móviles de AM Presentación numerada y alinear su X con la primera línea del título.
- Archivos: `assets/am--numbered-slideshow.css`, `snippets/product-hotspot.liquid`, `docs/theme-architecture.md` y este changelog.
- Impacto: el cierre queda fuera del flujo, conserva su área táctil de 44 × 44 px y usa el preset del título para calcular su alineación con la primera línea. Se reserva únicamente espacio horizontal en título y precio, sin una fila ni padding vertical adicional. El ajuste se limita a `mobile_card_centered` hasta 749 px; la tarjeta conserva su centrado, límites, scroll interno, cierre y foco. Escritorio y Product Hotspots mantienen su presentación. No se agregan controles al editor ni se modifican datos administrados.

### Validación

- `AM_QA_NUMBERED_ONLY=1` en `node tests/am-commerce.test.mjs` aprobó 42 comprobaciones; `AM_QA_HOTSPOTS_ONLY=1` aprobó 13, sin escrituras de carrito ni excepciones de navegador. Cubren los cuatro extremos de la imagen a 320/390/749 px, contenido largo, marco de poca altura, redimensionado, cierre con X/Escape/toque exterior, foco, movimiento reducido, remontaje de editor, Quick Buy y escritorio a 750/1440 px.
- Una inspección temporal en Chromium midió 15 combinaciones de ancho y tipografía: títulos cortos y multilínea, encabezados de 12/14/24 px y párrafo de 18 px. El centro del icono coincide con el centro de la primera línea con menos de 0,01 px de diferencia; el contenido comienza en el borde superior de la tarjeta, el área táctil mide 44 × 44 px y no se superpone con el título. Las capturas de 390 px y la disposición RTL también se revisaron.
- El validador de Shopify aprobó el CSS y el snippet, con las cuatro advertencias de contexto `section`/`block` ya conocidas del snippet compartido. `shopify.cmd theme check --path . --output json` terminó sin errores y con las 31 advertencias existentes. `git diff --check` quedó limpio.
- No se publicó el theme ni se guardaron cambios en Theme Editor.

### Reversión

- Restaurar la fila de 44 px del cierre y retirar su preset tipográfico y la reserva horizontal recupera la distribución anterior. No hay migración de datos.

## 2026-11-18 — Eliminación del confeti de la barra del carrito

### Eliminado

- Objetivo: quitar por completo el confeti al alcanzar niveles, tanto en el drawer como en la página del carrito.
- Archivos: `assets/am--cart-progress.js` (eliminado), `assets/am--cart.css`, `snippets/am--cart-features.liquid`, `snippets/am--cart-progress.liquid`, `snippets/scripts.liquid`, `config/settings_schema.json`, los 20 `locales/*.schema.json`, `docs/theme-architecture.md` y este changelog.
- Impacto: se retiran el módulo, su carga e import map, los atributos exclusivos, las partículas, los keyframes y el checkbox del editor con sus traducciones. Los umbrales, los regalos, los mensajes, los colores configurables de los hitos y la transición de relleno conservan su funcionamiento. Se preservan los demás cambios pendientes y no se editan templates ni datos administrados por Shopify.

### Validación

- El validador de Shopify aprobó los 25 archivos de theme afectados. El schema global y los 20 locales de schema parsean correctamente; una revisión de 438 archivos confirmó que no quedan referencias al confeti en el código del theme y que el módulo fue eliminado.
- `shopify.cmd theme check --path . --output json` terminó sin errores y con las 31 advertencias ya documentadas. `git diff --check` quedó limpio.
- La suite de comercio aprobó los escenarios de umbrales, avance y retroceso, alineación, cantidades y descuentos de la barra en drawer y página. Después falló en `product card upsell sits above the drawer at 1280`; el mismo fallo se reprodujo aisladamente restaurando el CSS y el markup de la barra previos a esta eliminación, con el confeti desactivado en la fixture.
- `AM_QA_DENSITY_ONLY=1` en `node tests/am-commerce.test.mjs` aprobó 81 comprobaciones en Chromium, incluidos anchos de 320 a 1837 px y viewport de poca altura, sin escrituras de carrito ni excepciones de navegador. No se publicó el theme ni se guardaron cambios en Theme Editor.

### Reversión

- Restaurar el módulo, su carga, los atributos, los estilos y el checkbox con sus traducciones recupera el efecto. No hay migración de datos.

## 2026-11-15 — Tarjeta móvil centrada en la presentación numerada

### Corregido

- Objetivo: evitar que el marco de imagen recorte la tarjeta de un hotspot en mobile, y permitir cerrarla desde una X o tocando fuera.
- Archivos: `sections/am--numbered-slideshow.liquid`, `snippets/product-hotspot.liquid`, `assets/product-hotspot.js`, `assets/am--numbered-slideshow.css`, `tests/am-commerce.test.mjs`, `docs/theme-architecture.md` y este changelog.
- Impacto: hasta 749 px, la tarjeta de agotados o errores de Quick Buy se centra en ambos ejes de la imagen, con 10 px de margen. El ancho respeta el máximo existente y el alto disponible; el contenido largo se desplaza dentro de la tarjeta y la X conserva un área de 44 × 44 px. X y Escape devuelven el foco al punto; el toque exterior conserva el foco del destino. El control de pausa se oculta mientras la tarjeta está abierta para no tapar su contenido y reaparece al cerrarla, conservando la pausa manual. Redimensionado, cambio de diapositiva y desmontaje limpian el posicionamiento y los observadores. Los productos con stock siguen abriendo Quick Buy directamente. Escritorio y Product Hotspots mantienen su presentación. No se editaron schemas, locales, templates ni datos administrados.

### Validación

- `AM_QA_NUMBERED_ONLY=1` en `node tests/am-commerce.test.mjs` aprobó 42 comprobaciones en Chromium: cuatro extremos a 320/390/749 px, centrado, X, Escape, toque interior/exterior y foco, imagen de poca altura, texto largo, redimensionado, cambio de slide, remontaje de editor, movimiento reducido, pausa manual, escritorio a 750/1440 px, stock con una o varias variantes y fallos/ausencia del modal. No hubo escrituras de carrito ni excepciones de navegador.
- `AM_QA_HOTSPOTS_ONLY=1` aprobó las 13 comprobaciones de regresión del componente compartido. `node --check` aprobó el módulo y las pruebas; `git diff --check` quedó limpio.
- El preview real mostró la tarjeta completa y centrada a 320/390/749 px y la X la cerró. La captura a 390 px confirmó la foto del producto cargada y el control de pausa sin superposición, sin excepciones de navegador. Los eventos de editor se probaron mediante remontaje local; no se guardaron cambios en Theme Editor.
- El validador de Shopify aprobó los cuatro archivos de theme modificados; solo señaló las referencias existentes a `section` y `block` del snippet compartido. Theme Check inspeccionó 343 archivos sin errores y con las 31 advertencias preexistentes. La CLI volvió a terminar con su aserción interna de Node después del resumen.

### Reversión

- Quitar `mobile_card_centered: true` de la presentación numerada recupera la tarjeta anterior. El parámetro del snippet es opcional y nace desactivado; no hay migración de datos.

## 2026-11-02 — Centrado exclusivo para imágenes arriba del menú

### Corregido

- Objetivo: centrar imagen y texto únicamente cuando la posición activa es Arriba. Izquierda y Derecha alinean el conjunto y las líneas del texto al inicio del ítem, manteniendo el centrado vertical entre imagen y texto.
- Archivos: `blocks/_am--header-menu-image.liquid`, `tests/am-header-menu-images.test.mjs`, `docs/theme-architecture.md` y este changelog.
- Impacto: escritorio y móvil resuelven la alineación de forma independiente, incluidos drawer y barra móvil. Derecha compensa su dirección invertida con justificación al final del eje para conservar el anclaje al inicio del ítem. Se mantienen tamaños, separación, controles de submenús, asociaciones y atributos del editor; no hay settings nuevos ni cambios en datos administrados.

### Validación

- `node tests/am-header-menu-images.test.mjs` aprobó 127 comprobaciones locales en Chromium sin excepciones: alineación física lateral y centrado en Arriba dentro de las nueve combinaciones por dispositivo, contenedores de 240 px y texto de dos líneas en escritorio, drawer y barra móvil. Conserva las verificaciones de hidratación, overflow y controles nativos. No se probó un Theme Editor remoto.
- `shopify.cmd theme check --path . --output json` terminó sin errores y con las 30 advertencias preexistentes, sin observaciones sobre el bloque.
- El validador oficial de Shopify aprobó el bloque actualizado. `node --check` y `git diff --check` aprobaron; se conservaron los cambios pendientes anteriores.

### Reversión

- Restaurar la justificación y el centrado de texto comunes del bloque recupera el centrado de todas las posiciones sin modificar la configuración guardada.

## 2026-11-02 — Posición de imágenes del menú por dispositivo

### Añadido

- Objetivo: los bloques Imagen de ítem del menú permiten elegir Arriba, Izquierda o Derecha de forma independiente en escritorio y móvil mediante `position_desktop` y `position_mobile`.
- Archivos: `blocks/_am--header-menu-image.liquid`, los 20 `locales/*.schema.json`, `tests/am-header-menu-images.test.mjs`, `docs/theme-architecture.md` y este changelog.
- Impacto: Arriba conserva el diseño anterior y es el respaldo para bloques existentes sin los settings nuevos. Las posiciones laterales centran imagen y texto verticalmente, reutilizando la separación actual en el eje horizontal sin márgenes duplicados. El drawer y la barra móvil usan la posición móvil, incluso si el drawer sustituye al menú en una pantalla grande. Los controles de submenús y los atributos del editor conservan su ubicación y función. No cambian la asociación por nombre, los tamaños, los datos administrados ni la publicación del theme.
- Ambas posiciones forman parte de la clave del template para que los cambios aislados de posición se actualicen mediante la hidratación nativa, sin modificar el controlador JavaScript.

### Validación

- `node tests/am-header-menu-images.test.mjs` aprobó 118 comprobaciones locales en Chromium, sin excepciones de navegador: las nueve combinaciones por dispositivo, posición real y centrado, separación cero/máxima, tamaños de 16/120 px, medios SVG/PNG de distintas proporciones, drawer táctil de escritorio, barra móvil, controles de submenús, fallback de settings ausentes, overflow y cambios de posición mediante hidratación. Se conserva la cobertura previa de asociaciones y editor; se revisaron capturas de las posiciones laterales. No se probó un Theme Editor remoto.
- `shopify.cmd theme check --path . --output json` terminó sin errores y con las 30 advertencias preexistentes, sin observaciones sobre el bloque modificado.
- El validador oficial de Shopify aprobó los 21 archivos funcionales de esta ampliación. Los locales conservan todas las traducciones anteriores; `node --check` y `git diff --check` aprobaron.

### Reversión

- Elegir Arriba en ambos selectores recupera el diseño previo. Retirar los dos settings, sus atributos, estilos y participación en la clave del template elimina la capacidad sin migrar configuraciones guardadas.

## 2026-11-02 — Imágenes asociadas a ítems del header

### Añadido

- Objetivo: agregar desde Header un bloque Imagen de ítem del menú, con un único `image_picker` para imágenes/SVG y un nombre que se compara completo, ignorando mayúsculas y espacios en los extremos. La imagen queda arriba y centrada en escritorio, drawer y barra móvil opcional. Cada bloque permite tamaños de 16–120 px por dispositivo (48/32 px iniciales) y separación de 0–32 px (6 px iniciales), sin recortar ni deformar el medio.
- Archivos: nuevos `blocks/_am--header-menu-image.liquid`, `assets/am--header-menu-images.js` y `tests/am-header-menu-images.test.mjs`; integración en `sections/header.liquid`, `blocks/_header-menu.liquid` y `snippets/header-drawer.liquid`; los 51 locales, guía técnica y este changelog.
- Impacto: solo se decoran ítems de primer nivel; los enlaces y controles originales conservan su interacción y atributos accesibles. Los ítems trasladados a Más conservan su imagen. El primer bloque válido por orden gana una coincidencia repetida y un nombre repetido en el menú recibe la imagen en todas sus apariciones. Los bloques incompletos, sin coincidencia o duplicados muestran una ayuda seleccionable solo en el editor. No se modifican templates, section groups ni ajustes guardados, y no se publica el theme.
- La sincronización es idempotente y conserva nodos sin cambios; responde a edición, eliminación, reordenación, hidratación y reemplazos del header. El ID de cada template incluye su configuración para que el morph nativo pueda reemplazarlo al cambiar imagen o tamaño. Se reutilizan el evento `reflow` con su contrato `detail: {}` y el recálculo de alturas. La selección del editor permite revelar el bloque dentro del drawer o Más.

### Validación

- `node tests/am-header-menu-images.test.mjs` aprobó 44 comprobaciones con Liquid, estilos y módulos reales en Chromium: SVG/PNG, coincidencias exactas, prioridad de duplicados, nombres repetidos, ayudas del editor, conservación de nodos, cambios de viewport, dimensiones extremas, drawer plano/acordeón/tres niveles, foco de teclado, overflow, selección, hidratación nativa y recargas. Las capturas de escritorio y drawer se revisaron; no hubo excepciones de navegador. Son fixtures locales; no se accedió a una tienda ni se probó el Theme Editor remoto.
- Los 51 locales se parsearon como JSON con comentarios y se comprobaron los settings y defaults del bloque. `node --check` aprobó el módulo y la suite; `git diff --check` no reportó problemas.
- `shopify.cmd theme check --path . --output json` terminó con código 0, sin errores y con 30 advertencias en archivos ajenos a este cambio.
- El validador oficial de Shopify aprobó los 56 archivos funcionales modificados o añadidos, incluidos los 51 locales.

### Reversión

- Retirar el bloque, su controlador, los marcadores de etiquetas y la integración del schema/render del header elimina la capacidad sin migrar datos guardados. Las asociaciones se administran desde el Theme Editor; quitar todos los bloques restaura la navegación sin imágenes.

## 2026-11-01 — Diseño y ajuste de fondo móvil de secciones genéricas

### Añadido

- Objetivo: configurar Dirección, Alineación, Posición y Separación de forma independiente en móvil para Cita Destacada y los demás presets del componente compartido. El grupo Diseño móvil incorpora `custom_mobile_layout`, falso inicialmente, dirección propia y controles de alineación/posición según el eje, incluidos Espacio entre en filas/columnas. Sus valores iniciales son Vertical, Izquierda, Arriba y 16 px; la separación permite 0–100 px y conserva el escalado nativo.
- Archivos: `sections/section.liquid`, `sections/_blocks.liquid`, `snippets/section.liquid`, `snippets/background-media.liquid`, los 20 `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: hasta 749 px, la personalización activa reemplaza `vertical_on_mobile` y adapta las dimensiones/flexión de los hijos directos al eje elegido; el contenido interno de grupos anidados conserva su propio diseño. Desactivarla recupera el comportamiento anterior y desde 750 px se mantienen los ajustes de escritorio. La altura móvil permanece independiente. Ambos schemas llegan a 40 settings funcionales, sin advertencias nuevas de cantidad.
- Objetivo: elegir Heredar escritorio, Cubrir o Ajustar bajo Multimedia en móvil cuando el fondo es Imagen. `background_image_position_mobile` hereda inicialmente y se transmite como parámetro opcional al snippet de fondo; la elección móvil se aplica también a la imagen de respaldo y al placeholder. Los otros consumidores conservan su presentación al omitir el parámetro y los videos mantienen su comportamiento. Se reutilizan las traducciones de diseño; Heredar escritorio tiene español e inglés propios y respaldo inglés en los demás locales. Sin JavaScript adicional ni cambios en presets, templates o configuraciones guardadas; se preservan los cambios de altura preparados anteriormente.

### Validación

- Chromium local con Liquid y CSS reales aprobó 2.225 comprobaciones sin excepciones: ambos schemas, defaults y visibilidad de controles, preservación de settings/presets/traducciones, seis alturas y fronteras 749/750 px, filas/columnas con todas las alineaciones/posiciones a 390/749/750/1440 px, gap 0/16/60/100 y su escalado, contenido largo y altura móvil independiente. Se comprobaron grupos con dimensiones fit/fill/custom, preservación del diseño de grupos anidados y sus fondos, las combinaciones de Cubrir/Ajustar/Heredar con ambas imágenes, una sola o ninguna, desactivación equivalente al renderer previo, aislamiento/reordenación de instancias y cambio de viewport. Se revisaron capturas de móvil/escritorio. La regresión de altura independiente aprobó además 541 comprobaciones. Todo el QA se ejecutó desde archivos temporales con respuestas locales, sin acceder a una tienda remota.
- `shopify.cmd theme check --path . --output json` terminó con cero errores y las 30 advertencias preexistentes, sin diagnósticos en los cuatro Liquid modificados. Los schemas JSON y los 20 locales JSONC validaron; `git diff --check` aprobado. El validador adicional de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Theme Check cubrió Liquid y schemas.
- El guardado, selección, configuración y reordenación en Theme Editor real siguen pendientes: `shopify.cmd theme info --json` vuelve a fallar con EPERM al acceder a la configuración local de la CLI. No se publicó el theme.

### Reversión

- Desactivar Personalizar diseño móvil y elegir Heredar escritorio recupera la presentación anterior, conservando la altura móvil independiente. Retirar los ocho settings nuevos, las variables/estilos de diseño, el parámetro/clases de ajuste móvil y la etiqueta de herencia elimina esta capacidad sin migrar datos administrados.

## 2026-11-01 — Altura móvil de Cita Destacada y secciones genéricas

### Añadido

- Objetivo: configurar una altura móvil independiente en Cita Destacada y los demás presets del componente genérico compartido. Ambos schemas incorporan `custom_mobile_height`, desactivado por defecto, el selector `section_height_mobile` con los seis modos nativos y un rango `section_height_custom_mobile` de 0–100%, paso 1 y valor inicial 50%.
- Archivos: `sections/section.liquid`, `sections/_blocks.liquid`, `snippets/section.liquid`, los 20 `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: al activar Personalizar altura móvil aparece el selector, inicialmente Mediana; el rango solo aparece para Personalizada. Hasta 749 px se aplica el mínimo móvil y desde 750 px se conserva escritorio. Automática elimina el mínimo heredado, los tamaños pequeños/medianos/grandes reutilizan los tokens responsive y Pantalla completa/Personalizada usan `svh`. El contenido puede ampliar la sección y conserva la compensación del header transparente. Se reutilizan traducciones existentes; la nueva etiqueta tiene español e inglés propios y respaldo inglés en los demás locales. Sin JavaScript adicional, cambios de presets ni modificaciones de templates o configuraciones guardadas.

### Validación

- Chromium local con Liquid y estilos reales aprobó 519 comprobaciones: schemas y referencias, conservación exacta de settings/presets/traducciones anteriores, visibilidad condicional evaluada con Liquid, seis alturas a 390/749/750/1440 px, extremos 0/50/100%, contenido largo, fondo móvil, Cover/Fit, overlay, header transparente y ausencia de overflow. La desactivación coincide con el renderer anterior; dos instancias conservan sus alturas después de reordenar el DOM y el cambio de viewport aplica el ajuste correspondiente. Se revisaron capturas de móvil/escritorio y no hubo excepciones de navegador. El QA temporal no añade archivos al repositorio ni accede a una tienda remota.
- `shopify.cmd theme check --path . --output json` terminó con cero errores y las 30 advertencias preexistentes, sin diagnósticos en los archivos modificados. El validador adicional de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Theme Check cubrió Liquid y schemas. `git diff --check` aprobado.
- El guardado, selección, reordenación y actualización en Theme Editor real siguen pendientes: `shopify.cmd theme info --json` falla con EPERM al acceder a la configuración local de la CLI. No se publicó el theme.

### Reversión

- Desactivar Personalizar altura móvil recupera la presentación anterior. Retirar los tres settings, sus variables/clase/estilos y la nueva etiqueta elimina la capacidad sin migrar datos administrados.

## 2026-11-01 — Fondo móvil de Cita Destacada y secciones genéricas

### Añadido

- Objetivo: permitir una imagen de fondo móvil en Cita Destacada y los demás presets de la sección compartida. Los schemas genéricos incorporan `background_image_mobile`, opcional y visible bajo Multimedia en móvil únicamente con fondo de tipo Imagen.
- Archivos: `sections/section.liquid`, `sections/_blocks.liquid`, `snippets/section.liquid`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: el wrapper transmite la imagen al componente `background-media` existente. Hasta 749 px se usa la móvil, con respaldo en la de escritorio; desde 750 px se usa la de escritorio. Si solo hay una imagen móvil, sirve de respaldo en todos los tamaños. Sin imágenes se conserva el placeholder. Se mantienen Cover/Fit, capas de color, contenido y presets anteriores. Se reutilizan traducciones existentes, sin JavaScript/CSS adicional ni cambios en templates o configuraciones guardadas.

### Validación

- Ambos schemas se parsearon como JSON y validaron IDs únicos, selector sin default, visibilidad condicional y transmisión explícita del setting. La comparación con Git confirmó que todos los ajustes y presets anteriores permanecen iguales. Las etiquetas existen en los 20 locales de schema.
- Chromium local con Liquid y estilos reales aprobó 271 comprobaciones: 64 combinaciones de ambos schemas, cuatro estados de imagen, Cover/Fit y anchos de 390/749/750/1440 px. Las cargas iniciales solicitaron únicamente la imagen seleccionada. Se verificaron cambios de viewport, modos Video/Ninguno, contenido/overlay, ausencia de overflow y recargas simuladas del editor al seleccionar, cambiar o retirar la imagen móvil. Las capturas de móvil/escritorio se revisaron y no hubo excepciones de navegador.
- `shopify.cmd theme check --path . --output json` terminó sin errores y con 30 advertencias en archivos ajenos al cambio; los tres archivos Liquid modificados no reportaron diagnósticos. El validador de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Theme Check cubrió Liquid y schemas. `git diff --check` aprobado.
- No se pudo verificar el guardado y los controles en Theme Editor real: `shopify theme info --json` falla por EPERM al acceder a su configuración local. Las imágenes y respuestas del QA son locales; no se publicó el theme.

### Reversión

- Vaciar el selector móvil recupera el fondo de escritorio. Retirar los dos selectores, sus headers y el parámetro del wrapper elimina la capacidad sin migrar datos.

## 2026-10-31 — Borde condicional de regalos en el drawer

### Corregido

- Objetivo: ocultar el borde superior de «Convertir en regalo» en el drawer cuando no hay descuentos de orden aplicados. `cart-actions--without-top-border` se agrega únicamente si `is_drawer` es verdadero, hay contenido de regalos y `cart.cart_level_discount_applications` está vacío.
- Archivos: `snippets/cart-summary.liquid`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: los descuentos de orden por código o automáticos conservan el separador bajo el subtotal; los descuentos exclusivos de producto no lo activan. Cada render AJAX actualiza la condición. Se conservan el borde inferior, los separadores internos, la página de carrito y el drawer sin regalos. Sin JavaScript adicional ni cambios de settings, traducciones o JSON administrados.

### Validación

- Chromium local con Liquid y assets reales aprobó 59 comprobaciones a 390/1440 px, sin excepciones de navegador: ausencia de descuentos, descuentos de orden por código/automáticos, descuento exclusivo de producto, regalos abiertos/cerrados, nota general y descuentos visibles, página de carrito y drawer sin regalos. Aplicar y quitar el código mediante los controles reales completó cuatro escrituras de carrito locales y actualizó el borde sin recargar. Se revisaron las cuatro capturas con/sin descuento en ambos anchos. No se accedió a una tienda remota.
- `shopify.cmd theme check --path . --output json` terminó sin errores y con las 29 advertencias preexistentes. El validador de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Theme Check cubrió Liquid. `git diff --check` aprobado.

### Reversión

- Retirar la clase condicional y su regla `border-block-start: 0` restaura el borde superior permanente; no hay migraciones.

## 2026-10-31 — Textos de regalos y ajuste de imágenes de Quick Buy

### Añadido

- Objetivo: personalizar la etiqueta de cada regalo y su comunicación de gratuidad en drawer y página. Cada nivel agrega `am_progress_1_gift_label`, `am_progress_2_gift_label` o `am_progress_3_gift_label`; `am_progress_gift_free_text` comparte el texto «GRATIS». Los campos vacíos usan traducciones y las líneas sin un nivel reconocible conservan «Regalo». Un producto repetido admite etiquetas distintas según su marca.
- El precio unitario actual del regalo aparece tachado junto al texto configurado. El nuevo checkbox `am_progress_gift_only_free`, desactivado por defecto, omite la fila del precio unitario y reemplaza el importe de la derecha únicamente por ese texto. Los textos se escapan y admiten saltos de línea visuales sin desbordar. No cambian precios reales, cantidades, elegibilidad ni reconciliación.
- Archivos: `config/settings_schema.json`, `snippets/cart-products.liquid`, los 51 locales, `tests/am-commerce.test.mjs`, `docs/cart-tier-gifts.md`, guía técnica y este changelog. Se preservaron los cambios pendientes de estilos del drawer y upsell; sin cambios en datos administrados, productos o publicación.

### Corregido

- Objetivo: llenar el marco principal de Quick Buy sin espacios internos arriba y abajo. Desde 750 px, con la galería de miniaturas activa, `snippets/quick-add-modal-styles.liquid` aplica dimensiones completas y `object-fit: cover` exclusivamente a la imagen principal, con recorte proporcional y su punto focal. Conserva miniaturas, navegación, selección de variantes, videos/modelos y el comportamiento móvil y de PDP.

### Validación

- El subset de tiers aprobó 70 comprobaciones en Chromium con Liquid/assets reales: etiquetas por nivel, producto repetido, textos especiales escapados, precio cero tachado incluso con compare-at, texto compartido, ambos modos a 390/1440 px en drawer/página, textos largos, defaults vacíos y conservación de productos normales. Incluye las regresiones previas de regalos y recuperación del carrito.
- El subset de galería aprobó 50 comprobaciones, sin escrituras de carrito: imágenes a marco completo con origen grilla/carrusel a 750/1024/1440 px y viewport de 1024×420, miniaturas, teclado, variantes, reapertura y regresiones de videos, previews de modelos, móvil, hotspots, upsell y PDP. Se revisaron capturas de ambos modos de regalos y de Quick Buy.
- Theme Check terminó con cero errores y las 30 advertencias preexistentes. Sintaxis de la suite y JSON/settings/locales validados; no se modificaron los módulos de carrito. Sin preview autenticado ni publicación; la persistencia en Theme Editor real sigue pendiente.

### Reversión

- Desactivar el checkbox recupera los importes numéricos; vaciar los textos restaura las traducciones predeterminadas. Retirar las reglas específicas de la imagen principal recupera el ajuste contenido de Quick Buy. No requiere migraciones.

## 2026-10-31 — Regalos automáticos por nivel del carrito

### Añadido

- Objetivo: convertir opcionalmente los niveles de beneficios en regalos automáticos acumulables, con una unidad por nivel y retiro al perder su umbral, conservando el total con descuentos y servicios pagos. Los pickers globales `am_progress_1_product`, `am_progress_2_product` y `am_progress_3_product` empiezan vacíos. Un nivel sin producto conserva su comunicación anterior de envío, descuento u otro beneficio.
- Los productos elegidos quedan reservados por ID incluso con el nivel desactivado. Requieren una sola variante gratuita, disponible y con reglas que permitan una unidad, distinta de los servicios pagos. Cada línea usa `_am_tier_gift: 1|2|3`; repetir un producto en dos niveles crea líneas independientes. El editor muestra ayuda para configuraciones incompatibles y se actualiza la explicación de los beneficios en los 20 locales de schema.
- Drawer y página muestran regalos sin enlaces, selector de cantidad ni papelera. Se omiten las acciones de compra desde Liquid en Buy buttons, ATC compartido, barra fija, Quick Add/Quick Buy, hotspots, slideshow, upsell y Quick Order, independientemente del template o `?view=...`. Los productos normales, incluidos otros gratuitos, mantienen su flujo.
- El módulo de reglas se integra a la cola existente para serializar altas, cantidades, descuentos y servicios. La configuración JSON se actualiza con las secciones y tiene respaldo global para el modo Página sin un carrito montado. La reconciliación usa claves actuales, comprueba precio/disponibilidad por Ajax antes del alta, confirma respuestas inciertas, corrige cantidades/duplicados/copias sin marca y limpia regalos y servicios al retirar el último producto normal. Las secciones publicadas corresponden al estado final, incluidas las altas causadas por servicios pagos.
- Pagar verifica el carrito antes de continuar. Un regalo rechazado o no disponible no bloquea la compra normal; un carrito que no puede verificarse conserva el bloqueo existente y permite reintentar sin un bucle de consultas. Se preservan apertura, scroll, foco y anuncios; el feedback vive en el resumen compartido, también cuando los servicios están desactivados.
- Archivos: nuevos `assets/am--tier-gifts.js`, `snippets/am--is-tier-gift-product.liquid`, `snippets/am--tier-gift-config.liquid`, `tests/am-tier-gifts.test.mjs` y `docs/cart-tier-gifts.md`; integración en los controladores de regalos/carrito/Product Form/descuentos/Quick Order, listado/resumen/servicios/upsell/scripts del carrito, componentes compartidos de compra, secciones de producto y Quick Order, schema global, los 51 locales, suite de comercio, guía técnica y este changelog.
- Alcance: gestión exclusivamente en el theme, sin Functions ni modificaciones del checkout. Las propiedades privadas son identificación, no autorización; solicitudes directas, JavaScript desactivado y recorridos que saltan el carrito pueden eludirla. El procedimiento documenta productos Unlisted, publicación solo en Online Store, límites de Basic y necesidad de validación de Shopify para imponer reglas del lado servidor. Sin cambios en settings guardados, templates, section groups, mercados, productos, pedidos ni publicación del theme.

### Validación

- `node tests/am-tier-gifts.test.mjs` aprobó 17 escenarios de fronteras, acumulación, moneda, reserva con niveles desactivados, servicios, productos gratuitos normales, marcas, duplicados, cantidades, precio, variantes, respuestas perdidas, stock, consultas fallidas y prevención de oscilaciones con descuentos.
- `AM_QA_TIERS_ONLY=1 node tests/am-commerce.test.mjs` aprobó 39 comprobaciones en Chromium con Liquid/assets reales y respuestas de tienda locales: drawer/página a 390/1440 px, regalos repetidos, manipulación de líneas, servicios, descuentos, moneda, desactivación, ayuda del editor, guards Liquid/JS, ambos templates de producto, preflight de checkout y recuperación de un carrito ilegible sin reintentos continuos. Se revisaron capturas móviles y de escritorio de las líneas bloqueadas.
- La suite completa final `node tests/am-commerce.test.mjs` aprobó 545 comprobaciones y 61 escrituras locales, sin excepciones de navegador. El subset de upsell aprobó además 106 comprobaciones. Las pruebas esperan las cards después de una recarga y el fin de animaciones antes de reabrir el drawer; se preservaron las regresiones de servicios, mensajes, foco, scroll, Quick Buy, carruseles y hotspots.
- Theme Check terminó con cero errores y las 30 advertencias preexistentes. Sintaxis JavaScript, los 51 locales JSON/JSONC, IDs únicos, compatibilidad de los 165 settings previos y `git diff --check` aprobados. El validador adicional de la skill no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Shopify CLI cubrió Liquid y schemas.
- No se verificaron guardado de pickers ni checkout reales: `shopify theme info --json` falló por EPERM al acceder a su configuración local. Queda pendiente el QA de tienda con productos reales y repetir checkout al migrar de Development a Basic. Las pruebas no crearon productos ni pedidos ni modificaron un carrito remoto.

### Reversión

- Desactivar la barra o los niveles retira sus regalos cuando el carrito vuelve a reconciliarse; vaciar todos los pickers libera la reserva de los productos. Retirar el código deja de gestionar líneas ya existentes, cuyas propiedades persisten en Shopify: desactivar y limpiar antes de esa reversión. No requiere migrar datos administrados.

## 2026-10-31 — Ancho del drawer y miniaturas de Quick Buy

### Añadido

- Objetivo: configurar el ancho del carrito y navegar los medios de Quick Buy desde el editor. `am_drawer_width`, en Carrito > Drawer, permite 30–50 rem con paso de 1 y valor inicial de 30 rem, desde 750 px y limitado a 95vw. Usa una variable exclusiva del diálogo; móvil conserva su ancho completo y `--sidebar-width` permanece intacta.
- `am_quick_buy_show_thumbnails`, en Tarjetas de producto y activado inicialmente, muestra desde 750 px un medio principal contenido en la altura disponible y una fila horizontal de miniaturas debajo. Reutiliza los medios ordenados/filtrados y el slideshow nativo, responde a variantes y reinicia la galería al reabrir. Funciona desde cards, hotspots y upsell aunque los botones globales de Quick Add estén desactivados. Sin medios conserva los detalles y con uno solo omite controles; desactivarlo recupera el apilado anterior. Móvil conserva su presentación compacta.
- Las miniaturas se preparan en un template inerte, sin descargar sus imágenes en la PDP. Solo se adapta la copia del modal, retirando grilla duplicada y zoom. Las slides inactivas quedan `inert`; videos/modelos usan sus componentes nativos y se pausan al cambiar de medio o cerrar. Se corrige el escape del HTML de `image_tag` en los controles compartidos para mostrar imágenes reales en lugar de texto.
- La fuente mantiene el setting existente `cart_price_font`, compartido por importes de línea y totales de drawer/página. El precio unitario debajo del nombre conserva su fuente. Se añaden etiquetas y ayudas en los 20 locales de schema, con español/inglés propios y respaldo inglés para los demás idiomas.
- Archivos: `config/settings_schema.json`, `snippets/header-actions.liquid`, `snippets/quick-add-modal.liquid`, `snippets/quick-add-modal-styles.liquid`, `snippets/product-media-gallery-content.liquid`, `snippets/slideshow-controls.liquid`, `assets/quick-add.js`, `assets/media-gallery.js`, los 20 `locales/*.schema.json`, `tests/am-commerce.test.mjs`, guía técnica y este changelog. Sin cambios en settings guardados, templates, section groups, mercados ni datos comerciales; sin publicación.

### Validación

- `node tests/am-commerce.test.mjs` aprobó 507 comprobaciones y 37 escrituras locales, sin excepciones de navegador. Incluye los anchos 30/40/50 rem a 749/750/1024/1440 px en carrito vacío/lleno, grilla/carrusel de origen, clic/teclado, variantes, reapertura, fila larga, cero/uno/varios medios, desactivación, móvil, templates inertes, hotspots y upsell. Un video WebM generado localmente verificó reproducción y pausa; el modelo conservó su preview y template nativos. Las capturas revisadas incluyen el modal en un viewport de 1024×420 px. Se conservan las regresiones de regalos, beneficios, foco, scroll, descuentos, cantidades y carruseles.
- Theme Check terminó con cero errores y las 30 advertencias preexistentes. Los 21 JSON/JSONC y sus contratos validaron, conservando todos los settings y traducciones anteriores; sintaxis JavaScript y `git diff --check` aprobados. El validador adicional de la skill no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Shopify CLI cubrió Liquid y schemas.
- No se verificó guardado en Theme Editor real: `shopify theme info --json` encontró EPERM al acceder a la configuración local de la CLI. El visor 3D real y Safari/iOS físicos quedan pendientes; las respuestas de tienda y el video de QA fueron locales.

### Reversión

- Seleccionar 30 rem y desactivar las miniaturas recupera la presentación anterior del drawer y Quick Buy. Retirar los settings y su integración elimina la capacidad sin migraciones; la corrección del HTML de miniaturas es independiente y puede conservarse.

## 2026-10-31 — Upsell y beneficios en el drawer vacío

### Añadido

- Objetivo: ofrecer recomendaciones y mostrar los beneficios pendientes antes de agregar el primer producto. El drawer conserva título/cierre y barra arriba, seguidos del mensaje vacío y el upsell dentro del viewport desplazable. No muestra resumen ni checkout hasta tener productos; mantiene colores, colección, orden, controles, Quick Buy y activaciones existentes.
- El nuevo checkbox `am_drawer_hide_continue_shopping`, en Carrito > Drawer, oculta Seguir comprando por defecto. Desactivarlo recupera el botón con su enlace configurado. La etiqueta se incorpora a los 20 locales de schema, en español/inglés y con respaldo inglés en los demás idiomas. La página conserva su botón y no incorpora upsell ni progreso vacío.
- La barra vacía parte de cero, sin niveles completados y con el importe completo del primer beneficio pendiente, manteniendo las validaciones de moneda y umbrales. Quitar la última línea del drawer espera la respuesta confirmada y no inserta un template optimista con datos anteriores; la página mantiene su flujo. Header y referencia accesible son estables en las transiciones AJAX.
- Archivos: `snippets/header-actions.liquid`, `snippets/cart-products.liquid`, `snippets/am--cart-upsell.liquid`, `snippets/am--cart-progress.liquid`, `assets/am--cart.css`, `assets/component-cart-items.js`, `config/settings_schema.json`, los 20 locales de schema, `tests/am-commerce.test.mjs`, guía técnica y este changelog. Sin cambios en templates, section groups, settings guardados, mercados o productos; sin publicación.

### Validación

- `AM_QA_EMPTY_ONLY=1 node tests/am-commerce.test.mjs` aprobó 48 comprobaciones y cinco escrituras locales con Liquid/assets reales en Chromium: carga diferida, seis anchos de 320 a 1837 px y viewport de 390×420, orden, geometría, progreso cero, ambos valores del checkbox, moneda/niveles inválidos, desactivación, candidatos/errores/reintento, scroll/foco, aislamiento de página y transiciones con Agregar/Quick Buy/eliminación/cierre durante solicitud. Se revisaron capturas del drawer vacío en móvil, escritorio y viewport bajo.
- El subset de regresión `AM_QA_UPSELL_ONLY=1 node tests/am-commerce.test.mjs` aprobó 106 comprobaciones y siete escrituras locales. La suite espera el documento nuevo al navegar y un periodo sin scroll antes de probar el bucle después de swipe, evitando interactuar con el documento saliente o con la inercia del gesto; no se modificó el carrusel.
- La suite completa final `node tests/am-commerce.test.mjs` aprobó 442 comprobaciones y 37 escrituras locales, sin excepciones de navegador, incluidas las regresiones de regalos, descuentos, progreso, cantidades, Quick Buy, upsell, carrusel y hotspots. Sintaxis JavaScript y `git diff --check` aprobados.
- Theme Check terminó con cero errores y las 30 advertencias preexistentes. Los 21 JSON/JSONC modificados validaron y conservaron todas las traducciones anteriores. El validador adicional de la skill no pudo iniciar por `@shopify/theme-check-common` ausente. No se verificó guardado en Theme Editor real: `shopify theme info --json` encontró EPERM en la configuración local de la CLI.

### Reversión

- Desactivar el nuevo checkbox restaura Seguir comprando en el drawer vacío. Revertir el render compartido, sus estilos y las condiciones de upsell/progreso recupera el estado vacío anterior; restaurar el template optimista y retirar el guard de la última línea devuelve la transición anterior. No requiere migraciones.

## 2026-10-31 — Nota compacta y bucle del upsell

### Modificado

- Objetivo: homogeneizar a 4 px la separación de título, De, Para, Mensaje, precio y acciones de la nota personalizada, exclusivamente en drawer. Se neutralizan los márgenes acumulados y se ocultan contenedores de propiedades vacíos; precio y acciones mantienen su ubicación. Los otros productos, servicios y la página conservan su presentación.
- Ver más/Ver menos, Editar y papelera usan una altura visual de línea y zonas interactivas extendidas de 44 px, sin inflar los espacios alrededor del precio. La última nota conserva 12 px al final para impedir que el footer recorte esas zonas. Se mantienen alineación, ellipsis, etiquetas y foco.
- El mensaje solo se recorta durante la transición. En reposo permite sus áreas táctiles extendidas, mientras el texto plegado conserva su propio recorte. Si aparece el scrollbar al expandir, se recalcula el destino y se anima desde la altura actual durante el tiempo restante de los 250 ms; se conservan inversión, movimiento reducido y estado AJAX.
- El upsell activa el bucle nativo en ambos sentidos con más de un candidato: Siguiente desde el final vuelve al primero y Anterior desde el inicio vuelve al último. Mantiene 1,2 cards, swipe y navegación manual; una sola card ocupa el ancho completo sin flechas ni bucle. No se agregan settings, traducciones o propiedades; no se publica el theme.
- Archivos: `assets/am--cart.css`, `assets/am--cart-message.js`, `sections/am--cart-upsell.liquid`, `tests/am-commerce.test.mjs`, guía técnica y este changelog.

### Validación

- Pruebas de separación por geometría en mensajes cortos, largos, multilínea y sin espacios; apertura/cierre reversible, recorte temporal, toque real fuera de la fila visual y conservación de la página. Navegación del upsell con dos y ocho productos a 390/1440 px, ambos extremos, teclado, clics consecutivos, movimiento reducido y AJAX; regresiones responsive de 320 a 1837 px.
- `node tests/am-commerce.test.mjs` aprobó 396 comprobaciones y 32 escrituras locales, sin excepciones de navegador. Se revisó la captura móvil de la nota compacta; el hit testing también comprobó ambos extremos de las zonas de mensaje, edición y papelera junto al footer.
- Sintaxis JavaScript, Liquid/schema mediante Theme Check y `git diff --check` aprobados. Theme Check conserva cero errores y 30 advertencias preexistentes. El validador adicional de la skill no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Shopify CLI cubrió la validación del theme. No se verificó guardado en Theme Editor real.

### Reversión

- Retirar los estilos exclusivos de la nota y restaurar el viewport de mensaje devuelve la densidad anterior. Pasar `infinite: false` en el upsell restablece los límites de navegación. No requiere migraciones.

## 2026-10-31 — Confirmación de regalos sin texto visible en drawer

### Corregido

- Objetivo: retirar del drawer el texto persistente «Actualizamos tu carrito» después de modificar regalos. `feedback()` aplica la utilidad existente `visually-hidden` exclusivamente a confirmaciones exitosas dentro de `cart-drawer-component`; conserva el anuncio accesible sin reservar espacio en el footer. Cubre agregar, editar, eliminar y recuperar operaciones confirmadas tras respuestas inciertas.
- Los errores siguen visibles con `role="alert"`; una operación posterior limpia su mensaje y estilos. Limpiar feedback vacía y oculta el contenedor y retira la clase de ocultación visual. La página de carrito mantiene sus confirmaciones visibles. No se agregaron settings, traducciones ni cambios en propiedades del carrito; no se publicó el theme.
- Archivos: `assets/am--cart-gifts.js`, `tests/am-commerce.test.mjs`, `docs/theme-architecture.md` y este changelog.

### Validación

- Pruebas ampliadas para confirmaciones accesibles sin espacio en el footer a 390/1440 px, altas/edición/bajas, limpieza al iniciar otra operación, errores visibles, reintento exitoso, respuestas recuperadas y conservación del mensaje visible en la página.
- `node tests/am-commerce.test.mjs` aprobó 359 comprobaciones y 32 escrituras locales, sin excepciones de navegador. Incluye las regresiones previas de notas, scroll, upsell, progreso, carrusel y hotspots.
- Sintaxis JavaScript y `git diff --check` aprobados. Theme Check: cero errores y las 30 advertencias preexistentes. El validador adicional de la skill no pudo iniciar por `@shopify/theme-check-common` ausente; Shopify CLI validó el theme completo.

### Reversión

- Retirar el toggle de `visually-hidden` en `feedback()` restaura las confirmaciones visibles del drawer. No requiere migraciones.

## 2026-10-31 — Distribución y acciones de la nota del drawer

### Corregido

- Objetivo: presentar `Mensaje: texto… Ver más` en una sola fila al plegar, con espacio reservado para el control y un único ellipsis. Al expandir, Mensaje permanece junto al comienzo y Ver menos sigue al final del texto cuando entra; se conservan saltos de línea, transición reversible de 250 ms y movimiento reducido. La medición incluye ahora el control inline y mantiene la expansión al actualizar cantidades, reiniciándola al editar el mensaje.
- Solo en drawer, De/Para/Mensaje reciben un espacio visible después de los dos puntos y peso 600 exclusivamente en sus etiquetas. Editar mensaje se muestra una única vez, antes de la papelera en la fila de controles, y se retira del acordeón de regalos. Las restricciones de eliminación permanecen intactas. Editar y Ver más/Ver menos usan cursor pointer y acentúan el subrayado al hover/foco visible, conservando áreas táctiles e indicador de foco.
- Archivos: nuevo `snippets/am--gift-edit-button.liquid` para compartir la etiqueta y el contrato de edición; cambios en `snippets/am--gift-line-details.liquid`, `snippets/cart-products.liquid`, `snippets/am--cart-gifts.liquid`, `assets/am--cart-message.js`, `assets/am--cart.css`, `tests/am-commerce.test.mjs`, guía técnica y este changelog.
- Compatibilidad: la página conserva mensaje completo y sus acciones de edición anteriores. Se reutilizan `is_drawer`, etiquetas administrables y `data-am-gift-edit`; no se agregan settings ni traducciones. Scroll y upsell conservan su comportamiento. Sin cambios en JSON administrados o propiedades guardadas; sin publicación del theme.

### Validación

- El subset `AM_QA_DETAILS_ONLY=1 node tests/am-commerce.test.mjs` aprobó 48 comprobaciones con Liquid/assets reales en Chromium: geometría de etiquetas/texto/control, único ellipsis, pesos y espacios, mensaje corto/largo/multilínea/sin espacios, Ver menos inline, animación reversible, teclado, foco, hover, AJAX, restricciones de papelera y aislamiento de página; conserva las regresiones de scroll y colores. Se revisaron capturas móviles de nota abierta/cerrada.
- La suite completa `node tests/am-commerce.test.mjs` aprobó 349 comprobaciones y 32 escrituras locales, sin excepciones de navegador, incluidas edición/eliminación de nota y regresiones de progreso, upsell, carrusel y hotspots. La comprobación de reset de hotspots ahora despacha y comprueba la selección en la misma evaluación para impedir que un nuevo hover entre ambas altere su resultado; el componente no cambió.
- Sintaxis de los ocho scripts pendientes, 52 JSON/JSONC y 144 schemas Liquid aprobados; los valores anteriores de los 51 locales se conservaron. `git diff --check` aprobado y JSON administrados intactos.
- Theme Check: cero errores y 30 advertencias preexistentes. El validador adicional de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Shopify CLI validó Liquid y el theme completo. No se verificó guardado en Theme Editor real.

### Reversión

- Restaurar los snippets del detalle/listado/acordeón, el componente de mensaje y sus estilos devuelve la distribución anterior. No requiere migraciones ni cambios en propiedades de línea.

## 2026-10-30 — Mensajes plegables, scroll del drawer y colores de upsell

### Añadido

- Objetivo: reducir el espacio de la nota personalizada y facilitar el acceso al final de los productos sin cambiar la página de carrito. El drawer muestra el mensaje en una línea con ellipsis y Ver más/Ver menos solo cuando hace falta. La transición de altura dura 250 ms, admite inversión y respeta movimiento reducido; mantiene saltos de línea al expandir y nunca cambia las propiedades guardadas. Cantidades conservan el estado y editar el mensaje lo reinicia.
- El nuevo botón flotante con chevrón aparece cuando quedan más de 2 px por desplazar en el body, baja suavemente hasta el final y se oculta al llegar. Está fuera de la máscara del viewport, conserva header/footer y funciona con o sin upsell. Responde a scroll, redimensionado, expansión de notas y actualizaciones AJAX; movimiento reducido evita la animación. Si se oculta estando enfocado, devuelve el foco al viewport sin mover la página.
- Cuatro selectores en Carrito > Drawer permiten elegir fondo/texto de cards y fondo/texto de Agregar. Los valores vacíos preservan la apariencia existente y los explícitos se mantienen en hover/foco. Las actualizaciones de color conservan productos y scroll; encabezado, flechas y Quick Buy mantienen sus colores.
- Archivos: nuevo `assets/am--cart-message.js`; integración en `assets/am--cart-gifts.js`, `assets/cart-drawer.js`, `assets/am--cart.css`, `assets/am--cart-upsell.css`, snippets de listado/detalle de regalos/header/upsell/scripts, `config/settings_schema.json`, los 51 locales, `tests/am-commerce.test.mjs`, guía técnica y este changelog.
- Compatibilidad: `is_drawer` es opcional en el listado y detalle de nota; la página conserva su contenido completo. No se modificaron templates, section groups, mercados, settings guardados, productos, pedidos ni propiedades del carrito. No se publicó el theme.

### Validación

- El subset `AM_QA_DETAILS_ONLY=1 node tests/am-commerce.test.mjs` aprobó 35 comprobaciones con Liquid/assets reales en Chromium, sin excepciones. Cubre texto corto/largo/multilínea y sin espacios, ellipsis, expansión/cierre/reversión, teclado, movimiento reducido, conservación y edición por morph, aislamiento de página, scroll suave/instantáneo, foco, overflow dinámico y colores independientes, hover, foco visible, deshabilitado, valores vacíos y ausencia de nuevas solicitudes de recomendaciones. Se revisaron capturas móviles de nota abierta/cerrada.
- La suite ampliada completa `node tests/am-commerce.test.mjs` aprobó 336 comprobaciones y 32 escrituras de carrito locales, sin excepciones de navegador. Incluye las regresiones anteriores de carrito, upsell, Quick Buy, progreso, hotspots y hover del carrusel; los seis anchos de 320 a 1837 px y el viewport bajo conservaron checkout y límites del drawer.
- Theme Check: cero errores y las 30 advertencias preexistentes. Sintaxis JavaScript, schemas, cuatro colores sin defaults, JSONC y conservación de traducciones anteriores en los 51 locales validados localmente; whitespace aprobado y datos administrados intactos. El validador adicional de la skill no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Shopify CLI cubrió Liquid y schemas. No se verificó guardado en Theme Editor real ni se accedió a datos comerciales remotos.

### Reversión

- Vaciar los cuatro colores devuelve el estilo previo. Retirar el componente de mensaje y el wrapper/control del body restaura la presentación y navegación anteriores. No hay migraciones de datos ni cambios que revertir en propiedades de línea.

## 2026-10-30 — Carrusel sin desbordes y upsell del drawer

### Corregido

- Objetivo: eliminar el overflow horizontal al hover/foco de `AM Medio + Carrusel 60/40`. Las flechas exteriores ahora reservan un gutter que contiene su animación nativa. La inspección previa del storefront confirmó aproximadamente 11 px de desborde durante la entrada de la flecha derecha; no se recorta el documento ni se modifican galerías internas.
- El progreso del drawer comparte ambos márgenes con el header y distribuye indicadores/etiquetas en columnas simétricas. El relleno interpola hasta los centros de los hitos y completa al alcanzar el último importe, con checks y accesibilidad sincronizados. La página mantiene su escala y geometría anteriores.

### Añadido

- Controles exclusivos en Ajustes del tema > Carrito > Drawer: richtext debajo de Pagar, apertura inicial de regalos, visibilidad de descuentos y upsell con colección, título y orden. Texto y colección empiezan vacíos; regalos cerrados, descuentos ocultos y upsell desactivado. Los controles existentes conservan el comportamiento de la página y ahora explican su alcance.
- Upsell bajo los productos y antes de las acciones de regalo, con imagen, título, precio/compare-at y Agregar. Muestra 1,2 slides con swipe/flechas manuales o una card completa sin flechas. Solicita la colección con el orden nativo Más vendidos o precio ascendente/descendente; entrega hasta ocho candidatos entre sus primeros 50, excluyendo agotados, productos presentes y servicios de regalo. No incluye reseñas ni requiere backend o tokens.
- Carga al abrir, conservación del scroll durante cantidades, invalidación por composición/configuración y cancelación de respuestas obsoletas. Altas y Quick Buy comparten la cola de carrito; la intención durante selección de variante no puede duplicarse ni usar una variante de la página subyacente. Las respuestas de formularios desmontados actualizan el carrito y no reabren el drawer si el cliente lo cerró. Los diálogos apilados conservan bloqueo de scroll y retorno de foco.
- Archivos: nueva sección auxiliar `sections/am--cart-upsell.liquid`, snippets `am--cart-upsell`/`am--cart-upsell-card` y assets `am--cart-upsell.js`/`.css`; ajustes en la sección media/carrusel, resumen/regalos/progreso del carrito, header, scripts/import map, carga de assets, controladores de carrito/Product Form/Quick Add/dialog, schema global, los 51 locales, suite de comercio y guía de arquitectura.
- Compatibilidad: sin cambios en templates, section groups, settings guardados, mercados, productos o promociones. La página de carrito conserva sus componentes y preferencias. La configuración editorial y los productos reales se eligen en Shopify.

### Validación

- `node tests/am-commerce.test.mjs` aprobó 302 comprobaciones en Chromium y 31 escrituras de carrito locales, sin excepciones de navegador. Un subset final de 75 comprobaciones verificó también límites reales del viewport después de terminar la animación de apertura y generó capturas estables revisadas en 390/1440 px. Incluye fronteras monetarias/RTL, settings independientes, richtext/checkout en viewport bajo, tres órdenes, filtrado, ocho candidatos, 1,2 slides a 320/390/749/750/1440/1837 px, swipe, flechas, errores/reintento, cantidad/cache, altas, Quick Buy, doble envío, variante pendiente, fuentes retiradas, reordenación, cierre y respuestas obsoletas. El carrusel real de sección no desbordó durante hover/foco en esos seis anchos.
- La revisión aislada del lifecycle del upsell aprobó 13 comprobaciones de desconexión/reconexión, cancelación, invalidación y estilos. Schemas, defaults, JSONC y conservación de todas las traducciones anteriores en los 51 locales fueron comprobados localmente; sintaxis JavaScript y whitespace válidos.
- Theme Check finalizó sin errores y con las 30 advertencias preexistentes. El validador adicional de la skill no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; se utilizó Shopify CLI local.
- Sin publicación ni verificación del guardado en Theme Editor real: `shopify theme info --json` no pudo acceder a su almacenamiento local por EPERM. Las pruebas nuevas usan Liquid/assets reales y respuestas de tienda locales; no modifican el carrito remoto ni crean pedidos.

### Reversión

- Desactivar el upsell y vaciar el texto retira los componentes opcionales. Los controles del drawer permiten restaurar regalos abiertos y descuentos visibles. Revertir la sección media/carrusel y la rama `is_drawer` del progreso restaura su presentación anterior. No hay migraciones de datos ni nuevas propiedades en líneas de carrito.

## 2026-10-30 — Alineación de niveles y carga de regalos

### Corregido

- Objetivo: centrar los números/checks sobre sus etiquetas y eliminar la animación que aparecía debajo de «Convertir en regalo» al actualizar el carrito.
- Archivos: `assets/am--cart.css`, `assets/am--cart-gifts.js`, `snippets/am--cart-progress.liquid`, `tests/am-commerce.test.mjs`, `docs/theme-architecture.md` y este changelog.
- Impacto: indicadores y etiquetas comparten el mismo centro, con espacio reservado para la última etiqueta y soporte RTL. Los hitos conservan su posición al final de cada tramo y el relleno mantiene la escala monetaria existente, tanto en drawer como en página.
- Carga: se retira el pseudo-elemento del contenedor de regalos que reaccionaba a cualquier operación del carrito. Las altas, ediciones y bajas desde las opciones de regalo muestran carga sobre el checkbox correspondiente; guardar la tarjeta mantiene su indicador en el botón. Este estado se libera también después de errores y reconciliaciones, sin añadir altura al acordeón. Las demás operaciones conservan los estados de carga nativos.
- Compatibilidad: sin cambios en settings, textos, productos, datos administrados ni promociones.

### Validación

- La suite local `node tests/am-commerce.test.mjs` aprobó 172 comprobaciones en Chromium sin excepciones: centrado y geometría con uno/dos/tres niveles, importes de frontera, etiquetas largas, RTL, anchos de 320/390/749/750/1440 px, solicitudes demoradas de cantidad/envoltorio/tarjeta, altura estable y limpieza del estado tras éxito/error. Se revisó una captura móvil generada por la suite.
- Theme Check local: cero errores y 30 advertencias preexistentes. Las pruebas usan respuestas de tienda locales; no se publicó ni se comprobó una tienda remota.

## 2026-10-30 — Drawer compacto y progreso por tramos

### Corregido

- Objetivo: unificar «Convertir en regalo» con «Descuentos», aumentar el espacio útil para productos y hacer coincidir el relleno de beneficios con sus marcadores.
- Archivos: `snippets/cart-summary.liquid`, `snippets/am--cart-gifts.liquid`, `snippets/am--cart-progress.liquid`, `snippets/header-actions.liquid`, `snippets/am--cart-features.liquid`, `assets/am--cart.css`, `tests/am-commerce.test.mjs` y guía de arquitectura.
- Impacto en ambas vistas: regalos y descuentos comparten el acordeón nativo, tipografía, hover e icono +/−; un único contenedor de acciones administra bordes y separadores, incluida la nota general opcional. Conservan labels configurables y estado tras cambios AJAX. La barra interpola el importe dentro de tramos iguales de los niveles activos; marcadores, checks y valor accesible coinciden al alcanzar cada umbral.
- Impacto exclusivo del drawer: gutters de 16/20 px, header con padding vertical de 8 px, barra más baja, 12 px antes del primer producto y entre filas, gaps del footer de 8 px y opciones de regalo más juntas. El listado y el contenido auxiliar conservan scroll independiente; el footer se limita al 55% del área restante y mantiene checkout accesible. Se respetan controles táctiles de 44 px, el ancho actual y la densidad de la página de carrito.
- Compatibilidad: sin nuevos settings, cambios en datos administrados ni modificaciones de la lógica de regalos. Se preservaron los cambios previos de ancho del sidebar y fondo del slideshow.

### Validación

- `node tests/am-commerce.test.mjs` aprobó 141 comprobaciones en Chromium sin excepciones: acordeones equivalentes, separadores, nota general, estados AJAX, uno/dos/tres niveles con umbrales desiguales, valores un centavo antes/después, geometría de marcadores, regresión por cantidad y descuento, labels largos y responsive a 320/390/749/750/1440 px, incluido viewport bajo.
- Comparación con una copia previa del código y descuentos habilitados: en el fixture de 390×900 px se ganaron aproximadamente 84 px para productos con los acordeones cerrados y 100 px con ambos abiertos. Las capturas y métricas se generaron en el directorio temporal.
- Theme Check local terminó con cero errores y las 30 advertencias preexistentes; `git diff --check` aprobado. La revisión automática rechazó el validador remoto porque enviaría código privado fuera del entorno; se completó la validación de forma local. No se publicó ni se probó un storefront remoto; las pruebas utilizan respuestas de tienda locales.

### Reversión

- Restaurar los archivos de presentación de esta entrada devuelve la densidad y la escala anteriores. No hay migración de settings ni datos de carrito.

## 2026-10-29 — Regalos y beneficios del carrito, cards circulares y hotspots

### Añadido

- Objetivo: ofrecer envoltorio y tarjeta pagos por pedido en drawer y página de carrito, una barra informativa de hasta tres beneficios y un estilo circular de product card configurable por sección.
- Archivos: nuevos `snippets/am--cart-gifts.liquid`, `snippets/am--cart-features.liquid`, `snippets/am--gift-line-details.liquid`, `snippets/am--cart-progress.liquid`, `assets/am--cart-gifts.js`, `assets/am--cart.css` y `tests/am-commerce.test.mjs`; integración en layout, import map, resumen/productos del carrito, header y página de carrito; settings globales, 23 schemas de sección y los 51 locales; documentación de arquitectura.
- Impacto en el editor: los dos grupos globales permiten elegir productos, imagen, labels, placeholders, textos del modal, umbrales y comunicación por nivel. Los servicios y la barra quedan desactivados; las cards mantienen Original por defecto. Las selecciones y configuraciones existentes no se migran ni se modifican templates, section groups, mercados o datos guardados.
- Impacto en storefront: cada servicio administra una unidad identificada mediante `_am_gift_service`. La tarjeta conserva De/Para/Mensaje en propiedades de línea, con edición, eliminación y límite de 400 caracteres. El modal único conserva el scroll del drawer y el foco; los borradores viven solo en memoria. Los cambios muestran carga, se serializan con cantidades y consultan el estado confirmado ante errores. Eliminar el último producto normal retira también servicios; quitar una línea sincroniza su checkbox. La nota general del pedido se conserva.
- Impacto en la barra: usa el total con descuentos, incluidos servicios, con mensajes pendientes/alcanzados, tokens `{amount}` y `{benefit}`, regresión de niveles y estado final. Solo se muestra en la moneda de la tienda; no aplica promociones. El footer conserva checkout accesible y ofrece scroll independiente en espacios reducidos.
- Impacto en cards: Circular muestra medios 1:1 y habilita Quick Add al hover/foco o de forma visible en táctil, preservando variantes, badges y controles. Se comparte entre grillas, carruseles, recomendaciones y bloques anidados; conserva el layout del carrusel 60/40 y las galerías principales.

### Corregido

- Archivos: `sections/product-hotspots.liquid`, `assets/product-hotspot.js` y `assets/product-hotspot.css`.
- Product Hotspots oculta en desktop los puntos no activos al mostrar un medio alternativo y los restaura al volver a la base. Coordina foco, salida del puntero, fundidos, errores y selección del editor. La corrección se activa exclusivamente en la sección independiente; el slideshow y el modo móvil mantienen sus contratos.

### Validación

- Theme Check completo terminó con cero errores y 30 advertencias; una copia temporal del HEAD confirmó las mismas categorías y cantidades preexistentes. El validador de Shopify aprobó los 96 archivos de theme modificados o nuevos. Sintaxis de los cuatro módulos afectados y la suite, claves JSON únicas, conservación de los 51 locales anteriores, compatibilidad de los 23 schemas y `git diff --check` aprobados. Sin cambios en datos administrados.
- `node tests/am-commerce.test.mjs` aprobó 73 comprobaciones en Chromium, sin excepciones de navegador, usando Liquid y assets reales con respuestas de carrito locales. Incluye altas/edición/cancelación/borrados, límites de mensaje, claves cambiantes, doble click, respuesta perdida, actualización externa concurrente, fallback de render, progreso ascendente/descendente, moneda distinta y ayuda de editor. Comprueba footer/modal/cards a 320, 390, 749, 750 y 1440 px, viewport bajo de 500 px, los tres modos desktop de hotspots, foco, reinicio, selección simulada de editor, movimiento reducido, consumidor sin opt-in y puntero táctil.
- La consulta no interactiva `shopify theme info --json` falló al acceder al almacenamiento local de la CLI y no permitió identificar un preview autenticado. No se inició un preview remoto ni se publicó el theme. Queda pendiente verificar en Shopify real los productos elegidos, precios/inventario de tienda, persistencia del pedido y cambios/reordenación desde Theme Editor; las respuestas de carrito y las imágenes de QA son fixtures locales.

### Reversión

- Desactivar servicios/barra y seleccionar Original retira las capacidades visuales opcionales. Retirar el código no migra datos: las líneas ya agregadas mantienen sus propiedades en Shopify y dejarían de gestionarse automáticamente. Revertir los cambios de hotspots restaura la visibilidad anterior sin modificar coordenadas ni bloques.

## 2026-10-29 — Beneficios, total de compra y reseñas manuales en PDP

### Añadido

- Objetivo: ofrecer dos bloques independientes de producto conectables a metafields, una lista de beneficios compartidos por template, el total de compra opcional en el ATC principal y una sección de reseñas manuales responsive según las referencias.
- Archivos: `blocks/am--product-summary.liquid`, `blocks/am--product-highlights.liquid`, `blocks/am--shared-benefits.liquid`, `blocks/_am--benefit-item.liquid`, `snippets/am--highlight-items.liquid`, `snippets/am--benefits-styles.liquid`, `sections/am--manual-reviews.liquid` y `assets/am--atc-total.js`.
- Integración: `blocks/_product-details.liquid`, `blocks/add-to-cart.liquid`, `snippets/add-to-cart-button.liquid`, `snippets/product-information-content.liquid`, `sections/product-information.liquid`, `assets/product-form.js`, `snippets/scripts.liquid` y los 51 archivos `locales/*.json`. Se actualizan también `AGENTS.md`, `docs/theme-architecture.md` y este changelog.
- Impacto en el editor: los bloques son agregables y reordenables; cada metafield vacío oculta solo su propio bloque en storefront y mantiene una ayuda seleccionable en el editor. La lista de producto usa checks circulares, borde y separadores; la compartida contiene ítems de texto e icono nativo. Permiten heredar o elegir un esquema y ajustar el espaciado vertical. El merchant crea/carga los metafields y conecta las fuentes dinámicas; no se fijan namespaces ni se modifican templates, settings guardados o datos de tienda.
- Impacto en la compra: «Mostrar total en el botón» queda desactivado por defecto. Al activarlo muestra precio de venta de variante × cantidad válida y responde a cambios de variante, cantidad y límites del carrito. Conserva formato y código de moneda del theme, excluye descuentos de carrito y selling plans, y se oculta mientras la selección está pendiente o el botón está deshabilitado. Su contexto externo no se copia a Quick Buy; compra rápida, cards, productos destacados y barra fija conservan su presentación.
- Impacto en reseñas: sección agregable con imagen desktop/móvil, esquemas independientes de sección/tarjetas y reseñas con texto, nombre, dato adicional, puntuación 1–5 y distintivo opcional. Desktop muestra imagen izquierda y carrusel derecha; móvil muestra título, cards, flechas e imagen. Usa navegación nativa manual con límites, cards que crecen con el texto y tres ejemplos editables identificados como tales, sin verificación inicial. Sin imagen se omite el marco; sin reseñas con texto se oculta la sección en storefront.
- Gobernanza y traducciones: `AGENTS.md` exige preguntar dudas o ambigüedades relevantes y no asumir requisitos, contenido ni preferencias. Se añaden claves equivalentes a todos los locales sin reformatear los existentes; español e inglés tienen textos propios y el resto dispone de respaldo en inglés para las nuevas capacidades.

### Validación

- Chrome local con LiquidJS, los componentes Liquid/CSS/JavaScript reales y adaptadores para filtros de Shopify aprobó 70 comprobaciones de metafields independientes, saltos/HTML, entidades, variantes, cantidad, reglas, agotados, carrito, formatos ARS/USD/JPY/KWD, aislamiento de compra rápida/producto destacado, remontaje y reseñas responsive. Se probaron flechas con límites, swipe táctil real, activación por teclado, movimiento reducido, selección y reordenación simuladas en el editor, texto largo, imagen móvil/fallback y una sola reseña, sin excepciones de navegador ni overflow a 320/390/749/750/1440 px.
- Theme Check: cero errores y las 30 advertencias preexistentes. Los schemas, rangos, contratos, JSONC de locales, import map y sintaxis JavaScript se verificaron localmente; `git diff --check` aprobado.
- El validador adicional de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; se utilizó Shopify CLI local. No había storefront ni Theme Editor reales activos: el guardado de fuentes dinámicas, selección/reordenación y configuración con datos de tienda siguen pendientes de prueba en Shopify; los productos y las respuestas de carrito del QA fueron locales.

### Reversión

- Desactivar el total y retirar los nuevos bloques/sección desde el editor permite dejar de usarlos. Revertir los archivos de esta entrada elimina la capacidad; no hay migraciones, cambios de precios ni modificaciones de templates o configuración administrada.

## 2026-10-27 — Videos alternativos en Product Hotspots

### Añadido

- Objetivo: permitir videos alternativos por hotspot en hover de escritorio o selección móvil, en loop, muteados, sin controles y desde cero en cada activación.
- Archivos: `blocks/_hotspot-product.liquid`, `snippets/product-hotspot.liquid`, `assets/product-hotspot.js`, los 20 archivos `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto en el editor: cada bloque incorpora `hover_video` y `hover_video_mobile`, ambos de tipo video Shopify y vacíos por defecto, con etiquetas y ayudas traducidas. Se conservan los IDs, presets e imágenes guardadas. La grilla admite también hotspots configurados únicamente con video; no se modificaron templates ni datos administrados por Shopify.
- Impacto en storefront: escritorio prioriza video sobre imagen; móvil prioriza video móvil, imagen móvil y medio de escritorio. Los videos se cargan bajo demanda desde templates inertes, usan `playsinline` y comparten los fundidos de 400 ms. Salir del hover, cerrar o cambiar selección pausa inmediatamente; la capa conserva el último fotograma durante su salida y libera/reinicia la fuente al retirarse. Los errores de fuente/reproducción usan la imagen de respaldo o la principal conservando los controles. Se descartan cargas y reproducciones tardías, se limpia al desmontar o cambiar breakpoint, y la pestaña oculta pausa/libera el video; al volver solo reinicia una selección o hover vigente. Quick Buy mantiene la selección y el slideshow conserva sus opciones de imagen. Movimiento reducido evita fundidos y mantiene el video.

### Validación

- Los schemas de bloque/sección y las traducciones JSONC validaron IDs y claves únicos, ambos settings de tipo video y compatibilidad de todos los settings/presets previos. `node --check` y `checkJs` estricto aprobaron el JavaScript.
- Chrome local con LiquidJS, el snippet y la sección reales, adaptadores para los filtros de medios y un clip WebM real con audio aprobó 46 comprobaciones: carga bajo demanda, prioridad por dispositivo, loop, silencio, reproducción inline sin controles, reinicio, errores y rechazo de `play()`, cierre durante carga y resolución tardía de reproducción, selección rápida, cierres desde punto/grilla, los tres modos desktop, Quick Buy/foco, editor, desmontaje/remontaje, pestaña oculta y restauración, breakpoint, movimiento reducido y geometría sin overflow a 320/390/749/750/1440 px.
- Las suites de regresión vigentes de fundidos, carreras de carga, controles de cierre y slideshow compartido aprobaron la selección móvil, Quick Buy, retorno del foco, halo, posiciones extremas/textos largos, fallbacks, lifecycle y los cinco anchos anteriores, sin excepciones de navegador.
- `shopify.cmd theme check --path . --output json` finalizó con cero errores y las 30 advertencias preexistentes, sin incidencias en los archivos de hotspots. El validador de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; se utilizó Shopify CLI local sin transmitir código.
- No había storefront ni Theme Editor reales activos. El guardado de los selectores de video en Shopify y la reproducción en Safari/iOS físicos quedan pendientes; el contenido y las respuestas de producto del QA fueron locales.

### Reversión

- Vaciar los selectores de video recupera el uso de imágenes. Revertir los cambios de esta entrada retira la capacidad sin migrar datos ni modificar IDs editoriales.

## 2026-10-26 — Controles responsive independientes de la hero

### Añadido

- Objetivo: configurar los cuatro paddings, el alineamiento horizontal, la posición vertical y la altura de la hero de forma independiente en escritorio y móvil.
- Archivos: `sections/hero.liquid`, `snippets/hero-height-style.liquid`, los 20 archivos `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto en el editor: los IDs, valores, opciones y presets existentes se conservan. Se añaden paddings laterales de escritorio y el checkbox `custom_mobile_layout` («Personalizar diseño móvil»), desactivado por defecto. Los controles móviles aparecen según la dirección efectiva del contenido, con baseline opcional en filas, cuatro paddings de 0–100 px y las seis alturas nativas. Los valores móviles iniciales son padding 0, alineamiento izquierdo, posición centrada, altura mediana y altura personalizada de 50%.
- Impacto en storefront: la personalización móvil se limita a 749 px; desde 750 px se usa escritorio. Al desactivarla se recupera el comportamiento anterior, incluido el escalado de padding. Se preservan la compensación del header, la selección de medios y los controles compartidos de dirección, ancho y separación. La altura personalizada usa `svh` como mínimo y el contenido largo puede ampliar la sección. La altura automática sin bloques se resuelve por breakpoint y respeta la proporción de la imagen activa. No se modificaron templates ni datos administrados por Shopify.

### Validación

- La comparación del schema confirmó IDs únicos, compatibilidad exacta de todos los settings previos y presets intactos. Los 20 locales JSONC y las claves nuevas validaron correctamente; las condiciones de visibilidad se evaluaron con Liquid para todas las combinaciones de checkbox, dirección y apilado móvil.
- `shopify.cmd theme check --path . --output json` finalizó con cero errores y 30 advertencias: las 29 preexistentes y una nueva `ExcessiveSettingsCount` por los 50 settings de la hero. Se preservan los controles históricos para mantener compatibilidad y se agrupan los nuevos mediante encabezados y condiciones; el cálculo compartido de altura evita una advertencia adicional de complejidad Liquid.
- Chrome local aprobó 108 casos a 390, 749, 750 y 1440 px usando LiquidJS, los snippets y el CSS reales del theme, con adaptadores de prueba para filtros de medios y `content_for`. Se verificaron la comparación con la presentación anterior al desactivar la personalización, los cuatro paddings y su escala, los ejes de fila/columna, las seis alturas, altura automática sin bloques por dispositivo, imágenes móviles de distinta proporción, reemplazo móvil por video, contenido largo, ausencia de overflow horizontal y offsets del header transparente.
- No había storefront ni Theme Editor reales activos: guardado y selección/reordenación en Shopify siguen pendientes. La revisión automática rechazó el validador remoto por la exportación de código privado; se utilizó Shopify CLI local sin transmitir los archivos.

### Reversión

- Desactivar «Personalizar diseño móvil» restaura la herencia anterior. Revertir esta entrada y retirar el snippet de altura y las claves nuevas elimina los controles responsive sin migraciones; los paddings laterales nuevos parten de 0 y no se editaron configuraciones administradas.

## 2026-08-22 — Personalización visual de secciones AM

### Añadido

- `AM Numbered Slideshow` permite configurar imágenes de fondo independientes para desktop y mobile; la imagen desktop funciona como fallback cuando no se define una variante mobile.
- `AM Video + Carousel` permite alinear las tarjetas en una misma posición, desactivar la transición suave entre slides y elegir el color de fondo de cada tarjeta.
- Cada slider item de `AM Video + Carousel` permite elegir entre una imagen o un video alojado en Shopify sin perder el medio configurado al alternar el selector.
- `AM Color Divider` crea transiciones decorativas de ancho completo, onduladas o en degradado, usando el fondo y el color de texto de un esquema nativo. Permite invertir los colores y ajustar alturas independientes para desktop y mobile.
- `AM Hover Explorer`, `AM Numbered Slideshow` y `AM Video + Carousel` incorporan un modo opcional de color scheme que reemplaza los colores manuales con los tokens nativos del theme.

### Modificado

- Las tres secciones AM usan las familias tipográficas de párrafo, H2 y H3 configuradas globalmente en Pitch, conservando los tamaños propios de cada composición.
- El selector de fuente genérica del botón de `AM Video + Carousel` se retiró para evitar que sus botones ignoren la tipografía elegida en el theme.
- Los videos de slider se muestran con su poster nativo, autoplay silencioso y loop. El componente reproduce solo el slide activo, pausa y reinicia los demás, y suspende la reproducción cuando la pestaña queda oculta o la sección se desmonta.
- Archivos: `sections/am--color-divider.liquid`, `sections/am--hover-explorer.liquid`, `sections/am--numbered-slideshow.liquid`, `sections/am--video-with-carousel.liquid`, `assets/am--hover-explorer.css`, `assets/am--numbered-slideshow.css`, `assets/am--video-with-carousel.css` y `assets/am--video-with-carousel.js`.
- Impacto: el Theme Editor conserva el aspecto existente por defecto y expone los nuevos controles sin modificar templates ni datos administrados por Shopify.

### Validación

- Los tres schemas JSON y el contrato entre `section.settings` y sus IDs fueron validados correctamente.
- `node --check` aprobó los tres módulos JavaScript asociados; el análisis `checkJs` no reportó diagnósticos nuevos en los métodos de reproducción del carrusel.
- `shopify theme check --path .` finalizó sin errores en las secciones AM; reportó 24 advertencias preexistentes de `ValidScopedCSSClass` en otros ocho archivos.
- El schema confirmó `media_type` con default `image` y settings condicionales válidos para imagen y video.
- El schema de `AM Color Divider` validó sus estilos `wave` y `gradient`, preset agregable, inversión de colores y alturas responsive; Theme Check inspeccionó 313 archivos sin errores nuevos.
- `git diff --check` y la revisión responsive/estática de las variantes de fondo, color scheme, alineación, transición y medios fueron aprobadas.

### Reversión

- Retirar los nuevos settings y modificadores Liquid/CSS restaura los fondos y el carrusel anteriores; los valores manuales de color permanecen guardados y vuelven a aplicarse al desactivar el color scheme.
- Retirar `media_type`, `video` y la coordinación de reproducción restaura los slider items de imagen sin requerir migraciones de templates.
- Eliminar `sections/am--color-divider.liquid` retira el nuevo divisor sin afectar templates ni datos existentes del Theme Editor.

## 2026-10-25 — Imágenes y controles móviles de Product Hotspots

### Corregido — Recuperación del pulso y fundido de imágenes

- Objetivo: recuperar el halo del último hotspot al cerrar por toque conservando el foco, y suavizar los cambios de imagen en desktop/mobile sin pasar por la principal entre productos.
- Archivos: `assets/product-hotspot.js`, `assets/product-hotspot.css`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: la pausa por foco usa `:focus-visible` y el hover se limita al puntero fino; se conservan las pausas por selección/card y el ciclo de 2 segundos. El componente compartido crea dos capas decorativas sin cambiar Liquid ni settings. Mantiene la imagen actual durante carga/decodificación y funde la entrante durante 400 ms sobre la saliente opaca, que se retira al terminar. Las cargas corren en paralelo, los fundidos se serializan y se descartan selecciones pendientes obsoletas. Cierre, error o ausencia de imagen funden hacia la principal conservando las salidas; la limpieza de editor/breakpoint/desmontaje/slideshow continúa inmediata mediante `resetState()`. Movimiento reducido aplica el estado final sin animación y la caché sigue siendo bajo demanda.

### Validación — Pulso y fundidos

- `node --check` y `checkJs` estricto de los tres componentes JavaScript afectados por el trabajo acumulado aprobaron. Theme Check inspeccionó Liquid/schemas/locales sin errores y con las 29 advertencias preexistentes. El validador de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; se utilizó Shopify CLI.
- Chrome local con los assets reales y respuestas de producto de prueba verificó eventos táctiles reales: punto → imagen → X conserva el foco y reactiva el halo; el foco visible de teclado mantiene la pausa. Pasaron los fundidos principal/alternativa, A→B con saliente opaca, selección rápida, carga/fallo/imagen ausente, cierre durante carga/fundido, movimiento reducido, cambio de breakpoint y remontaje sin reactivar imágenes antiguas. También se verificaron la caché de precarga, el cambio a movimiento reducido durante un fundido, el hover real de mouse y la limpieza inmediata de ambos buffers al desactivar el slideshow.
- La regresión local verificó selección punto/grilla, X/Escape/exterior, Quick Buy y retorno de foco, cancelaciones, agotados/fallos, ocultación permanente, eventos simulados del editor, posiciones extremas/textos largos y ausencia de overflow a 320/390/749/750/1440 px. No había storefront ni Theme Editor reales disponibles; su comprobación sigue pendiente.

### Reversión — Pulso y fundidos

- Restaurar el manejo anterior de foco y la única capa hover elimina esta corrección; no hay migraciones ni cambios en templates o datos administrados.

### Modificado — Ocultación y cierre de la vista previa mobile

- Objetivo: ocultar los hotspots durante la selección mobile y permitir restaurar la imagen principal mediante una X junto a `Ver más`, Escape o click fuera del marco de imagen, conservando grilla y modal como controles de la selección.
- Archivos: `assets/product-hotspot.js`, `sections/product-hotspots.liquid`, `snippets/product-hotspot.liquid`, los 31 locales storefront, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto: solo con `mobile_preview_quick_buy` activo y hasta 749 px, los puntos se ocultan y su contenedor queda `inert` desde el comienzo de la selección. Restaurar libera los puntos y respeta la ocultación permanente configurada. La X usa el icono del theme, etiqueta traducida y área mínima de 44 px; acompaña también a `Ver producto` en agotados/fallos. El grupo conserva las coordenadas del centro de `Ver más`, suma 8 px de separación y mantiene ambos controles dentro de los 12 px interiores.
- El cierre exterior se limita al marco, exceptúa los botones de la grilla de esta sección y el modal Quick Buy, y no impide otras acciones ni mueve el foco del elemento pulsado. X/Escape desde los controles devuelven el foco al punto disponible, su botón de grilla o el marco. La selección de bloques en el editor restaura la principal y libera el marcador. El modo anterior y desktop mantienen su interacción; no se añadieron settings ni se editaron templates o datos administrados.

### Validación — Ocultación y cierre mobile

- `node --check` y `checkJs` estricto aprobaron el JavaScript; los schemas, referencias, locales JSONC y la nueva etiqueta en 31 idiomas validaron sin claves duplicadas. Theme Check finalizó sin errores y con las 29 advertencias preexistentes; `git diff --check` limpio. El validador de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Theme Check cubrió Liquid y schemas.
- Chrome con assets reales y respuestas de producto locales verificó ocultación previa a la carga, exclusión de foco, restauración/foco por X y Escape, clicks interiores/exteriores, huecos de grilla, selección de otro producto, navegación del CTA general y modal real. El cierre durante carga descartó respuestas tardías de imagen y Quick Buy; agotados y fallos conservaron una salida visible. Pasaron también ocultación permanente, fallback de foco al marco, eventos simulados del editor y remontaje sin estados `inert` obsoletos.
- El grupo completo respetó los márgenes en centro y extremos a 320, 390 y 749 px, con texto largo y redimensionado. Las coordenadas siguieron refiriéndose al centro de `Ver más`; a 750/1440 px se conservó el preview desktop y el modo mobile anterior mantuvo su límite previo. No hubo excepciones del navegador. Storefront y Theme Editor reales siguen pendientes por no haber preview activo; la disposición editorial y los productos de prueba fueron locales.

### Reversión — Ocultación y cierre mobile

- Revertir esta entrada restaura los puntos visibles durante la selección, elimina la X y recupera el contenedor interactivo como límite exterior; no hay migración de settings ni IDs.

### Añadido — Hotspots pulsantes y Ver más sobre la imagen

- Objetivo: habilitar opcionalmente hotspots pulsantes y ubicar el CTA móvil `Ver más` sobre la imagen, con coordenadas propias por bloque y apertura del modal Quick Buy existente.
- Archivos: `sections/product-hotspots.liquid`, `blocks/_hotspot-product.liquid`, `snippets/product-hotspot.liquid`, `assets/product-hotspot.css`, `assets/product-hotspot.js`, `assets/am--numbered-slideshow.css`, `locales/*.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto en el editor: el checkbox de sección `animate_hotspots` queda desactivado por defecto y actúa en escritorio/mobile. Cada bloque incorpora `mobile_quick_buy_x` y `mobile_quick_buy_y`, rangos 0–100% con paso 1 y valores iniciales de 50% y 85%; son independientes de la posición del punto y no requieren modificar templates ni datos administrados.
- Impacto en storefront: el modo `mobile_preview_quick_buy` conserva Hover Mobile como primera opción y hover desktop como respaldo. Su panel mantiene el ID y los eventos, pasa al interior del marco y usa el texto traducible `Ver más`, ancho de contenido y transición de opacidad/desplazamiento de 200 ms. Las coordenadas se ajustan al tamaño real del botón para mantener 12 px interiores y se recalculan al redimensionar, cambiar el contenido o mostrar `Ver producto`. La capa permite tocar los puntos fuera del CTA. Se preservan selección, restauración, cancelación de cargas, modal, foco y colores de la grilla.
- El halo de 2 segundos y su keyframe se centralizan en el CSS compartido. Conserva el pulso exclusivo de diapositivas activas del slideshow, se pausa/oculta durante selección, foco, hover real o preview abierta, respeta movimiento reducido y no altera el área interactiva ni anima marcadores vacíos de la sección.

### Validación — Hotspots pulsantes y CTA posicionable

- Schemas de sección/bloque, referencias a settings, defaults/rangos y los 51 locales JSONC validaron claves únicas y traducciones. `node --check assets/product-hotspot.js`, `checkJs` estricto de los tres componentes JavaScript afectados por el trabajo acumulado y `git diff --check` aprobaron.
- Theme Check finalizó con cero errores y las 29 advertencias preexistentes. El validador de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Theme Check cubrió Liquid y schemas.
- Chrome con los assets reales verificó pulso desactivado/activado en escritorio/mobile, pausa por selección/foco/hover/card, movimiento reducido, tamaño de trigger constante y contrato de slide activo/inactivo. El CTA respetó los márgenes en centro y cuatro extremos a 320, 390 y 749 px, posiciones distintas por bloque, cambio de ancho sin perder selección y texto largo; a 750 y 1440 px se conservó el preview desktop.
- La regresión local del flujo mobile mantuvo selección punto/grilla, Hover Mobile/respaldo desktop, modal real, foco, doble toque, cancelación A→B, fallbacks, puntos ocultos, ausencia de overflow y eventos simulados del editor sin excepciones de navegador. No había storefront ni Theme Editor activos: las respuestas de producto y la disposición editorial fueron maquetas locales.

### Reversión — Hotspots pulsantes y CTA posicionable

- Desactivar `animate_hotspots` retira el pulso de esta sección. Restaurar los cambios de esta entrada devuelve el CTA al exterior del marco y la animación al CSS del slideshow, sin migrar IDs ni datos administrados.

### Añadido — Selección y Quick Buy mobile

- Objetivo: permitir hasta 749 px seleccionar un producto desde su punto o botón de grilla, mostrar su imagen alternativa y revelar un CTA de Quick Buy antes de la grilla, con transición de 200 ms y respeto por movimiento reducido.
- Archivos: `sections/product-hotspots.liquid`, `blocks/_hotspot-product.liquid`, `snippets/product-hotspot.liquid`, `assets/product-hotspot.css`, `assets/product-hotspot.js`, `assets/quick-add.js`, `assets/dialog.js`, `locales/*.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto en el editor: `mobile_preview_quick_buy` activa el nuevo modo por sección; cada hotspot incorpora `use_mobile_position`, coordenadas mobile X/Y de 0–100% con valores iniciales de 50%, y colores opcionales de fondo/texto para su botón de grilla. Ambos checkboxes nuevos quedan desactivados; los colores vacíos mantienen el esquema. No se modificaron templates ni datos administrados por Shopify.
- Impacto en storefront: punto y grilla comparten selección e imagen; un segundo toque, Escape, click exterior, eliminación del bloque o cambio de breakpoint restauran la base y ocultan el CTA. Los puntos ocultos no desactivan la grilla. Sin imagen o ante un error de imagen, el CTA permanece disponible; productos agotados, modal ausente o carga fallida ofrecen un enlace visible al producto. El modal conserva la selección y devuelve el foco al CTA al cerrar. Las coordenadas nuevas también alcanzan al marcador del editor; los colores explícitos se conservan durante hover y selección.
- `QuickAddComponent.cancelOpen()` cancela solo la instancia correspondiente; `open()` espera a la apertura real y el guard opcional de `DialogComponent.showDialog()` evita aperturas obsoletas antes de bloquear el scroll. El modo anterior, los tres modos desktop y el slideshow conservan su contrato.

### Validación — Selección y Quick Buy mobile

- Los schemas de sección y bloque, sus referencias, los 20 locales schema y los 31 locales storefront validaron JSONC, claves únicas y nuevas traducciones/interpolaciones. `node --check` y `checkJs` estricto de `product-hotspot.js`, `quick-add.js` y `dialog.js` aprobaron sin diagnósticos; `git diff --check` limpio.
- `shopify.cmd theme check --path . --output json` finalizó con cero errores y las 29 advertencias preexistentes. El validador de la skill Shopify sigue sin poder iniciar por la dependencia ausente `@shopify/theme-check-common`; Theme Check cubrió Liquid y schemas.
- Chrome verificó los assets reales de hotspots, Quick Add y dialog con respuestas de producto locales: selección punto/grilla, CTA, transición/movimiento reducido, foco, bloqueo de doble toque, modal, falta de imagen/modal, imágenes fallidas y agotados. Las cancelaciones durante fetch/render/frame y el cambio A→B no abrieron productos obsoletos ni bloquearon el scroll; ocho pruebas específicas adicionales cubrieron esas carreras y el contrato declarativo de dialog.
- Las maquetas locales verificaron 320, 390, 749, 750 y 1440 px, colores independientes y persistentes en hover/selección, posiciones mobile de puntos/marcadores, ausencia de overflow, ocultación de puntos y eventos simulados de selección, reordenación, eliminación y remontaje del editor. También aprobaron la regresión de los tres modos desktop y el aislamiento entre contenedores, sin excepciones del navegador.
- No había storefront ni Theme Editor activos para comprobar productos/datos reales y guardado de ajustes en Shopify; el contenido de producto de estas pruebas fue una respuesta local mínima.

### Reversión — Selección y Quick Buy mobile

- Desactivar `mobile_preview_quick_buy` y `use_mobile_position`, y limpiar los colores opcionales, recupera la interacción y coordenadas anteriores. Revertir los cambios de esta entrada elimina la capacidad sin migraciones ni modificaciones de IDs editoriales.

### Añadido

- Objetivo: permitir una imagen móvil para la sección y una alternativa móvil por hotspot, mover título/texto arriba del medio y el CTA general al final, ocultar los puntos en móvil y activar sus imágenes desde botones en una grilla de dos columnas.
- Archivos: `sections/product-hotspots.liquid`, `blocks/_hotspot-product.liquid`, `snippets/product-hotspot.liquid`, `assets/product-hotspot.js`, `locales/*.schema.json`, `docs/theme-architecture.md` y `CHANGELOG.md`.
- Impacto en el editor: los cuatro controles de sección y los tres controles de cada hotspot conservan las instancias previas mediante checkboxes desactivados. Cada botón se habilita en su bloque y admite texto propio, con el título del producto como fallback. Requiere producto accesible e imagen hover o alternativa móvil; no se modificaron templates ni configuración administrada por Shopify.
- Impacto en storefront: hasta 749 px se elige la fuente de `<picture>` y, con altura automática, la proporción móvil. La imagen principal sirve como fallback; una imagen móvil por sí sola también funciona. Los botones se muestran debajo del medio, mantienen el orden de bloques y funcionan con los puntos ocultos. Un toque activa la alternativa móvil, con fallback a la imagen hover; otro toque, Escape, click exterior o cambio de breakpoint restaura la base. El CTA externo queda después de la grilla, y título/texto externos respetan la alineación editorial sin sombra.
- Los botones se renderizan desde el contexto del propio theme block mediante `<template>` y se reúnen en la grilla sin leer settings de bloques desde la sección padre. Reemplazar, eliminar o reordenar bloques actualiza la grilla; el bloque seleccionado en el editor puede mostrar temporalmente su punto aunque esté oculto en móvil. El slideshow conserva sus controles y modos de interacción.

### Validación

- Los schemas de sección/bloque y los 20 locales schema validaron JSON, claves únicas, referencias a settings y traducciones. `node --check assets/product-hotspot.js`, el chequeo estricto `checkJs` del componente y `git diff --check` fueron aprobados.
- `shopify.cmd theme check --path . --output json` finalizó sin errores y con las 29 advertencias preexistentes. El validador de la skill Shopify no pudo iniciar por la dependencia ausente `@shopify/theme-check-common`; Theme Check cubrió Liquid y schemas.
- Una maqueta local en Chrome con los assets reales verificó 320, 390, 749, 750 y 1440 px, las cuatro combinaciones de contenido/CTA externo, grilla con cantidad impar, ausencia de overflow, carga exclusiva de la fuente móvil, estados accesibles, puntos ocultos, alternancia/restauración de imagen, fallos y cargas tardías, hover y previews desktop. Los eventos simulados de selección, reordenación, eliminación y remontaje de bloques actualizaron la grilla sin excepciones del navegador.
- No había storefront ni Theme Editor activos para probar publicación, productos reales o selección/guardado en Shopify; el flujo Quick Buy no recibió cambios y su regresión local se comprobó con un adaptador de prueba.

### Reversión

- Desactivar los checkboxes y quitar las imágenes móviles recupera la disposición anterior desde el editor. Revertir los archivos anteriores retira la capacidad sin migrar IDs, bloques ni datos administrados.

## 2026-08-02 — Baseline de documentación

### Añadido

- Se incorporó `AGENTS.md` como protocolo común para agentes y colaboradores.
- Se incorporó `docs/theme-architecture.md` como mapa técnico del theme y sus convenciones.
- Se estableció este changelog como registro obligatorio de cambios futuros.

### Estado conocido

- Theme base: Shopify Pitch 3.5.1.
- Historial Git disponible: un único commit inicial (`361f182`). No se reconstruye historial previo no verificable.
- Arquitectura actual: layout Liquid, templates JSON, section groups para header/footer, secciones, bloques anidables, snippets compartidos, assets modulares, configuración y locales.

### Validación

- La documentación enlaza el protocolo, el historial y la guía técnica en el orden de lectura requerido.
- No se modificó Liquid, JavaScript, CSS, schemas, templates ni configuración del theme.

### Reversión

- Revertir únicamente los tres documentos de gobernanza si se decide retirar este proceso; no hay impacto en el storefront.

## Plantilla para cambios futuros

```md
## AAAA-MM-DD — Título breve

### Añadido | Modificado | Corregido | Eliminado

- Objetivo y comportamiento logrado.
- Archivos: `ruta/archivo.ext`.
- Impacto: editor, storefront, datos o compatibilidad.

### Validación

- Comando, prueba manual y resultado.

### Reversión

- Cómo deshacer el cambio y cualquier consideración necesaria.
```
