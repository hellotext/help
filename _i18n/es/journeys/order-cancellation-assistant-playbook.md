Cuando un cliente pide cancelar una compra, el **Asistente de Cancelación de Pedidos** consulta el pedido y comprueba qué permiten tu política y la tienda. En Shopify y VTEX puede solicitar la cancelación de todo el pedido o de artículos específicos. También puede ofrecer al cliente una alternativa para que conserve el pedido.

**La cancelación y el reembolso se confirman por separado.** Por ejemplo, la tienda puede confirmar que canceló el pedido mientras el cliente todavía espera que le devuelvan el dinero.

## Cómo atiende una solicitud

1. **Identifica el pedido.** El asistente busca entre los pedidos del cliente. Si hay varias coincidencias, pregunta cuál quiere cancelar. Si el pedido no aparece en la lista, puede pedir la referencia de la tienda para buscarlo directamente.
2. **Consulta la tienda.** Verifica el estado actual del pedido, el pago y los artículos. Comprueba por separado si puede cancelar todo el pedido, retirar algunas unidades u ofrecer un cambio.
3. **Averigua el motivo.** Si el cliente ya explicó qué pasó, usa esa información. Puede preguntar una vez y registrar el motivo. El cliente puede continuar sin dar explicaciones.
4. **Ofrece una alternativa si corresponde.** Si activaste la estrategia de retención y hay una opción útil y disponible, presenta una sola propuesta. Si el cliente la acepta, el asistente intenta aplicar lo acordado sin solicitar la cancelación. Si el cliente la rechaza, insiste en cancelar o pide omitir las ofertas, el asistente continúa con la cancelación.
5. **Solicita la cancelación y comunica el resultado.** Si el cliente aún quiere cancelar, el asistente vuelve a comprobar que la operación esté disponible y solicita únicamente la cancelación acordada. Si el pedido ya está cancelado o hay una solicitud en curso, informa al cliente sin enviar otra solicitud.

## Qué necesitas para empezar

- Conecta [Shopify]({% link _integrations/connect-shopify.md %}) o [VTEX]({% link _integrations/connect-vtex.md %}) para que el asistente pueda actuar sobre los pedidos de esa tienda. [Verifica que Hellotext reciba los pedidos]({% link _integrations/verify-data-and-signals.md %}) y que estén asociados al cliente correcto.
- En **Misiones**, haz clic en **Explorar misiones** y elige **Asistente de Cancelación de Pedidos**. Configura la **Política de cancelación** y la **Estrategia de retención**.
- En **Derivación**, elige quién recibe los casos que necesitan atención humana. Revisa los **Canales de salida** y confirma que los clientes puedan contactarte por los canales que usas, como el [Widget de Webchat]({% link _captures/webchat-widget-playbook.md %}).
- En **Conocimiento**, agrega tus reglas de cancelación, excepciones, plazos de reembolso e instrucciones de devolución. Puedes indicar fuentes en **Búsqueda web** y aclarar cuándo pedir ayuda en **Prompt del agente**. Estas instrucciones no conceden permisos para modificar pedidos.
- Usa **Propiedades a recopilar** para elegir los datos del cliente que necesitas. La referencia del pedido por sí sola no acredita que le pertenezca.

### Si una opción aparece en gris

Revisa el mensaje de ayuda junto a la opción. Las cancelaciones parciales y las alternativas de retención requieren una integración compatible. Para ofrecer alternativas, activa **Intentar conservar el pedido**.

- **Shopify.** Si faltan permisos, ve a **Configuración → Integraciones → Shopify** y elige **Actualizar permisos**. Para retirar o reemplazar artículos, estos deben admitir cambios y estar pendientes de envío. Si la moneda del pedido difiere de la de la tienda, tu equipo debe revisar el cambio.
- **VTEX.** Para modificar artículos o importes, tu tienda debe tener habilitada la API de modificación de pedidos (Change v2). Una vez cobrado el pedido, las cancelaciones parciales, los cambios de variante y los descuentos sobre el pedido requieren revisión humana. La opción de envío tiene requisitos propios.

## Componente Política de cancelación

En **Permitir cancelaciones hasta**, elige la última etapa en la que aceptas solicitudes. El límite incluye la etapa seleccionada y las anteriores.

| Etapa seleccionada | Pedidos que admite tu política |
| --- | --- |
| **Realizó un pedido** | Solo pedidos en la etapa inicial. |
| **Pedido confirmado** | Pedidos realizados o confirmados. |
| **Pedido enviado** | Pedidos realizados, confirmados o enviados. |
| **Pedido entregado** | Incluye las cuatro etapas. |

Si quieres dejar de aceptar cancelaciones en cuanto salga el paquete, elige **Pedido confirmado**. Elegir **Pedido enviado** incluye esa etapa en tu política, pero la tienda aún puede impedir la cancelación. Por ejemplo, en Shopify el asistente no puede cancelar todo el pedido si la tienda ya despachó algún artículo.

