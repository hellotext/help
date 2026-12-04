Configura un remitente de correo para enviar mensajes desde Hellotext con una dirección del dominio de tu negocio, como `support@acme.com`.

Elegirás el nombre y la dirección del remitente, agregarás tres registros DKIM y un registro DMARC en la configuración DNS de tu dominio y esperarás a que se complete la verificación. Una vez verificado el dominio, Hellotext activa el canal de correo electrónico del remitente. Si quieres, también puedes reenviar a Hellotext la casilla de esa dirección para que los correos que te envían tus clientes lleguen al Inbox.

Esta guía explica la configuración en Hellotext y los cambios que debe realizar quien administra tu dominio. También muestra cómo reenviar tu casilla, volver a consultar las instrucciones DNS, agregar otro remitente y resolver problemas habituales de configuración.

<div class="note">
  El envío de correos está disponible en el plan Enterprise. Debes ser Dueño o Administrador del negocio en Hellotext para configurar el remitente.
</div>

## Antes de comenzar

Ten preparado lo siguiente:

- **El negocio correcto en Hellotext.** Selecciona el negocio que enviará los correos. Un dominio de envío puede pertenecer a un solo negocio de Hellotext a la vez.
- **Una suscripción activa con correo electrónico habilitado.** Si la opción Correo electrónico no está disponible, revisa tu plan con el dueño del negocio o con el soporte de Hellotext.
- **El correo de tu cuenta de Hellotext verificado.** Debes verificar la dirección que usas para iniciar sesión en Hellotext antes de configurar una integración.
- **Un dominio que tu negocio controle.** Por ejemplo, si quieres enviar desde `support@acme.com`, necesitas acceso a la configuración DNS de `acme.com`.
- **Permiso para agregar registros DNS.** Puedes hacerlo con tu propio acceso o pedir ayuda a la persona o agencia que administra tu dominio.
- **Un nombre y una dirección de correo para el remitente.** Elige datos que tus clientes puedan reconocer cuando reciban un mensaje.

Tu proveedor de DNS es el servicio que administra los registros DNS de tu dominio. Puede ser la empresa donde registraste el dominio, un servicio como Cloudflare o un proveedor que utiliza quien administra tu sitio web. Haber comprado el dominio a una empresa no significa necesariamente que esa empresa siga administrando su DNS.

Si otra persona administra el dominio, puedes completar el formulario del remitente y compartir los registros DNS con ella. Podrá publicarlos sin iniciar sesión en Hellotext.

### ¿Qué pasa con tu casilla de correo actual?

Tu casilla y tu proveedor de correo actuales pueden seguir funcionando mientras Hellotext envía desde la dirección de tu negocio. Los registros DNS de esta guía autorizan el envío de correos. Al agregarlos, no se importa tu casilla, no se copian tus correos anteriores ni se trasladan los mensajes entrantes desde tu proveedor actual.

No necesitas ingresar la contraseña de tu casilla para realizar esta configuración. Hellotext se encarga de registrar el dominio de envío y muestra los registros DNS que necesitas.

Mantén la configuración actual de recepción de correo. Este asistente no te pide cambiar los registros MX del dominio. Si también quieres que los correos nuevos enviados directamente a una dirección como `support@acme.com` lleguen al Inbox de Hellotext, reenvía esa casilla a Hellotext como se explica en el paso 4, **Recibe correos en Hellotext**. Tu casilla sigue recibiendo todos los correos como hasta ahora; Hellotext recibe una copia.

## Elige el nombre y la dirección del remitente

El formulario del remitente contiene dos campos:

| Campo | Qué ingresar | Ejemplo |
| --- | --- | --- |
| **Nombre del remitente** | El nombre que los clientes deben ver junto a la dirección de correo. Usa el nombre de tu negocio, un nombre de equipo reconocible o el nombre de una persona junto al del negocio. | `Soporte de Acme` o `Sofía de Acme` |
| **Correo del remitente** | La dirección completa desde la que quieres enviar, con un dominio que tu negocio controle. | `support@acme.com` |

Ingresa la dirección de correo completa, incluida la parte anterior a `@`. Hellotext obtiene el dominio de envío a partir de esa dirección, por lo que no hay un campo de dominio separado que debas completar.

Por ejemplo:

| Correo del remitente | Dominio que Hellotext te pedirá verificar |
| --- | --- |
| `support@acme.com` | `acme.com` |
| `sales@acme.com` | `acme.com` |
| `orders@mail.acme.com` | `mail.acme.com` |

Elige el dominio con cuidado. Una dirección que utiliza un subdominio, como `orders@mail.acme.com`, genera instrucciones de configuración para ese subdominio. Revisa el dominio que aparece en la siguiente pantalla antes de publicar sus registros.

Una dirección personal que termina en `@gmail.com`, `@outlook.com` u otro dominio compartido de un proveedor no sirve para este proceso: no puedes publicar los registros necesarios en un dominio que pertenece a ese proveedor. Usa una dirección del dominio de tu negocio.

