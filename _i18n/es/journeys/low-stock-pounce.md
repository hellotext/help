Usa esta guía cuando los clientes mostraron interés por un producto y quieres que Hellotext les avise automáticamente cuando ese producto está por agotarse.

Últimas Unidades es una misión autónoma de conversión. Sigue el stock que informa tu tienda, encuentra los perfiles del cliente que mostraron interés por el producto cuando le quedan pocas unidades, verifica que la oportunidad siga vigente y envía a cada uno un mensaje breve con las unidades que quedan.

Su valor está en el momento: el cliente se entera mientras todavía puede comprar el producto, con un motivo real para decidir ahora. La única escasez que menciona es el stock que informó tu tienda. Nunca inventa plazos, reservas ni fechas de reposición.

No es una ruta ni una campaña de liquidación. Es una misión preconstruida con su propia configuración, disponible desde el plan Grow.

## Qué hace Últimas Unidades

Últimas Unidades ayuda a convertir el interés antes de que el producto se agote.

Puede:

- Empezar cuando el stock de un producto baja de más de 5 unidades a entre 1 y 5.
- Encontrar a los clientes que mostraron interés por ese producto exacto: sigue en su lista de deseos, o lo agregaron a un carrito o lo vieron en los últimos 14 días.
- Enviar un mensaje por cliente con el producto, su link y las unidades que quedan. Cuando queda una sola unidad, el mensaje habla de la última en lugar de dar un número.
- Revisar justo antes del envío que el producto siga a la venta, siga con poco stock y que ese cliente no lo haya comprado.
- Permitir que tu equipo revise y edite la configuración de la misión antes de habilitarla.

Un producto activa la misión una vez cada vez que se agota. Pasar de 5 a 3 y a 1 no envía mensajes nuevos. Solo puede activarla otra vez después de reponerse por encima de 5 y volver a bajar a 5 o menos.

La configuración exacta puede variar según cuenta, tienda conectada y estado de despliegue. Revisa la misión generada antes de habilitarla en lugar de asumir que todos los negocios tienen las mismas opciones.

## Cuándo usarla

Usa Últimas Unidades cuando los productos se agotan y los clientes que los estaban considerando se quedan sin ellos.

Encaja bien cuando:

- Tu catálogo tiene productos con stock limitado, como tandas pequeñas, talles sueltos o productos de temporada.
- Tu tienda informa cantidades de stock por producto o variante, no solo si está disponible.
- Los clientes navegan, agregan al carrito o guardan productos en una lista de deseos antes de decidir.
- Links, imágenes y precios de producto están lo suficientemente actualizados para enviar rápido.
- Quieres un recordatorio breve y concreto, no un mensaje amplio de merchandising.

Usa [Vuelta a Stock]({% link _journeys/back-in-stock-pounce.md %}) cuando el producto no está disponible y el momento que te importa es su regreso. Usa [Alerta de Baja de Precio]({% link _journeys/price-drop-pouncer.md %}) cuando el cambio que importa es el precio. Usa [Recuperación de Navegación]({% link _journeys/browse-recovery-playbook.md %}) o [Recuperador de Carritos con IA]({% link _journeys/ai-cart-saver-playbook.md %}) cuando el cliente dejó un producto o carrito y el stock no es el problema.

## Qué necesita antes del lanzamiento

Últimas Unidades depende de cantidades de stock, no solo de disponibilidad. Antes de habilitarla, confirma que Hellotext las recibe.

Hellotext lee cantidades de stock de estas plataformas:

- **Shopify:** actualizaciones de productos e inventario, para productos cuyo inventario sigue Shopify.
- **Tienda Nube:** actualizaciones de productos.
- **VTEX:** notificaciones de cambio de stock.
- **Fenicio:** la sincronización del catálogo, cuando cambia tu feed de productos.
- **Wix:** actualizaciones de inventario.

Un producto necesita una cantidad conocida antes de bajar. La primera cantidad que recibe Hellotext nunca cuenta como una baja, aunque ya sea baja. Un producto sin límite de stock, o que se puede vender sin stock, no tiene cantidad y no activa la misión.

