# Botón de arrepentimiento

La plantilla y el enlace del footer cubren la Disposición 954/2025 (Argentina): el texto del enlace, el acceso sin cuenta y el código de la solicitud. La respuesta en 24 horas la hace el comercio; el theme no envía ese mail solo.

## Pasos en el admin

1. En **Tienda online > Páginas**, crear una página. Título sugerido: `Botón de arrepentimiento`. El handle tiene que ser `arrepentimiento`, para que la URL sea `/pages/arrepentimiento`.
2. En la plantilla de tema de esa página, elegir `arrepentimiento` (`page.arrepentimiento`). El cuerpo de la página puede quedar vacío: el texto y el formulario los imprime la sección.
3. Publicar el theme cuando se revise este cambio. El enlace ya está en la barra inferior del footer, junto a «Términos y políticas». No hace falta agregar el ítem a un menú ni iniciar sesión para verlo.
4. En **Configuración > Notificaciones**, abrir el mail del formulario de contacto y confirmar que llega a una casilla que alguien lee. El reply-to es el email que la persona escribió. El mensaje incluye `Tipo: Arrepentimiento`, el código `ARR-AAAAMMDD-XXXX` y el resto de los datos. Si la plantilla de notificación solo muestra el cuerpo, el código igual está en `contact[body]` y en `contact[Codigo de solicitud]`.
5. Responder cada solicitud por ese mismo mail dentro de las 24 horas e incluir el código. El plazo para arrepentirse es de 10 días corridos desde la compra o la entrega, lo que ocurra último. El formulario se lo informa a quien escribe; el cumplimiento de la respuesta queda en el comercio.

## Ajustes del theme

En el editor, el grupo **Arrepentimiento** está en los ajustes del theme. El checkbox «Mostrar botón de arrepentimiento en la barra inferior del footer» nace activo. Ahí también están el texto del enlace y la URL. El texto por defecto es `BOTÓN DE ARREPENTIMIENTO`. Cambiarlo puede dejar de cumplir la norma. La URL por defecto es `/pages/arrepentimiento`. No se modificó `settings_data.json`: hasta que se guarden los ajustes, Shopify usa esos defaults.

## Cómo probarlo

Abrir la home sin iniciar sesión. El enlace está en la barra inferior del footer, con la misma tipografía que «Términos y políticas», sin pastilla. Abre el formulario. Al enviarlo, la pantalla muestra el código y avisa que también se confirma por mail dentro de las 24 horas.