## 1. Abre la configuración de correo electrónico

1. Inicia sesión en Hellotext y selecciona el negocio correcto.
2. Abre **Ajustes**.
3. Selecciona **Integraciones**.
4. Haz clic en **Explorar integraciones**.
5. En **Comunicación**, selecciona **Correo electrónico**.

La primera pantalla se titula **Configura tu remitente de correo**.

Si Correo electrónico aparece pero no se puede seleccionar, pide al dueño del negocio que revise si la suscripción tiene habilitado el correo electrónico. Si no puedes acceder a la configuración como integrante del equipo, pide a un Dueño o Administrador que la complete.

## 2. Agrega los datos del remitente

1. Ingresa el **Nombre del remitente**.
2. Ingresa el **Correo del remitente**.
3. Revisa que ambos campos estén bien escritos, especialmente el dominio después de `@`.
4. Haz clic en **Siguiente**.

Hellotext guarda el remitente y solicita los registros DNS de su dominio. Cuando el registro se completa correctamente, la siguiente pantalla se titula **Verifica tu dominio de envío**.

El dominio aparece en las instrucciones de esa página. Confirma que coincida con la dirección que querías usar. Si es incorrecto, selecciona **Atrás** para volver al formulario del remitente y corregir la dirección antes de continuar.

Si aparece un error en el formulario, sigue el mensaje que se muestra. Debes corregir una dirección inválida o completar el nombre del remitente antes de continuar. Los conflictos de dominio y los errores de registro se explican en la sección de solución de problemas más abajo.

## 3. Agrega los registros DNS

La página **Verifica tu dominio de envío** muestra tres registros DKIM y, debajo de ellos, un registro **DMARC**. Cada registro tiene un **Tipo**, un **Nombre** y un **Valor**.

DKIM ayuda a los servicios de correo que reciben los mensajes a verificar que los envíos realizados con tu dominio estén autorizados. Publicar los registros DKIM también permite al servicio de envío comprobar que controlas el dominio.

### Relaciona los campos de Hellotext con los de tu proveedor de DNS

Los proveedores de DNS usan distintos nombres para los mismos campos. Usa esta tabla al crear cada registro:

| En Hellotext | Nombre habitual en tu proveedor de DNS | Qué ingresar |
| --- | --- | --- |
| **Tipo** | Tipo o Tipo de registro | Elige **CNAME** para los registros DKIM y **TXT** para el registro DMARC. |
| **Nombre** | Nombre, Host o Nombre de host | Usa el nombre del registro que muestra Hellotext, teniendo en cuenta si tu proveedor agrega el dominio automáticamente. |
| **Valor** | Valor, Destino o Apunta a | Copia el valor completo que aparece para ese mismo registro. |

Crea cada registro por separado. Mantén juntos el nombre y el valor de cada registro; no combines los tres valores en una sola entrada.

### Publica los registros DKIM

1. Abre tu proveedor de DNS en otra pestaña del navegador e inicia sesión.
2. Selecciona el dominio cuyos registros DNS necesitas administrar.
3. Abre la sección de registros DNS.
4. Agrega un registro nuevo y elige **CNAME**.
5. Copia el **Nombre** del primer registro de Hellotext en el campo de nombre o host del proveedor.
6. Copia el **Valor** correspondiente en el campo de destino o valor del proveedor.
7. Si debes completar un campo TTL, usa el valor predeterminado o automático del proveedor, a menos que quien administra tu dominio haya indicado otro valor.
8. Guarda el registro.
9. Repite el proceso con el segundo y el tercer registro de Hellotext.
10. Revisa las entradas guardadas y confirma que los tres nombres apunten a sus valores correspondientes.

Copia los valores de tu propia página de configuración en Hellotext. Un ejemplo de otra guía, otro negocio o una configuración anterior puede no coincidir con los registros que necesita este remitente.

### Comprueba si tu proveedor agrega el dominio automáticamente

Algunos proveedores esperan el nombre completo del registro; otros agregan el dominio a lo que ingreses. Por ejemplo, un nombre que se muestra como `example-token._domainkey.acme.com` puede tener que ingresarse como `example-token._domainkey` cuando editas la zona DNS de `acme.com`.

Revisa el nombre completo resultante después de guardar. Debe coincidir con el que muestra Hellotext, sin que el dominio aparezca dos veces al final. Conserva la parte `_domainkey` y su guion bajo.

El token de este ejemplo es ilustrativo. Usa siempre el nombre real del registro que muestra Hellotext.

### Si usas Cloudflare