Revisa también que:

- Nombres, imágenes, precios y links de producto estén actualizados.
- El interés de los clientes se registre en el producto correcto: listas de deseos, carritos o visitas al producto.
- Los perfiles del cliente con señales de interés estén suscritos, identificables y alcanzables.
- El canal esté conectado y listo.
- Los clientes tengan consentimiento y sean elegibles para el canal.
- Señales de compra u orden estén disponibles, para que la misión pueda omitir a clientes que ya compraron.

Para validar la configuración, usa [Verifica tus datos y señales después de configurar]({% link _integrations/verify-data-and-signals.md %}). Para tracking personalizado, usa [Seguimiento de eventos]({% link _developers/tracking-events.md %}).

## Cómo configurarla

Ve a **Misiones**, haz click en **Explorar misiones** y elige **Últimas Unidades**.

Revisa las tarjetas de la misión antes de habilitarla:

- **Canales de salida:** usa la selección automática o elige los canales permitidos. Esta configuración no conecta un canal ni reemplaza el consentimiento del cliente.
- **Audiencia:** incluye o excluye los grupos de clientes que podrán participar.
- **Descuentos:** desactivados por defecto. Las unidades que quedan suelen ser motivo suficiente para decidir, y un producto a punto de agotarse rara vez necesita un descuento. Si tu negocio lo prefiere, puedes activar ofertas de la tienda, incentivos de IA o un cupón creado en Hellotext.
- **Tono:** selecciona hasta tres tonos para orientar la voz del mensaje.

Revisa el resultado en **Playground**: comprueba el nombre y la imagen del producto, las unidades que quedan y la acción hacia la página del producto. Una vista previa ayuda a revisar el contenido; no confirma un envío ni reserva unidades.

Hellotext maneja automáticamente la señal de stock, la coincidencia con el interés del cliente, el momento del envío, la nueva revisión de stock y la comprobación de compra. Últimas Unidades no requiere un prompt, intenciones, pasos de ruta, esperas ni condiciones de salida. El límite de 5 unidades es fijo.

## Cómo funciona con misiones cercanas

Usa el momento para decidir qué misión debería ser dueña de él.

| Momento del cliente | Mejor opción |
| --- | --- |
| A un producto que le interesó al cliente le quedan pocas unidades | Últimas Unidades |
| Un producto que el cliente quería no estaba disponible y volvió | [Vuelta a Stock]({% link _journeys/back-in-stock-pounce.md %}) |
| Un producto que el cliente vio bajó de precio | [Alerta de Baja de Precio]({% link _journeys/price-drop-pouncer.md %}) |
| El cliente vio un producto disponible pero no agregó al carrito | [Recuperación de Navegación]({% link _journeys/browse-recovery-playbook.md %}) |
| El cliente agregó productos al carrito o checkout y se fue | [Recuperador de Carritos con IA]({% link _journeys/ai-cart-saver-playbook.md %}) o [Ruta Recuperador de Carritos]({% link _journeys/cart-saver-route.md %}) |
| El negocio quiere liquidar stock una vez con una audiencia seleccionada | Campaña |

Cuando un producto vuelve con pocas unidades, Vuelta a Stock avisa a los clientes que lo esperaban. Últimas Unidades deja fuera a quien recibió ese aviso por el mismo producto en los últimos 3 días, para que nadie reciba dos mensajes por el mismo producto.

## Cómo probarla

Prueba con un caso pequeño y realista antes de habilitarla ampliamente.

Usa un perfil del cliente de prueba que tenga consentimiento de canal, luego:

- Elige un producto con una cantidad de stock conocida de más de 5 unidades.
- Registra una señal de interés para ese perfil y producto: agrégalo a una lista de deseos o a un carrito, o visítalo.
- Revisa la actividad del perfil para confirmar que la señal corresponde al perfil y al producto correctos.
- En tu tienda, baja el stock del producto a 5 unidades o menos.
- Confirma que la misión cree una oportunidad para el perfil de prueba.
- Confirma que el mensaje use el producto, imagen, precio, link y unidades correctos.
- Confirma que la misión no envíe si el stock se repone por encima de 5 o el producto se agota antes del envío.
- Confirma que la misión no envíe si el cliente de prueba ya compró el producto.
- Envía una respuesta y confirma que llegue al Inbox si tu equipo debería manejar respuestas.

