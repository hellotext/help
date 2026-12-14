Cuando conectas tu tienda VTEX a Hellotext con nuestra aplicación Exchange, puedes:

- Sincronizar datos de clientes en perfiles de cliente para que Hellotext pueda usarlos en segmentación, mensajería, misiones y reportes.
- Instalar el píxel de Hellotext para rastrear actividad de clientes en tu sitio web y convertir esa actividad en señales para atribución, recomendaciones, misiones, campañas y medición de ROI.

### Lo que necesitarás

- Una cuenta de Hellotext.
- URI base de la API (por ejemplo: `https://hellotext.myvtex.com/` o `hellotext`)
- Una cuenta de VTEX
- Una clave de aplicación y un token de aplicación de VTEX

### Configurar la autenticación

#### Claves de aplicación de VTEX

La página Mis Claves en VTEX muestra todas las claves de aplicaciones internas. Para acceder a esta página, ve a **Configuración de la cuenta** > haz clic en **Claves de API**, y luego en **Generar clave**.

<img src="images/integrations/vtex/en/installation.png" alt="" width="768" />

#### Generar una nueva clave de aplicación

Las claves de aplicación permiten que el sistema externo acceda a tu cuenta, por lo que tu cuenta de VTEX debe tener este rol: License Manager / Control de acceso a Servicios / Guardar usuario.

1. Haz clic en el botón Generar nueva.
2. En el campo Etiqueta, ingresa el propósito de la clave de aplicación. Esto te ayudará a identificar fácilmente la clave de Hellotext si tienes otras claves de API internas.
3. Agrega **Roles** haciendo clic en ellos para otorgar privilegios de administrador a la clave de API.
4. Haz clic en Generar.
5. Verás un enlace generado al token. Copia la URL y pégala en el navegador para obtener la clave y el token de aplicación.
6. Copia la Clave y el Token de Aplicación y guárdalos en un lugar seguro. Solo se muestran una vez.

#### Agregar las credenciales en Hellotext

1. Inicia sesión en Hellotext y ve a la cuenta de negocio en la que deseas integrar la tienda VTEX.
2. Ve a Configuración > Integraciones y haz clic en Nueva integración.
3. Elige VTEX en la lista de integraciones disponibles.

Sigue el asistente para configurar tu cuenta. Asegúrate de copiar y pegar la App Key y el App Token.

#### Configuración de Dominio

En este paso, se te pedirá elegir el dominio principal de la tienda para tu aplicación cuando tengas múltiples dominios conectados a tu cuenta de VTEX. Asegúrate de seleccionar exactamente el dominio donde está alojado tu catálogo.

Basado en el dominio que elijas, Hellotext construirá las URLs de Productos y SKUs para los Agentes de IA.

<a name="sales-channels"></a>

#### Canales de venta

Después del dominio, el asistente muestra los canales de venta de tu cuenta de VTEX, es decir, sus políticas comerciales. Hellotext importa los pedidos de todos tus canales. En este paso eliges a los clientes de qué canales pueden contactar tus campañas y misiones:

- **Canal activado**: los clientes que llegan por ese canal pueden recibir tus campañas y misiones.
- **Canal desactivado**: sus pedidos se siguen importando, pero los clientes nuevos que llegan por ese canal no reciben tus campañas ni misiones. Un cliente que ya podía recibirlas porque llegó por otro canal las sigue recibiendo.

Todos los canales empiezan activados. El canal de tu sitio web lleva la etiqueta **Sitio web** y siempre queda activado. Desactiva los canales por los que venden otros, como Falabella o Mercado Libre, cuando sus compradores no aceptaron que tu marca los contacte.

Debajo de cada canal ves quién lo activó o desactivó por última vez y cuándo. **Activado por defecto** indica un canal que nadie eligió todavía, y **Desactivado por el equipo de Hellotext**, uno que desactivamos a tu pedido antes de que existiera este paso. Un canal que agregues después en VTEX empieza activado.

Para continuar, marca la casilla de confirmación y haz clic en **Continuar**. Con ella confirmas que tienes autorización para decidir en nombre de tu negocio y aceptas la responsabilidad sobre a quién contactan tus campañas y misiones según los canales que activas y desactivas. Hellotext guarda quién hizo cada cambio, cuándo y desde qué dirección IP.