- **Permitir cancelaciones parciales** permite retirar artículos o cantidades concretas y conservar el resto. Por ejemplo, si el cliente compró dos camisetas iguales, puede pedir cancelar solo una. Si la tienda impide retirar esa unidad, el asistente pide ayuda a tu equipo. Nunca cancela todo el pedido para resolver una solicitud parcial.
- **Ofrecer devoluciones después del envío** permite explicar cómo devolver una compra cuando tu política o la tienda impiden cancelar un pedido enviado o entregado. Si desactivas esta opción, el asistente pide ayuda a tu equipo. Explicar estos pasos no inicia una devolución ni genera un reembolso.

## Componente Estrategia de retención

Activa **Intentar conservar el pedido** para permitir una propuesta que responda al motivo del cliente. Si lo desactivas, el asistente continúa con la cancelación sin hacer ofertas, aunque hayas configurado descuentos. Las demás opciones conservan sus valores.

- **Ofrecer un cambio de artículos** permite sustituir una variante por otra disponible del mismo producto, como una talla o un color. El cliente debe aceptar el cambio concreto y la tienda debe permitir editar el pedido. Si el cambio requiere un pago adicional, el asistente no puede completarlo.
- **Ofrecer un reembolso del envío** permite cubrir el costo del envío de este pedido si el cliente decide conservarlo. El importe depende de lo que la tienda pueda verificar.
- **Ofrecer crédito en tienda** permite dar saldo para una compra futura. En Shopify se acredita en la cuenta del cliente. En VTEX se emite una tarjeta de regalo para ese cliente con una vigencia de 12 meses. El pago original se mantiene.
- **Crédito máximo en tienda** fija un límite por pedido. Elige la moneda e ingresa un importe mayor que cero. Si el máximo es de 10 USD y ya hay 4 USD de crédito emitidos o pendientes, quedan como máximo 6 USD disponibles.

### Cómo se cubre el costo del envío

El beneficio se aplica al pedido que el cliente conserva. No cambia el servicio de envío ni la fecha de entrega. El asistente no puede prometer una entrega más rápida.

**Shopify** permite devolver lo que el cliente pagó por el envío, descontando cualquier reembolso anterior de ese cargo. Si el envío fue gratuito o ya se reembolsó por completo, el asistente no ofrece ese beneficio.

**El beneficio de envío para VTEX está en desarrollo.** Si ves el mensaje que pide conectar Shopify, todavía no puedes habilitar esta opción para VTEX.

Cuando esté disponible, el beneficio dependerá del estado del pago. Por ejemplo, supongamos que los productos cuestan 100 USD y el envío cuesta 10 USD.

| Pago en VTEX | Resultado de la oferta aceptada |
| --- | --- |
| Autorizado o aprobado, aún sin cobrar | **Envío sin costo.** VTEX reduce el cobro final de 110 USD a 100 USD. |
| Ya cobrado | **Reembolso.** Si el cliente pagó 110 USD, se solicita la devolución de 10 USD. Queda pendiente hasta que VTEX confirme el reembolso. |

Para que el asistente haga la oferta en VTEX, el pedido debe admitir tanto la cancelación como la edición. El asistente comprueba que no haya modificaciones previas y que el total baje exactamente por el importe del envío. VTEX puede seguir mostrando el cargo de envío junto a un descuento por el mismo importe. La opción de envío autoriza este ajuste una sola vez por pedido, independientemente de la configuración de **Descuentos**.

Después del cobro, el pedido debe seguir sin facturar. Adyen debe haber procesado el importe completo en un solo pago con tarjeta de crédito. La transacción debe seguir activa, admitir reembolsos parciales y no tener reembolsos previos. Hellotext necesita permiso para consultar el pago en VTEX.

Si cambia el importe o se completa el cobro antes de aplicar la oferta, el asistente vuelve a consultar el pedido. Si aún puede hacer una oferta, pide al cliente que acepte las nuevas condiciones.

### Descuentos sobre el pedido actual

En **Descuentos**, elige una estrategia que permita incentivos de IA para que el asistente pueda reducir el precio del pedido actual. Si combinas ofertas de la tienda con incentivos de IA, los descuentos existentes cuentan para el límite. Si usas solo incentivos de IA, el asistente no añade otro descuento a un pedido que ya tiene uno.

Un cupón para otra compra no reduce el total de este pedido. El asistente tampoco combina varias propuestas para convencer al cliente.

## Cómo interpretar el resultado

- **Solicitud pendiente.** La tienda recibió la solicitud y aún debe confirmar el resultado. En VTEX el vendedor puede rechazarla. El asistente puede consultar el estado sin volver a enviar la solicitud.
- **Cancelación confirmada.** El asistente indica qué se canceló. Shopify tramita el reembolso al medio de pago original cuando corresponde. En VTEX, la plataforma gestiona la anulación del pago o el reembolso. El asistente solo confirma la devolución del dinero cuando tiene constancia de ella.
- **Resultado incierto.** Si se pierde la respuesta de la tienda, el asistente puede consultar el estado de la operación. Si la duda persiste, pide una revisión. Comprueba el pedido y el pago en la tienda antes de volver a intentarlo.
- **Solicitud rechazada o fallida.** Revisa qué parte llegó a completarse. Por ejemplo, si se retiró un artículo pero falló el reembolso, tu equipo debe revisar el pago antes de repetir el cambio.