Si el tracking es personalizado, confirma que identificadores de producto, cantidades de stock, fechas e identificadores de cliente coincidan con lo que Hellotext espera.

## Por qué puede no enviar

Habilitar la misión no garantiza que cada producto con poco stock genere mensajes.

La misión puede no enviar cuando:

- Tu plataforma no informa cantidades de stock, o el stock del producto no tiene límite.
- La cantidad ya era baja la primera vez que la recibió Hellotext, o subió desde cero, en lugar de bajar desde más de 5.
- El producto ya activó la misión en este agotamiento y no se repuso por encima de 5 desde entonces.
- Ningún cliente tiene una señal de interés por ese producto dentro de la ventana que evalúa la misión.
- El cliente recibió un aviso de Vuelta a Stock por el mismo producto en los últimos 3 días.
- Al momento del envío, el producto se agotó, ya no está a la venta o se repuso por encima de 5 unidades.
- El cliente compró el producto, u otra variante de él, en los últimos 15 días o después de que se preparó el mensaje.
- El cliente ya recibió un mensaje de esta misión en los últimos 7 días, o se alcanzó el límite de contactos de ese período.
- El producto no tiene un link utilizable.
- El perfil no puede ser alcanzado en el canal seleccionado, o el cliente se dio de baja o no es elegible.
- El canal, remitente, plantilla de WhatsApp o formato de mensaje no está listo.
- Horarios de silencio u otra regla de envío demoran o bloquean el mensaje por más tiempo del que dura la oportunidad.

Para un diagnóstico paso a paso, usa [Soluciona una misión que no se disparó o no envió]({% link _journeys/troubleshoot-a-playbook-that-did-not-trigger-or-send.md %}).

## Qué revisar después del lanzamiento

Durante los primeros días, revisa:

- Qué productos activaron la misión y a cuántos clientes llegó cada uno.
- Cuántos mensajes se enviaron, omitieron, fallaron, recibieron clicks o convirtieron.
- Si los productos seguían disponibles cuando los clientes hicieron click.
- Si links, imágenes, precios y unidades que quedan fueron correctos.
- Respuestas, bajas y preguntas de soporte.
- Compras e ingresos atribuidos en el reporte de la misión.
- Si la misión se superpone con campañas, Vuelta a Stock, Recuperación de Navegación o recuperación de carrito.

Ajusta una cosa a la vez entre las tarjetas de la misión: canales de salida, audiencia, descuentos o tono. Revisa la vista previa después de tus cambios.

## Guías relacionadas

- [Biblioteca de misiones por objetivo]({% link _journeys/playbook-library-by-mission.md %})
- [Cómo habilitar una misión]({% link _journeys/how-to-enable-a-playbook.md %})
- [Cómo personalizar una misión de forma segura]({% link _journeys/how-to-customize-a-playbook-safely.md %})
- [Qué son las señales]({% link _journeys/what-are-signals.md %})
- [Cómo decide Hellotext si una misión puede enviar]({% link _journeys/how-hellotext-decides-whether-a-playbook-can-send.md %})
- [Soluciona una misión que no se disparó o no envió]({% link _journeys/troubleshoot-a-playbook-that-did-not-trigger-or-send.md %})
- [Verifica tus datos y señales después de configurar]({% link _integrations/verify-data-and-signals.md %})
- [Misión Vuelta a Stock]({% link _journeys/back-in-stock-pounce.md %})
- [Misión Alerta de Baja de Precio]({% link _journeys/price-drop-pouncer.md %})
- [Misión Recuperación de Navegación]({% link _journeys/browse-recovery-playbook.md %})
- [Misión Recuperador de Carritos con IA]({% link _journeys/ai-cart-saver-playbook.md %})
- [Reportes de misiones]({% link _analytics-reporting-attribution/playbook-reporting.md %})