Para cambiar tus canales después de terminar la configuración, escribe a [soporte](mailto:support@hellotext.com).

<a name="checkout"></a>

#### Seguimiento del Embudo de Checkout

El píxel de Hellotext rastrea la actividad en la tienda, pero no puede ejecutarse dentro del módulo de checkout de VTEX, ya que es una aplicación separada. Para capturar la identidad del comprador durante el checkout (email, teléfono, nombre) y habilitar la atribución de checkouts abandonados, agrega el script de checkout de Hellotext a tu tienda.

1. Ve al panel de administración de VTEX. Por ejemplo: `shop.myvtex.com/admin`. Reemplaza `shop` con el nombre de tu cuenta VTEX.
2. En el menú de la izquierda, desplázate hasta **Configuración de la Tienda** > **Checkout** > haz clic en **Configuración**.
3. En la página de configuración de Checkout, haz clic en el **ícono de engranaje** de la configuración del sitio que deseas editar.
4. Haz clic en la pestaña **Código** en la parte superior de la página.
5. En la lista de archivos, selecciona **checkout6-custom.js**.
6. Pega el siguiente código al principio del archivo, antes de cualquier código que ya tenga, para que un error en ese código no impida que se ejecute:

```javascript
// Hellotext Checkout Funnel
(function () {
  var script = document.createElement("script");
  script.src =
    "https://cdn.jsdelivr.net/npm/@hellotext/vtex-checkout@1/dist/funnel.js";
  script.onload = function () {
    Hellotext.initialize("YOUR_BUSINESS_ID");
  };
  document.head.appendChild(script);
})();
```

7. Reemplaza `YOUR_BUSINESS_ID` con tu ID de negocio de Hellotext, que puedes encontrar en **Configuración** > **Negocio** en tu panel de Hellotext.

Haz clic en **Guardar**.

Si tu tienda personaliza el checkout con la app **Checkout UI Custom**, pega el código en esa app: ve a **Store Settings** > **Storefront** > **Checkout UI Custom**, abre la pestaña **JavaScript**, pega el código y haz clic en **Publish**. La app reemplaza checkout6-custom.js por el suyo, así que el código pegado a mano en el archivo se pierde la próxima vez que la app publica. Si tus desarrolladores personalizan el checkout con la app **Checkout UI Settings**, deben agregar el código allí, porque esa app reemplaza los archivos editados en el panel.

Una vez guardado, Hellotext identificará a los compradores en cuanto ingresen su email o teléfono durante el checkout, incluso si no completan la compra.

Para más información, consulta el código fuente de <a href="https://github.com/hellotext/vtex-checkout">vtex-checkout</a>.

#### Instalación del Pixel

En este paso, Hellotext detecta con qué tecnología está construida tu tienda VTEX y te muestra la instalación que le corresponde:

