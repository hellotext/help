Si tienes una tienda Shopify, conéctala a Hellotext antes de lanzar misiones, rutas, capturas, campañas o reportes que dependan de la actividad de la tienda.

Al conectar Shopify, Hellotext puede crear y actualizar perfiles de cliente a partir de actividad de comercio, recibir señales de tu tienda y ayudar a atribuir resultados después de los mensajes.

Las siguientes actividades pueden rastrearse automáticamente:

- Productos vistos.
- Carritos abandonados.
- Actualizaciones de carrito.
- Órdenes completadas.
- Órdenes actualizadas.
- Órdenes reembolsadas.

Con esta información, Hellotext puede crear perfiles de cliente más completos, crear segmentos, disparar misiones o rutas, segmentar campañas y medir qué pasa después de cada mensaje.

## Antes de empezar

Asegúrate de tener:

- Acceso de administrador a la tienda Shopify que quieres conectar.
- Acceso al negocio de Hellotext donde debería aparecer la tienda.
- Permiso para instalar apps desde Shopify App Store.
- Tiempo para hacer una prueba pequeña después de completar la conexión.

Si vas a usar opt-in en checkout de Shopify, revisa esa configuración de captura después de conectar la tienda.

## Conecta tu tienda Shopify

Desde el panel de Hellotext, ve a *Ajustes* y haz clic en *Integraciones*.

Haz clic en *Shopify*. Hellotext te enviará a Shopify App Store para instalar la app de Hellotext.

Haz clic en *Instalar* para agregar la app de Hellotext a tu tienda Shopify. Si todavía no iniciaste sesión en Shopify, Shopify te pedirá que lo hagas primero.

Revisa los permisos solicitados por la app de Hellotext y luego haz clic en *Instalar app* para autorizar la integración.

Después de autorizar, Shopify te redirige de vuelta a Hellotext.

Hellotext te muestra los [canales de venta](#sales-channels) de tu tienda. Elige a los clientes de qué canales pueden contactar tus campañas y misiones, marca la casilla de confirmación y haz clic en *Continuar*.

Si Hellotext pregunta si quieres importar clientes existentes de Shopify, elige la opción que coincida con tu plan de lanzamiento. Importar clientes existentes puede ayudarte a empezar con más perfiles de cliente y contexto histórico, pero igual deberías confirmar consentimiento antes de enviar mensajes.

Si inicias una importación, no necesitas esperar en la página hasta que termine. Completa el flujo y vuelve a *Ajustes* > *Integraciones* para revisar el estado de la integración.

Si ves tu tienda Shopify listada como conectada, la integración está lista.

<a name="sales-channels"></a>

## Canales de venta

Tu tienda Shopify vende por varios canales: tu tienda online, el punto de venta y apps como Facebook & Instagram, Google & YouTube o TikTok. Hellotext importa los pedidos de todos tus canales. En *Canales de venta* eliges a los clientes de qué canales pueden contactar tus campañas y misiones:

- **Canal activado**: los clientes que llegan por ese canal pueden recibir tus campañas y misiones.
- **Canal desactivado**: sus pedidos se siguen importando, pero los clientes nuevos que llegan por ese canal no reciben tus campañas ni misiones, aunque hayan aceptado recibir marketing en Shopify. Un cliente que ya podía recibirlas porque llegó por otro canal las sigue recibiendo.

Todos los canales empiezan activados. *Online Store*, el canal de tu tienda online, lleva la etiqueta *Sitio web* y siempre queda activado. Desactiva un canal cuando sus compradores no aceptaron que tu marca los contacte.

Si una app crea pedidos en tu tienda a través de la API de Shopify, como un ERP o tu propio sistema de pedidos, aparece como un canal más cuando llega su primer pedido, y empieza activada.

Debajo de cada canal ves quién lo activó o desactivó por última vez y cuándo. Cuando ya decidiste sobre algún canal, *Activado por defecto* indica uno que nadie eligió todavía.

Para guardar, marca la casilla de confirmación y haz clic en *Continuar*. Con ella confirmas que tienes autorización para decidir en nombre de tu negocio y aceptas la responsabilidad sobre a quién contactan tus campañas y misiones según los canales que activas y desactivas. Hellotext guarda quién hizo cada cambio, cuándo y desde qué dirección IP.

### Cambia tus canales después

Ve a *Ajustes* > *Integraciones*, abre el menú de tres puntos de tu tienda Shopify y haz clic en *Canales de venta*. Activa o desactiva los canales, marca la casilla de confirmación y haz clic en *Guardar*.

Si conectaste tu tienda antes de que existiera este paso, Hellotext necesita un permiso más de Shopify para ver todos tus canales, y *Canales de venta* muestra el aviso *Falta un permiso de Shopify*. Haz clic en *Actualizar permisos* y aprueba los permisos en Shopify. Mientras tanto, la lista muestra los canales de los pedidos que ya recibimos.

## Instalación automática de Push

Conectar Shopify mediante la integración de Hellotext instala y configura automáticamente las notificaciones push en tu tienda. Push está disponible en Pro y Enterprise. No necesitas subir un archivo de service worker ni agregar otra inicialización de Hellotext.js.

Si tu tienda ya estaba conectada, asegúrate de que su app de Hellotext esté actualizada y recarga el sitio publicado cuando la actualización esté disponible. Después, sigue [Configura las notificaciones push]({% link _integrations/setup-push-notifications.md %}) para agregar controles de suscripción si hacen falta y verificar la configuración.

## Verifica la conexión

Antes de lanzar una misión o campaña amplia, haz una prueba completa en pequeño.

Revisa que:

- Un perfil de cliente de prueba aparece en Hellotext.
- Una vista de producto, actualización de carrito, orden u otra actividad esperada aparece en el perfil de cliente correcto.
- Productos, totales de orden, detalles de carrito y timestamps se ven correctos.
- El perfil de cliente tiene consentimiento para el canal que planeas usar.
- Los reportes y atribución pueden ver la actividad de prueba esperada.

Sigue leyendo: [Verifica tus datos y señales después de configurar]({% link _integrations/verify-data-and-signals.md %}).

## Próximos pasos

Después de conectar Shopify, usa la actividad de la tienda como señales para segmentos, misiones, rutas, segmentación de campañas, contexto del Inbox y reportes.

Próximos pasos útiles:

- Revisa la [sincronización del catálogo de productos]({% link _integrations/product-catalog-sync.md %}).
- Configura el [opt-in en checkout de Shopify]({% link _captures/shopify-checkout.md %}).
- Revisa [a quién puedes escribirle]({% link _audience/consent-and-subscriber-status.md %}).
- Elige tu [primera misión]({% link _journeys/choose-your-first-playbook.md %}).
- Revisa el [checklist antes de enviar]({% link _getting-started/go-live-checklist.md %}).