## Cuándo interviene tu equipo

Si el cliente pide hablar con una persona, el asistente solicita la [derivación al Inbox]({% link _team/ai-handoff-to-inbox.md %}) de inmediato. También pide ayuda si no puede verificar el pedido o si el cliente necesita una excepción. Si la tienda impide cancelar un pedido enviado o entregado, el asistente puede explicar cómo devolverlo si tu política lo permite. En los demás casos que no puede resolver, pide ayuda a tu equipo.

Si falla una alternativa que el cliente aceptó, el asistente aclara cómo quiere continuar antes de cancelar.

El asistente no puede cambiar la dirección, el medio de pago ni las instrucciones de entrega. Tampoco puede elegir libremente el importe de un reembolso, aprobar una devolución ni coordinar un retiro.

Para consultas de rastreo, usa [Seguimiento de Pedidos]({% link _journeys/order-update-playbook.md %}). Para explicar los requisitos de un cambio o una devolución, usa el [Asistente de Cambios y Devoluciones]({% link _journeys/return-and-exchange-helper-playbook.md %}). Tu equipo se encarga de programar el retiro.

## Recordatorios y contacto después de cancelar

La tarjeta **[Seguimiento]({% link _journeys/how-to-customize-a-playbook-safely.md %}#personaliza-el-seguimiento)** define los recordatorios, la espera y la acción final cuando el cliente deja de responder. El silencio del cliente no equivale a aceptar una oferta.

Una vez confirmada la cancelación, el asistente puede preguntar si el cliente quiere recibir sugerencias de otros productos más adelante. Solo puede guardar la solicitud si ya consta el motivo de cancelación y el cliente acepta expresamente. Esto no modifica su consentimiento de marketing. El mensaje solo puede enviarse una vez que hayan pasado siete días desde el registro y si aún se cumplen las condiciones de envío. Si el cliente vuelve a comprar antes, se omite el mensaje.

## Cómo probarla

En **Playground**, introduce la referencia de un pedido de prueba que ya exista en tu tienda y en Hellotext. Sin esa referencia, Playground no muestra una lista de pedidos. Puede consultar datos reales de la tienda y variantes disponibles, pero simula las cancelaciones, los cambios, los reembolsos, el crédito y la solicitud de seguimiento posterior. Una simulación correcta no garantiza que la tienda acepte la operación real.

Antes de [habilitar la misión]({% link _journeys/how-to-enable-a-playbook.md %}), prueba estos casos.

- Un pedido en la etapa límite y otro en la siguiente. Comprueba cuándo corresponde explicar la devolución o pedir ayuda.
- Una solicitud para cancelar una sola unidad. Verifica que el asistente respete la cantidad aunque la tienda impida el cambio.
- Un cliente que rechaza la propuesta o prefiere no explicar el motivo. Comprueba que pueda continuar sin más ofertas.
- Un pedido con envío gratuito y otro con envío pagado. Verifica que solo ofrezca cubrir el envío si hay un importe disponible.
- Una solicitud para hablar con una persona. Confirma que el asistente pida la derivación sin intentar retener el pedido.

## Qué revisar después del lanzamiento

Compara las conversaciones del Inbox con el estado del pedido y del pago en la tienda. Revisa los motivos más frecuentes, las alternativas aceptadas, las solicitudes pendientes y los casos que llegaron a tu equipo. Si un cliente aceptó un cambio, confirma que se aplicó antes de contar el pedido como conservado.

## Guías relacionadas

- [Biblioteca de misiones por objetivo]({% link _journeys/playbook-library-by-mission.md %})
- [Cómo habilitar una misión]({% link _journeys/how-to-enable-a-playbook.md %})
- [Cómo personalizar una misión de forma segura]({% link _journeys/how-to-customize-a-playbook-safely.md %})
- [Misión Seguimiento de Pedidos]({% link _journeys/order-update-playbook.md %})
- [Misión Asistente de Cambios y Devoluciones]({% link _journeys/return-and-exchange-helper-playbook.md %})
- [Misión Respuestas Instantáneas]({% link _journeys/instant-answers-playbook.md %})
- [Misión Recomendador Inteligente]({% link _journeys/smart-recommender-playbook.md %})
- [Misión Agente Personalizado]({% link _journeys/custom-agent-playbook.md %})
- [Misión Widget de Webchat]({% link _captures/webchat-widget-playbook.md %})
- [Derivación de IA al Inbox]({% link _team/ai-handoff-to-inbox.md %})
- [Resumen de inbox y conversaciones]({% link _team/inbox-overview.md %})
- [Tiempo de respuesta y reglas de respuesta]({% link _team/understanding-response-times.md %})
- [Reportes de misiones]({% link _analytics-reporting-attribution/playbook-reporting.md %})
