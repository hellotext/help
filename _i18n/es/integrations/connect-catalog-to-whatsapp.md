Integrar tu catálogo de productos con WhatsApp te permite transformar el chat en un canal de ventas completo. Una vez conectado, tus clientes podrán descubrir tus productos directamente en WhatsApp, agregar artículos al carrito sin salir de la conversación y completar el checkout dentro del propio chat, utilizando el proceso de compra de tu tienda (Shopify, VTEX, WooCommerce, Wix, etc.). Cada venta generará una orden real en tu eCommerce, igual que si la compra se hubiera hecho desde tu sitio web.

Esta experiencia más fluida, más rápida y sin fricciones suele traducirse en una mayor conversión y una compra mucho más cómoda para tus clientes.

## Requisitos previos

Antes de conectar tu catálogo, hay dos cosas importantes que debes tener en cuenta:

1. **Primero debes conectar tu eCommerce a Hellotext.**
   Esto permite sincronizar tus productos directamente desde tu tienda. Puedes integrar Shopify, VTEX, WooCommerce o Wix.
   Si aún no lo hiciste, entra en la sección *Integraciones* de tu cuenta de Hellotext y sigue la guía correspondiente. Antes de continuar, revisa la [sincronización del catálogo de productos]({% link _integrations/product-catalog-sync.md %}).

2. Si ya creaste un catálogo previamente para Hellotext, puedes utilizarlo sin ningún problema.
   Pero si todavía no tienes uno, deberás crear un catálogo nuevo en Meta para poder usarlo en WhatsApp.

A continuación te mostramos cómo hacerlo.

## Paso 1: Crear un catálogo nuevo en Meta

Si no tienes un catálogo creado, este será el primer paso. Es muy sencillo:

Entra a tu **[Business Manager de Meta](https://business.facebook.com/latest/settings/product_catalogs)**.

Asegúrate de seleccionar tu negocio en el menú lateral izquierdo.

En el menú lateral izquierdo, ve a **Fuentes de datos → Catálogos**.

<img src="images/integrations/whatsapp-catalog/es/no-catalog.jpeg" alt="" width="768" />

Haz clic en **Agregar** y selecciona **Crear catálogo nuevo**.

<img src="images/integrations/whatsapp-catalog/es/add-catalog.jpeg" alt="" width="768" />

Meta mostrará una ventana emergente. Elige **Continuar**, incluso si ya ves otros catálogos creados. Queremos asegurarnos de generar uno nuevo desde cero.

<img src="images/integrations/whatsapp-catalog/es/modal-continue.jpeg" alt="" width="768" />

En el campo **Nombre**, escribe **Hellotext Catalog**, deja el resto tal como está y haz clic en **Siguiente**.

<img src="images/integrations/whatsapp-catalog/es/name-catalog.jpeg" alt="" width="768" />

En la siguiente pantalla, Meta te pedirá conectar un origen de eventos (Pixel o SDK).
   Este paso **no es necesario para Hellotext**, así que haz clic en **Omitir**.

<img src="images/integrations/whatsapp-catalog/es/step-pixel-skip.jpeg" alt="" width="768" />

A continuación, Meta te preguntará cómo deseas subir productos al catálogo (lista de datos o carga manual).
   Tampoco es necesario configurarlo aquí, ya que Hellotext sincronizará los productos automáticamente.
   Haz clic nuevamente en **Omitir**.

<img src="images/integrations/whatsapp-catalog/es/step-products-skip.jpeg" alt="" width="768" />

En cuanto termines estos pasos, tu catálogo quedará creado y podrás avanzar al proceso de conexión con WhatsApp.

<img src="images/integrations/whatsapp-catalog/es/catalog-created.jpeg" alt="" width="768" />

Este catálogo será el que vincules luego durante la conexión con WhatsApp.

## Paso 2: Conectar WhatsApp y vincular el catálogo

Con el catálogo listo, ahora toca conectar tu número de WhatsApp Business a Hellotext y asociarlo a ese catálogo.

1. Visita **[nuestra guía para conectar WhatsApp]({% link _integrations/connect-whatsapp.md %})**.

2. Inicia el flujo habitual de conexión.

3. Cuando se te pregunte si deseas conectar un catálogo de WhatsApp, selecciona Sí. Si ya creaste el catálogo siguiendo esta guía, haz clic en “Ya creé el catálogo de Hellotext en Meta” para continuar.

4. Comienza el flujo en el *Embedded Signup* de Meta. En un momento del proceso, Meta te preguntará si deseas **importar un catálogo**. Selecciona **Sí**.

5. Allí verás la lista de catálogos disponibles en tu Business Manager. Elige **Hellotext Catalog**, el que creaste en el paso anterior.

6. Completa el proceso de registro (Embedded Signup) hasta el final.

Cuando termines, Hellotext comenzará a sincronizar tus productos automáticamente. A partir de ese momento podrás utilizarlos en misiones, campañas, conversaciones del Inbox, agentes de IA y recomendaciones de producto como [Recomendador Inteligente]({% link _journeys/smart-recommender-playbook.md %}).

## ¿Qué puedes esperar después?

Una vez que el catálogo está conectado:

* Tus clientes podrán ver productos y añadirlos al carrito directamente dentro de WhatsApp.
* Podrán pagar sin abandonar la conversación.
* El checkout utilizado será el de tu tienda, y cada pago generará una orden real en Shopify, VTEX, WooCommerce o la plataforma que tengas conectada.
* Podrás aprovechar el catálogo en todas las funciones de Hellotext que lo requieren: misiones, campañas, agentes de IA, recomendaciones automáticas, etc.

## Cuando un producto del carrito ya no está disponible

WhatsApp muestra los productos que Meta tiene en tu catálogo, y Meta puede tardar unos minutos en ponerse al día con tu tienda. Por eso, un cliente puede añadir un producto que se agotó hace un momento. Cuando llega un carrito, Hellotext revisa si cada producto sigue disponible antes de preparar el checkout:

* **Todo está disponible:** el cliente recibe el enlace de checkout del carrito completo.
* **Algunos productos no están disponibles:** el enlace incluye solo los productos que se pueden comprar. El mensaje indica el total sin los demás y los menciona uno por uno con el motivo: agotado, ya no está a la venta o un producto que no pudimos identificar.
* **Nada está disponible:** no se envía enlace de checkout. Si un agente de IA atiende la conversación, le dice al cliente qué productos no están disponibles y le ofrece una alternativa.

### Productos parecidos a los que quedaron fuera

Cuando el enlace deja productos fuera, el cliente recibe justo después un carrusel con hasta cinco productos que puede comprar en su lugar. Por cada producto que quedó fuera, Hellotext busca:

1. **Otras variantes del mismo producto**, como otra talla u otro color.
2. **Productos parecidos de la misma categoría**, con un precio hasta un 30 % mayor o menor que el original, para no reemplazar un producto económico por uno caro.

Cada sugerencia tiene stock, está a la venta y está en tu catálogo de WhatsApp, y ninguna está ya en el carrito del cliente. Cuando quedan fuera varios productos, cada uno tiene su lugar en el carrusel. Si se encuentran menos de dos sugerencias, no se envía el carrusel, porque los carruseles de WhatsApp necesitan al menos dos productos.