Configura estos registros CNAME como **Solo DNS (DNS only)**. El proxy de Cloudflare está destinado al tráfico web y no debe estar habilitado para los registros de verificación de correo. Consulta las [limitaciones del proxy de Cloudflare](https://developers.cloudflare.com/dns/proxy-status/limitations/) y sus [instrucciones para administrar registros DNS](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/).

### Agrega el registro DMARC

Debajo de los registros DKIM, la página muestra un registro **DMARC**:

| Tipo | Nombre | Valor |
| --- | --- | --- |
| **TXT** | `_dmarc.` seguido de tu dominio de envío, como `_dmarc.acme.com` | `v=DMARC1; p=reject;` |

Gmail y Yahoo exigen un registro DMARC a los dominios que hacen envíos masivos, como las campañas. Sin él, tus campañas pueden llegar a spam o ser rechazadas. DMARC también indica a los servicios de correo que rechacen los mensajes que se hacen pasar por tu dominio.

Hellotext no necesita el registro DMARC para verificar el remitente, pero publícalo antes de enviar campañas.

1. En tu proveedor de DNS, agrega un registro nuevo y elige **TXT**.
2. Ingresa el **Nombre** que muestra Hellotext. Si tu proveedor agrega el dominio automáticamente y estás editando la zona DNS de `acme.com`, ingresa `_dmarc` para un remitente de `acme.com`, o `_dmarc.mail` para un remitente de `mail.acme.com`.
3. Ingresa el **Valor** tal como aparece, sin comillas, salvo que tu proveedor las exija.
4. Guarda el registro.

Antes de publicarlo, revisa lo siguiente:

- **El dominio ya tiene un registro DMARC.** Busca un registro TXT llamado `_dmarc` en el dominio de envío cuyo valor comience con `v=DMARC1`. Si existe, mantenlo y no agregues el de Hellotext: un dominio con dos registros DMARC se trata como si no tuviera ninguno.
- **Otros servicios envían correos desde el mismo dominio.** `p=reject` pide a los servicios de correo que rechacen cualquier correo de este dominio que no supere la autenticación. Si tu proveedor de correo, tu sistema de facturación u otra herramienta también envían desde este dominio, confirma con quien administra tu dominio que esos servicios estén autenticados antes de publicarlo. Usar un subdominio exclusivo para Hellotext, como `mail.acme.com`, evita afectarlos.

### Conserva tus otros registros DNS

Agrega los registros de Hellotext junto a tu configuración DNS existente. El asistente no te pide reemplazar los registros de tu sitio web, cambiar los servidores de nombres ni eliminar registros que utiliza tu proveedor de correo actual.

Si tu proveedor indica que ya existe un registro con el mismo nombre, compara su tipo y destino con las instrucciones de Hellotext. Es posible que ya exista un registro que coincida exactamente. Si el destino es distinto o no sabes para qué se usa el registro existente, consulta a quien administra tu dominio antes de reemplazarlo.

Mantén publicados los registros de Hellotext mientras uses el remitente. Siguen formando parte de la configuración de autenticación de correo del dominio después de la verificación inicial.

## 4. Recibe correos en Hellotext (opcional)

Después de agregar los registros DNS, vuelve a Hellotext y haz clic en **Continuar**. La siguiente página se titula **Recibe correos en Hellotext**.

Usa este paso si quieres que los correos que tus clientes envían a la dirección del remitente, como las consultas nuevas que escriben a `support@acme.com`, lleguen al Inbox de Hellotext como conversaciones. Si solo necesitas enviar correos, haz clic en **Continuar** y pasa al paso 5. Puedes volver a esta página cuando quieras.

Funciona con un reenvío: conservas tu casilla y tu proveedor de correo actuales, y configuras la casilla para que reenvíe una copia de cada correo entrante a una dirección privada que Hellotext muestra en esta página. Tu casilla conserva todos los correos, y no cambias los registros MX ni compartes la contraseña de tu casilla.

<div class="note">
  Recibir correos forma parte del canal de correo electrónico, así que requiere el mismo plan que el envío. Los correos reenviados se convierten en conversaciones una vez verificado el dominio del remitente. Hasta entonces, esta página solo confirma que están llegando.
</div>

### Copia tu dirección de reenvío

La dirección aparece en **Dirección de reenvío** y tiene un formato como `in-1kq.0x7f3k9…@replies.hellotext.com`. Usa el botón de copiar que está junto a ella en lugar de escribirla. Hasta que llega el primer correo, la página indica que todavía no se recibió ninguno.

<figure class="ht-editorial-visual ht-editorial-visual--screenshot" data-email-figure="forwarding-address" aria-label="Copia la dirección de reenvío">
  <div class="ht-editorial-visual__stage">
    <div class="ht-editorial-visual__image-frame" style="max-width: 679px; width: fit-content; margin: 0 auto;">
      <img class="ht-editorial-visual__image" src="/images/editorial/email-forwarding-20261130/forwarding-address-es.png" srcset="/images/editorial/email-forwarding-20261130/forwarding-address-es.png 4x" width="2645" height="2270" style="width: auto; margin: 0 auto;" loading="lazy" decoding="async" alt="Página Recibe correos en Hellotext de un remitente de ejemplo, con su dirección de reenvío, el enlace Cambiar dirección y un aviso de que todavía no llegaron correos." />
    </div>
  </div>
  <figcaption class="ht-editorial-visual__caption">Interfaz real con datos ficticios: la dirección de reenvío que debes pegar en la configuración de reenvío de tu casilla.</figcaption>
</figure>

Cada remitente tiene su propia dirección de reenvío. Reenvía cada casilla a la dirección que se muestra para su propio remitente: reenviar `support@acme.com` a la dirección de otro remitente, como `news@acme.com`, no configura `support@acme.com`.

Trata la dirección de reenvío como una contraseña. Cualquier persona que la conozca puede enviar correos a tu Inbox. No la publiques ni la compartas fuera de las personas que configuran tu casilla. Si se expone, cámbiala como se explica más abajo.

### Reenvía desde Gmail o Google Workspace

Inicia sesión en Gmail con la casilla de la dirección del remitente, por ejemplo `support@acme.com`.

1. Haz clic en el engranaje de configuración y luego en **Ver todos los ajustes**.
2. Abre la pestaña **Reenvío y correo POP/IMAP** y haz clic en **Añadir una dirección de reenvío**.
3. Pega tu dirección de reenvío y haz clic en **Siguiente**, luego en **Continuar** y en **Aceptar**.
4. Gmail envía un enlace de confirmación a la dirección de reenvío. Como esa dirección pertenece a Hellotext, el enlace aparece en la página de Hellotext en **Confirmación de Gmail**, por lo general en uno o dos minutos. No necesitas recargar la página.
5. Haz clic en **Confirmar en Gmail** en la página de Hellotext y confirma en la página que se abre. Luego vuelve a Gmail y recarga la pestaña **Reenvío y correo POP/IMAP**.
6. En esa pestaña, selecciona **Reenviar una copia del correo entrante a**, elige tu dirección de reenvío, mantén **conservar la copia de Gmail en Recibidos** y haz clic en **Guardar cambios** al final de la página.

La confirmación de Gmail aparece en su propia tarjeta debajo de la dirección de reenvío, con la cuenta que la pidió y el enlace **Confirmar en Gmail**:

<figure class="ht-editorial-visual ht-editorial-visual--screenshot" data-email-figure="forwarding-gmail-link" aria-label="Enlace de confirmación de Gmail en Hellotext">
  <div class="ht-editorial-visual__stage">
    <div class="ht-editorial-visual__image-frame" style="max-width: 679px; width: fit-content; margin: 0 auto;">
      <img class="ht-editorial-visual__image" src="/images/editorial/email-forwarding-20261130/forwarding-gmail-es.png" srcset="/images/editorial/email-forwarding-20261130/forwarding-gmail-es.png 4x" width="2645" height="1776" style="width: auto; margin: 0 auto;" loading="lazy" decoding="async" alt="Tarjeta de confirmación de Gmail debajo de la dirección de reenvío, con la casilla que la pidió y el enlace Confirmar en Gmail." />
    </div>
  </div>
  <figcaption class="ht-editorial-visual__caption">Interfaz real con datos ficticios: la confirmación que Gmail envió a la dirección de reenvío, lista para abrir.</figcaption>
</figure>

El reenvío se aplica solo a los correos nuevos; los que recibiste antes de activarlo no se reenvían.

#### Si tu casilla ya reenvía a otra herramienta

**Reenviar una copia del correo entrante a** admite una sola dirección. Si ya reenvía a otra herramienta, como un sistema de atención al cliente, deja esa opción como está y reenvía a Hellotext con un filtro: en la barra de búsqueda de Gmail, abre las opciones de búsqueda, escribe la dirección del remitente en **Para** y haz clic en **Crear filtro**. Selecciona **Reenviarlo a**, elige tu dirección de reenvío y haz clic en **Crear filtro**. Así ambos reenvíos siguen funcionando.

Si usas Google Workspace y Gmail no te permite añadir una dirección de reenvío, es posible que tu administrador haya desactivado el reenvío automático en tu organización. Pídele que lo habilite. Consulta las [instrucciones de reenvío de Gmail](https://support.google.com/mail/answer/10957?hl=es) para más detalles.

### Reenvía desde Microsoft 365 u Outlook

Microsoft 365 bloquea por defecto el reenvío a direcciones externas. Antes de crear el reenvío, el administrador de Microsoft 365 debe configurar **Reglas de reenvío automático** en **Activado** en la directiva de correo no deseado saliente que se aplica a tu casilla. Consulta las [instrucciones de Microsoft sobre directivas de correo no deseado saliente](https://learn.microsoft.com/es-es/defender-office-365/outbound-spam-policies-configure).

Luego, en Outlook en la web, con la casilla de la dirección del remitente:

1. Abre **Configuración**, luego **Correo** y luego **Reenvío**.
2. Selecciona **Habilitar reenvío** y escribe tu dirección de reenvío.
3. Selecciona **Conservar una copia de los mensajes reenviados**, para que tu casilla conserve todos los correos.
4. Haz clic en **Guardar**.

Si la casilla ya reenvía todo a otro servicio, crea en su lugar una regla de bandeja de entrada con la acción **Redirigir a** tu dirección de reenvío de Hellotext, para que ambos reenvíos sigan funcionando. Usa **Redirigir a**, no **Reenviar a**: un mensaje reenviado parece enviado desde tu propia casilla, así que Hellotext lo ignora y no puede saber qué cliente lo escribió, mientras que un mensaje redirigido conserva al cliente como remitente.

Microsoft no envía un enlace de confirmación. La página de Hellotext muestra que el reenvío funciona cuando llega el primer correo.

### Comprueba que el reenvío funciona

Hasta que llega el primer correo reenviado, la página dice **Todavía no recibimos correos en esta dirección.** Cuando llega uno, muestra **Último correo recibido** y hace cuánto. La página se actualiza sola.

Para probarlo, envía un correo desde una dirección personal, no desde una de tus direcciones de remitente de Hellotext, a la dirección del remitente. Una vez verificado el dominio, el correo aparece en el Inbox como una conversación nueva de tu dirección personal.

### Qué llega al Inbox

- Cada correo que envía un cliente se convierte en un mensaje en la conversación de ese cliente. Si ningún contacto tiene esa dirección de correo, Hellotext crea uno con el nombre que figura en el correo.
- Una respuesta a un correo que enviaste desde Hellotext queda vinculada al correo que responde.
- Los correos reenviados se tratan como cualquier otro mensaje entrante: se asignan, notifican a tu equipo y activan los agentes de IA y las automatizaciones que responden a los mensajes entrantes.
- Hellotext ignora el spam, las respuestas automáticas como los mensajes de fuera de la oficina, los boletines y las listas de correo, los avisos de entrega fallida y los correos enviados desde tus propias direcciones de remitente de Hellotext.

### Adónde van las respuestas de tus clientes

Mientras el reenvío no funcione, un cliente que responde a un correo que enviaste desde Hellotext responde directamente a Hellotext, y la respuesta llega al Inbox sin pasar por tu casilla.

Cuando Hellotext recibe un correo reenviado dirigido a la dirección del remitente, los correos que envías desde ese remitente permiten que los clientes respondan a tu propia dirección. Sus respuestas llegan primero a tu casilla y el reenvío las lleva al Inbox. Tu casilla, y cualquier herramienta a la que reenvíe, ve todo lo que escriben los clientes.

Los correos que envías desde Hellotext no aparecen en la carpeta de enviados de tu casilla.

### Cambia la dirección de reenvío

Si la dirección de reenvío llegó a alguien que no debería tenerla, haz clic en **Cambiar dirección** debajo de la dirección y confirma.

La dirección anterior deja de funcionar de inmediato. Reemplázala por la nueva en la configuración de reenvío de Gmail u Outlook cuanto antes; Gmail envía un nuevo enlace de confirmación, que aparece en la página como antes.

Hasta que los correos lleguen a la nueva dirección:

- Los correos que envías desde Hellotext después del cambio permiten que los clientes respondan directamente a Hellotext, así que esas respuestas llegan al Inbox.
- Las respuestas a correos que enviaste antes del cambio siguen yendo a tu casilla, que las reenvía a la dirección anterior. Quedan en tu casilla, pero no llegan al Inbox. Cuando tu casilla reenvíe a la nueva dirección, las respuestas nuevas vuelven a llegar al Inbox; revisa tu casilla por si llegaron respuestas mientras tanto.

## 5. Termina el asistente y espera la verificación

En la página **Recibe correos en Hellotext**, haz clic en **Continuar**.

La página final dice **Remitente de correo agregado** y muestra la dirección del remitente. Haz clic en **Terminar** para volver a **Integraciones**.

<div class="note">
  “Remitente de correo agregado” confirma que se guardó el remitente. El dominio todavía debe verificarse antes de que puedas usarlo para enviar correos. Hacer clic en Continuar o Terminar no omite la verificación.
</div>

Los cambios de DNS tardan en estar disponibles en internet, aunque suelen detectarse en pocas horas. El servicio de envío comprueba los registros durante 72 horas desde que agregas el remitente o cambias su dominio, así que publícalos dentro de ese plazo. Si no los encuentra a tiempo, la verificación se detiene; Hellotext sigue revisando los registros durante 14 días y la reinicia en cuanto estén bien. Consulta [Pasaron más de 72 horas desde que agregaste el remitente](#verification-expired).

Hellotext revisa automáticamente los remitentes pendientes cada cinco minutos. Una vez verificados el dominio de envío y su configuración DKIM, Hellotext activa el canal de correo electrónico del remitente. Puedes cerrar el asistente mientras esto ocurre; no necesitas mantener la página abierta.

Si otra persona agregará los registros DNS más tarde, puedes terminar el asistente después de compartir las instrucciones. El remitente seguirá sin estar disponible para enviar hasta que se publiquen los registros y se complete la verificación.

Para usar el canal una vez activado, abre una conversación con un cliente cuyo perfil tenga una dirección de correo y busca **Correo electrónico** en el selector de destino del mensaje. Que la integración esté guardada no confirma por sí solo que el canal esté listo, y un perfil de cliente sin dirección de correo no ofrece un destino de correo electrónico.

## Vuelve a consultar las instrucciones DNS

Puedes volver a las instrucciones cuando necesites revisar los registros o compartirlos con quien administra tu dominio:

1. Ve a **Ajustes > Integraciones**.
2. Busca el remitente de correo por su nombre y dirección.
3. Abre su menú de tres puntos.
4. Selecciona **Ver instrucciones de configuración**.

Se abre la misma página **Verifica tu dominio de envío** con los registros DNS guardados. No necesitas crear otro remitente para recuperarlos.

Cuando abres las instrucciones desde la lista de integraciones, **Atrás** te devuelve a **Integraciones**. Haz clic en **Continuar** para llegar a **Recibe correos en Hellotext**, donde puedes copiar la dirección de reenvío o comprobar si están llegando correos.

## Edita un remitente o agrega otra dirección

### Cambia el nombre o la dirección del remitente

Ve a **Ajustes > Integraciones**, abre el menú de tres puntos del remitente y selecciona **Editar**. Actualiza los campos y haz clic en **Siguiente** para guardar.

Cambiar el nombre del remitente actualiza el nombre que se usa para ese remitente. Si cambias la parte anterior a `@` y mantienes el mismo dominio, por ejemplo, de `support@acme.com` a `sales@acme.com`, se conserva el dominio de envío.

Cambiar a otro dominio inicia la verificación del nuevo dominio. Hellotext desactiva el canal de correo electrónico existente del remitente durante ese cambio. Sigue las nuevas instrucciones DNS y espera a que se verifique el nuevo dominio antes de volver a usar ese remitente para tus envíos.

Planifica el cambio de dominio para un momento en el que puedas completar el trabajo de DNS. Si necesitas mantener disponibles ambas direcciones, agrega un remitente separado en lugar de reemplazar el actual.

### Agrega otro remitente en el mismo dominio

Puedes agregar más de una dirección de remitente en un dominio dentro del mismo negocio de Hellotext. Por ejemplo, `support@acme.com` y `sales@acme.com` pueden pertenecer al mismo negocio.

Repite **Ajustes > Integraciones > Explorar integraciones > Correo electrónico** para la dirección adicional. Usa una dirección distinta y revisa las instrucciones DNS que se generan. Si los registros necesarios ya están publicados, mantenlos y espera a que Hellotext verifique el remitente adicional.

Que el dominio ya esté verificado no significa que el nuevo remitente esté listo en el momento de guardar el formulario; Hellotext debe revisar ese remitente antes de activar su canal.

### Elimina un remitente

Desde **Ajustes > Integraciones**, abre el menú de tres puntos del remitente, selecciona **Eliminar** y confirma la eliminación en el diálogo.

Al eliminar la integración, su canal de correo electrónico se desactiva como parte del proceso de eliminación. Coordina el cambio con quienes usen ese remitente. Cuando se elimina el último remitente de un dominio, Hellotext también elimina su registro de envío; si lo agregas de nuevo más adelante, puede ser necesario publicar nuevos registros de verificación.

## Soluciona problemas de configuración de correo

### Correo electrónico no está disponible en el catálogo de integraciones

Comprueba que seleccionaste el negocio correcto y que su suscripción incluye correo electrónico. El envío de correos forma parte de Enterprise. Un Dueño o Administrador puede revisar la suscripción del negocio o contactar al soporte de Hellotext si Correo electrónico debería estar disponible.

### El dominio está conectado a otra cuenta de negocio

Hellotext muestra **Este dominio ya está conectado a otra cuenta de negocio.** cuando otro negocio ya tiene un remitente que usa ese dominio.

Usar distintas direcciones del mismo dominio no evita esta restricción: `support@acme.com` y `sales@acme.com` siguen usando `acme.com`.

Si administras ambos negocios, confirma primero cuál debe usar el dominio. Coordina la eliminación o el cambio de todos los remitentes que usen ese dominio en el negocio anterior antes de configurarlo en el negocio elegido. El dominio sigue reservado mientras ese negocio tenga otro remitente que lo use.

Si no reconoces el otro negocio o no puedes acceder, contacta al soporte de Hellotext e indica el dominio y el negocio donde quieres configurarlo. Cambiar repetidamente la parte anterior a `@` no resuelve un conflicto de propiedad del dominio.

### Hellotext no pudo registrar el dominio de envío

Si el formulario dice **No pudimos registrar tu dominio de envío. Inténtalo de nuevo.**, revisa la dirección del remitente y vuelve a intentarlo. Si saliste del asistente y el remitente ya aparece en **Integraciones**, abre **Editar** en ese remitente para continuar su configuración.

Si el error persiste, contacta al soporte con el nombre del negocio, la dirección del remitente y la hora aproximada del intento. Los cambios de DNS no pueden resolver una solicitud de registro que todavía no generó los registros necesarios.

### La página de instrucciones no muestra los registros DNS

Abre **Editar** en el remitente guardado, confirma la dirección de correo y haz clic en **Siguiente** para volver a intentar el registro. Si los tres registros siguen sin aparecer, contacta al soporte antes de agregar entradas DNS. Usa únicamente los registros que proporciona Hellotext.

### Agregaste los registros pero todavía no puedes usar correo electrónico

Revisa lo siguiente con quien administra tu DNS:

- Editaste el proveedor de DNS activo para el dominio que muestra Hellotext.
- Las tres entradas DKIM se guardaron como registros CNAME.
- Cada nombre está asociado al valor del mismo registro de Hellotext.
- Los nombres guardados coinciden con los nombres completos de Hellotext, incluida la parte `_domainkey`.
- El proveedor no agregó el dominio dos veces.
- Los valores se copiaron completos, sin agregar `https://`, espacios ni comillas.
- Los registros de Cloudflare, si corresponde, están configurados como Solo DNS.
- Estás usando las instrucciones más recientes de este remitente, especialmente si lo cambiaste o lo volviste a agregar.

Espera a que se propaguen los cambios DNS y se realice la próxima revisión de Hellotext. Evita eliminar y volver a crear el remitente solo para comprobar su progreso; vuelve a abrir **Ver instrucciones de configuración**.

En **Ajustes > Integraciones**, la etiqueta del remitente muestra el resultado de la última verificación, y su enlace **Solucionar problemas** abre la sección que corresponde. Cada sección explica qué encontró el servicio de envío al consultar tu DNS y qué debes corregir.

#### Los registros DKIM no aparecen en el DNS {#dkim-records-not-found}

El servicio de envío buscó los nombres de los registros DKIM y el DNS respondió que no existen. Suele ocurrir cuando:

- Los registros todavía no se publicaron, o se guardaron como borrador sin aplicar los cambios.
- Se agregaron en un proveedor de DNS que no es el activo para el dominio. El proveedor activo es el que indican los servidores de nombres (NS) del dominio, aunque el dominio se haya comprado en otra empresa.
- El nombre quedó mal escrito, sin la parte `._domainkey` o con el dominio repetido, por ejemplo `example-token._domainkey.acme.com.acme.com`.
- Se agregaron en la zona de otro dominio o subdominio.

Quien administra tu DNS puede consultar cada nombre completo de Hellotext con una herramienta de consulta DNS. Por ejemplo, `dig CNAME example-token._domainkey.acme.com +short` debe devolver el valor de ese registro. Si no devuelve nada, el registro todavía no está publicado donde el servicio de envío lo busca.

#### Los registros existen pero no son CNAME {#dkim-wrong-record-type}

El nombre existe en tu DNS, pero no como registro CNAME. Pasa, por ejemplo, cuando se guarda como TXT o como A. Elimina esa entrada y vuelve a crearla eligiendo **CNAME** como tipo, con el mismo nombre y valor que muestra Hellotext. Un nombre con un registro CNAME no puede tener otros registros del mismo nombre.

#### El valor de un registro no coincide {#dkim-wrong-value}

El registro CNAME existe, pero apunta a un valor distinto del que espera el servicio de envío. Compara cada registro con **Ver instrucciones de configuración** y revisa que:

- Cada nombre tenga el valor de su misma fila; los valores no se intercambiaron entre registros.
- El valor esté completo, tal como lo muestra Hellotext, sin `https://`, espacios ni comillas.
- Uses las instrucciones actuales del remitente. Si lo cambiaste o lo volviste a agregar, los registros anteriores ya no sirven.

#### Error temporal al consultar el DNS {#dns-temporary-error}

El servicio de envío no pudo completar la consulta porque el servidor DNS no respondió o tuvo un problema temporal. No necesitas cambiar nada: la verificación vuelve a intentarlo sola. Si el error se repite durante horas, pide a tu proveedor de DNS que revise si sus servidores responden para tu dominio. El plazo de 72 horas sigue corriendo mientras tanto.

#### Pasaron más de 72 horas desde que agregaste el remitente {#verification-expired}

El servicio de envío comprueba los registros durante 72 horas desde que agregas el remitente o cambias su dominio. Si en ese plazo no los encuentra correctos, la verificación se detiene y el remitente muestra **Verificación detenida**. Volver a guardar el remitente con **Editar** no la reinicia.

Desde entonces, Hellotext revisa los tres registros DKIM una vez al día durante 14 días. En cuanto los encuentra correctos, reinicia la verificación con los mismos registros, así que no necesitas cambiarlos, y el servicio de envío vuelve a comprobarlos durante 72 horas. Cuando el remitente quede verificado, avisamos por correo al dueño del negocio.

Para que se reinicie:

1. Publica o corrige los tres registros DKIM con la lista de esta sección.
2. Comprueba que cada nombre devuelva su valor en una herramienta de consulta DNS.

Si pasan los 14 días sin que los registros estén correctos, Hellotext deja de revisarlos y se lo avisa por correo al dueño del negocio. Cuando los corrijas, reinicia la verificación tú mismo:

1. Ve a **Ajustes > Integraciones**.
2. Busca el remitente de correo por su nombre y dirección.
3. Abre su menú de tres puntos.
4. Selecciona **Reintentar verificación**.

También puedes reintentarla antes, sin esperar la revisión diaria.

### Tu casilla habitual sigue recibiendo correos nuevos

Es lo esperado. El reenvío le envía a Hellotext una copia de cada correo; tu casilla sigue recibiendo todos los correos como antes. Verificar el dominio de envío por sí solo no trae correos a Hellotext: configura el reenvío como se explica en el paso 4.

### El enlace de confirmación de Gmail no aparece

- Comprueba que pegaste la dirección de reenvío completa, con el botón de copiar de la página **Recibe correos en Hellotext**.
- Comprueba que estás mirando la página del mismo remitente cuya dirección pegaste en Gmail.
- Si hiciste clic en **Cambiar dirección**, la dirección anterior ya no funciona. Añade la dirección actual en Gmail.
- Si usas Google Workspace y Gmail no ofrece el reenvío, pide a tu administrador que habilite el reenvío automático.

Por lo general, el enlace aparece en uno o dos minutos. Si todavía no aparece, quita la dirección de reenvío en la pestaña **Reenvío y correo POP/IMAP** y vuelve a añadirla; Gmail envía entonces un enlace nuevo.

### Los correos reenviados no aparecen en el Inbox

Si la página todavía dice **Todavía no recibimos correos en esta dirección.**, el reenvío no está llegando a Hellotext:

- En Gmail, comprueba que la dirección de reenvío esté verificada y que **Reenviar una copia del correo entrante a**, o tu filtro, apunte a ella.
- En Outlook, comprueba que el reenvío esté habilitado. Si Microsoft devuelve un error que indica que tu organización no permite el reenvío externo, el administrador debe activar el reenvío automático.

Si la página muestra **Último correo recibido** pero no aparece ninguna conversación:

- Es posible que el dominio del remitente todavía no esté verificado. Los correos reenviados se convierten en conversaciones una vez completada la verificación.
- Es posible que el correo se haya ignorado a propósito: el spam, las respuestas automáticas, los boletines, los avisos de entrega fallida y los correos enviados desde tus propias direcciones de remitente de Hellotext no crean conversaciones. Prueba desde una dirección personal.
- Comprueba que el plan del negocio siga incluyendo correo electrónico.

## Información para compartir con soporte

Si tienes un problema de configuración de correo, incluye:

- El nombre del negocio en Hellotext.
- La dirección del remitente y el dominio que quieres usar.
- El mensaje de error exacto o el paso en el que no puedes avanzar.
- El nombre de tu proveedor de DNS.
- Cuándo se agregaron o modificaron por última vez los registros, con tu zona horaria.
- Una captura de las instrucciones DNS de Hellotext y de las entradas DNS guardadas correspondientes, cuando sea relevante.
- Si el problema es con el reenvío, tu proveedor de correo (Gmail, Google Workspace, Microsoft 365 u otro) y lo que muestra la página **Recibe correos en Hellotext**. No envíes la dirección de reenvío por un canal abierto.

Esta información ayuda al soporte a distinguir entre un problema de acceso a la cuenta, un problema de registro y una demora en la verificación DNS. Para conocer las opciones de contacto, consulta [Contacta al soporte de Hellotext]({% link _troubleshooting-deliverability/contact-hellotext-support.md %}).

## Guías relacionadas

- [Fundamentos del canal de correo electrónico]({% link _numbers/email-channel-fundamentals.md %})
- [Resumen de configuración]({% link _integrations/setup-overview.md %})
- [Resumen de canales de mensajería]({% link _numbers/messaging-overview.md %})
- [Resumen de Inbox y conversaciones]({% link _team/inbox-overview.md %})
- [¿A quién puedo enviar mensajes? Consentimiento y estado de suscripción]({% link _audience/consent-and-subscriber-status.md %})
- [Por qué no se envió un mensaje]({% link _troubleshooting-deliverability/why-a-message-did-not-send.md %})