- **Store Framework (VTEX IO)**: instalas la aplicación de Hellotext desde tu VTEX Admin.
- **Legacy CMS**: pegas el script de Hellotext en las plantillas de tu tienda. Sigue los pasos de [Instalación en tiendas con Legacy CMS](#legacy-cms).

Si el asistente muestra una instalación que no corresponde a tu tienda, usa el enlace que aparece debajo de los pasos para cambiar a la otra.

Instalar el píxel desbloquea información de comportamiento sobre lo que hacen tus clientes en el sitio web, incluyendo:

- Vistas de página
- Vistas de productos
- Modificaciones del carrito (agregados o eliminaciones)
- Realización de pedidos

<a name="legacy-cms"></a>

#### Instalación en tiendas con Legacy CMS

VTEX no carga aplicaciones en las tiendas construidas con Legacy CMS, así que la aplicación de Hellotext no llega a sus páginas aunque esté instalada. En su lugar, agrega el script de Hellotext a las plantillas de tu tienda:

1. En tu VTEX Admin, ve a **Storefront** > **Layout** > **CMS** > **HTML Templates**.
2. Abre el subtemplate que se incluye en todas las páginas, por ejemplo el header o el que carga los scripts de tu tienda. Si no tienes uno compartido, repite estos pasos en cada plantilla de página.
3. Pega el siguiente código dentro del `<head>` o justo antes de `</body>`:

```html
<!-- Hellotext -->
<script>
  ;(function () {
    var script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/@hellotext/vtex-legacy-cms@1/dist/storefront.js'
    script.onload = function () {
      HellotextLegacyCMS.initialize('YOUR_BUSINESS_ID')
    }
    document.head.appendChild(script)
  })()
</script>
```

4. Reemplaza `YOUR_BUSINESS_ID` con tu ID de negocio de Hellotext, que puedes encontrar en **Configuración** > **Negocio** en tu panel de Hellotext. El asistente de configuración te muestra el código con tu ID ya incluido.
5. Guarda la plantilla.

El script rastrea las vistas de página, las vistas de productos y los cambios en el carrito, e identifica a los clientes que inician sesión. También muestra las alertas de Hellotext, atribuye a Hellotext los pedidos que llegan desde tus campañas y permite agregar productos al carrito desde los carruseles del webchat.

No pegues este script en el checkout. El checkout usa el script de [Seguimiento del Embudo de Checkout](#checkout).

Para más información, consulta el código fuente de <a href="https://github.com/hellotext/vtex-legacy-cms">vtex-legacy-cms</a>.

#### Instalación automática de Push

La integración de Hellotext con VTEX también instala y configura las notificaciones push mediante su píxel en la tienda. Push está disponible en Pro y Enterprise. Completa la instalación del píxel anterior; no necesitas subir otro worker ni agregar otra inicialización de Hellotext.js.

La instalación automática de Push funciona con la aplicación de Hellotext en tiendas con Store Framework. El script para tiendas con Legacy CMS no instala las notificaciones push.

Si instalaste el píxel antes de que Push estuviera disponible, asegúrate de que la app de Hellotext esté actualizada y espera a que el píxel actualizado llegue a la tienda publicada. Sigue [Configura las notificaciones push]({% link _integrations/setup-push-notifications.md %}) para agregar controles de suscripción y verificar la configuración.

<a name="affiliate"></a>

#### Configuración de Afiliado

En este paso, se te pedirá configurar Hellotext como un afiliado en tu cuenta de VTEX.
Esto permite a Hellotext recibir notificaciones en tiempo real sobre cambios en tu catálogo, incluyendo cambios de precio, inventario o productos añadidos o eliminados de la tienda, ayudando a mantener las recomendaciones precisas y actualizadas.

1. Ve a tu panel de administración en VTEX, por ejemplo: `shop.myvtex.com/admin`. Reemplaza `shop` con el nombre de tu cuenta VTEX.
2. En el menú lateral izquierdo, desplázate hacia abajo hasta **Store Settings** > **Orders** y haz clic en **Settings**.
3. En la página de configuración de Orders, junto a la pestaña **General**, haz clic en **Affiliates**.
4. Haz clic en el botón **New Affiliate** en la parte superior derecha de la página.

Completa el formulario de Afiliado con la siguiente información:

- Nombre: **Hellotext**
- ID: Cualquier identificador de tu elección. VTEX limita los identificadores a 3 caracteres. Esto te ayudará a identificar rápidamente Hellotext si tienes varios afiliados.
- Canal de venta: Selecciona el canal de ventas del cual quieres que Hellotext reciba notificaciones. Escribe `1`, que es tu canal principal.
- Nota: Si tienes catálogos en múltiples canales de venta, debes repetir este proceso para todos los canales activos donde esté tu catálogo.
- Email: Escribe **[support@hellotext.com](mailto:support@hellotext.com)**
- Search Endpoint: Este se te mostrará en el Setup Wizard.

Una vez completado, haz clic en Guardar.

Para más información, consulta la configuración de afiliados en VTEX:
[https://help.vtex.com/docs/tutorials/configuring-affiliates](https://help.vtex.com/docs/tutorials/configuring-affiliates)

Cuando la conexión esté lista, revisa la [sincronización del catálogo de productos]({% link _integrations/product-catalog-sync.md %}) para comprobar la identidad, variantes, precios, imágenes y disponibilidad antes de lanzar misiones basadas en productos.
