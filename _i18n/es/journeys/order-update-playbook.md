Usa esta guía cuando los clientes preguntan seguido dónde está una orden, si ya fue enviada o cómo rastrear un paquete.

Seguimiento de Pedidos es una misión reactiva de soporte con IA. Responde cuando un cliente pregunta por el estado de una orden, envío, entrega o número de tracking. Usa datos de orden y envío conectados a Hellotext y decide si responder, pedir datos faltantes, enviar un CTA de tracking o derivar.

También puede avisarle al cliente sobre su pedido antes de que pregunte. Con [Avisos del pedido](#avisos-del-pedido), envía un mensaje cuando un pedido se confirma, se envía, se entrega o se cancela.

No es un agente de soporte general y no es un recomendador de productos. Su trabajo es seguimiento de pedidos. Para descubrimiento de producto, usa [Misión Recomendador Inteligente]({% link _journeys/smart-recommender-playbook.md %}). Para soporte más amplio o preguntas de políticas, usa [Respuestas Instantáneas]({% link _journeys/instant-answers-playbook.md %}), [Asistente de Cambios y Devoluciones]({% link _journeys/return-and-exchange-helper-playbook.md %}), [Asistente de Cancelación de Pedidos]({% link _journeys/order-cancellation-assistant-playbook.md %}), un [agente personalizado]({% link _journeys/custom-agent-playbook.md %}) o el Inbox.

## Qué hace Seguimiento de Pedidos

Seguimiento de Pedidos ayuda a clientes a entender qué está pasando con una orden existente.

Puede:

- Reconocer preguntas de estado de pedido como "¿Dónde está mi pedido?", "¿Ya salió?", "¿Puedes rastrearlo?" o "¿Cuál es el estado de la orden 123?"
- Buscar envíos activos, órdenes en preparación u órdenes enviadas recientemente del cliente cuando no da un ID de orden.
- Consultar una orden o envío cuando el cliente da un ID de orden o número de tracking.
- Usar datos del operador logístico conectado, cuando está disponible, para obtener más detalle sobre el estado de entrega.
- Explicar etapas básicas de orden, envío, preparación y entrega usando datos disponibles.
- Enviar un mensaje corto de estado de pedido con botón de tracking cuando el canal lo soporta y hay una URL de tracking disponible.
- Pedir el ID de orden o número de tracking cuando Hellotext no puede identificar la orden correcta.
- Derivar cuando el pedido requiere una persona o está fuera de seguimiento de pedidos.

La misión debería mantenerse basada en datos de orden. No debería inventar estados, URLs de tracking ni fechas de entrega.

## Cuándo usarla

Usa Seguimiento de Pedidos cuando las preguntas de estado de pedido generan trabajo repetitivo de soporte.

Encaja bien cuando:

- Los clientes preguntan seguido dónde está su pedido.
- Tu tienda o fuente de órdenes envía información de orden, envío y tracking a Hellotext.
- Los clientes pueden vincularse con sus órdenes mediante su perfil de cliente, ID de orden o número de tracking.
- Tu equipo quiere que la IA responda preguntas simples de estado antes de derivar.
- Quieres un camino claro de soporte para preguntas que necesitan una persona.

No la uses para modificar, cancelar, crear o aprobar órdenes. No la uses para cambiar direcciones de envío, cambiar instrucciones de entrega, exponer datos de facturación o pago, ni prometer fechas de entrega que no estén en los datos conectados de orden o envío.

## Qué necesita antes del lanzamiento

Antes de habilitar Seguimiento de Pedidos, confirma la configuración de la que depende.

Revisa que:

- Tu tienda, fuente de órdenes o integración de eCommerce esté conectada.
- Referencias de orden, estados de orden, estados de envío, números de tracking y URLs de tracking estén disponibles cuando tu equipo espera que la misión las use.
- La actividad reciente de órdenes y envíos aparezca en los perfiles de cliente correctos.
- Un operador logístico o integración de transportista esté conectado si quieres que Hellotext consulte información más detallada sobre el estado de entrega además de los datos de orden ya guardados en Hellotext.
- Los canales donde los clientes preguntan por pedidos estén conectados y listos.
- El canal de salida pueda enviar el formato de respuesta de estado de pedido que quieres usar.
- Los clientes tengan consentimiento y sean elegibles para los canales que quieres usar.
- Una persona o equipo esté listo para tomar la conversación cuando la misión no pueda resolver la consulta.
- Si vas a activar Avisos del pedido, tu tienda informe a Hellotext los cambios de estado cuando ocurren, y tu cuenta de WhatsApp esté conectada para que se aprueben las plantillas de los avisos.

Para validar la configuración, usa [Verifica tus datos y señales después de configurar]({% link _integrations/verify-data-and-signals.md %}).

## Qué puedes configurar

Abre **Misiones**, haz click en **Explorar misiones** y elige **Seguimiento de Pedidos**.

Seguimiento de Pedidos expone:

- **Canales de entrada:** dónde la misión puede recibir preguntas de estado de pedido.
- **Canales de salida:** dónde la misión puede enviar respuestas de estado o CTAs de tracking.
- **Derivación o asignación:** quién debería tomar la conversación cuando hace falta una persona.
- **Tono:** la voz usada en las respuestas.
- **[Seguimiento]({% link _journeys/how-to-customize-a-playbook-safely.md %}#personaliza-el-seguimiento):** la cantidad de recordatorios, la espera y la acción final si el cliente deja de responder.
- **[Avisos del pedido](#avisos-del-pedido):** de qué estados del pedido Hellotext avisa al cliente sin que pregunte.

Seguimiento de Pedidos usa una intención interna de estado de pedido. Normalmente no necesitas crear intenciones manuales para esta misión. Tampoco funciona como un agente personalizado con prompt editable; el trabajo principal de configuración es confirmar que los datos de orden, canales y camino de derivación estén correctos.

## Avisos del pedido

Los avisos del pedido le cuentan al cliente cuándo cambia el estado de su pedido, para que no tenga que preguntar. Abre la tarjeta **Avisos del pedido** en la misión y activa los estados que quieras:

- **Pedido confirmado:** cuando la tienda confirma el pago.
- **Pedido enviado:** cuando sale el paquete. Incluye la transportadora y un botón **Rastrear pedido** cuando la tienda envía un enlace de rastreo.
- **Pedido entregado:** cuando la tienda marca el pedido como entregado. Incluye un botón **Tengo un problema**.
- **Pedido cancelado:** cuando se cancela el pedido en la tienda. Incluye un botón **Tengo una pregunta**.

Todos los estados empiezan apagados. Cada aviso es un mensaje que paga tu tienda, así que activa solo los que tus clientes necesitan. La vista previa de la misión muestra cada mensaje que activas. Por ejemplo, el aviso de envío dice: "Hola Ana, tu pedido #10482 fue enviado con Coordinadora. Puedes consultar el estado de la entrega con el botón de abajo."

Si el cliente responde o toca un botón, Seguimiento de Pedidos sigue la conversación sobre ese pedido.

### Cuándo se envía un aviso

Hellotext espera 5 minutos después de que la tienda informa un estado. Las tiendas suelen informar varios estados en pocos minutos, así que si llega un estado más nuevo durante esa espera, solo se envía el aviso más nuevo. Por ejemplo, un pedido confirmado y enviado con dos minutos de diferencia recibe solo el aviso de envío.

Los avisos salen entre las 8:00 y las 21:00 en la zona horaria de tu tienda, y solo dentro del horario legal de envío del país del cliente cuando existe. Un estado informado fuera de ese horario espera al siguiente momento permitido. Un aviso que todavía no se pudo enviar un día después se descarta, porque la noticia ya no le sirve al cliente.

### Qué canal usa

Hellotext prueba los canales del cliente en este orden y usa el primero que funciona:

1. WhatsApp.
2. Instagram o Messenger, solo si el cliente te escribió por ese canal en las últimas 24 horas.
3. Email.
4. SMS, como última opción, porque es el más caro.

Solo se usan los canales permitidos en los **Canales de salida** de la misión. Si un mensaje falla en un canal, Hellotext prueba el siguiente.

Cuando activas un estado, Hellotext crea sus plantillas de WhatsApp y las envía a Meta como plantillas de utilidad. Hasta que Meta las aprueba, se omite WhatsApp y se usa el siguiente canal.

### Cuándo no se envía un aviso

Un aviso no se envía cuando:

- Un Journey activo ya usa ese estado. Tu Journey es el mensaje propio de la tienda para ese estado, así que el cliente no recibe dos.
- El pedido ya estaba en curso cuando conectaste tu tienda.
- Hellotext marcó el pedido como enviado o entregado por su cuenta porque la tienda nunca lo informó. Los avisos solo siguen lo que informa la tienda.
- El pedido está esperando retiro en la tienda. No se le envió nada al cliente, así que "enviado" sería incorrecto.
- Para el aviso **Pedido cancelado**, el [Asistente de Cancelación de Pedidos]({% link _journeys/order-cancellation-assistant-playbook.md %}) ya solicitó la cancelación total o parcial. Esto incluye solicitudes pendientes. Si la solicitud falló o fue rechazada, no bloquea el aviso.
- El pedido se canceló antes de que saliera un aviso anterior.
- El cliente se dio de baja.
- Apagaste el estado antes de que se enviara el aviso.

## Qué debería derivar

Seguimiento de Pedidos debería derivar o enviar a otro lugar cuando el cliente pide algo más allá del tracking de órdenes.

Casos comunes de derivación incluyen:

- Cancelar una orden.
- Cambiar artículos de una orden.
- Crear una nueva orden.
- Cambiar dirección de envío o instrucciones de entrega.
- Acceder a detalles de facturación o pago.
- Aprobar un reembolso, devolución, cambio o reemplazo.
- Manejar reclamos, productos dañados, productos faltantes o excepciones de courier que requieren una persona.
- Responder preguntas de descubrimiento de producto que pertenecen a una misión de venta.

Para comportamiento de derivación humana, usa [Derivación de IA al Inbox]({% link _team/ai-handoff-to-inbox.md %}).

Para conversaciones guiadas de cambio o devolución que no pertenecen al seguimiento de pedidos, usa [Asistente de Cambios y Devoluciones]({% link _journeys/return-and-exchange-helper-playbook.md %}) cuando esté disponible en tu cuenta.

Para solicitudes de cancelación que no pertenecen al seguimiento de pedidos, usa [Asistente de Cancelación de Pedidos]({% link _journeys/order-cancellation-assistant-playbook.md %}) cuando esté disponible en tu cuenta.

Para pedir reseñas de producto después de la entrega, usa [Generador de Reseñas]({% link _journeys/review-builder-playbook.md %}) en lugar de convertir una respuesta de seguimiento en un flujo de reseña.

## Por qué puede no responder

Que la misión Seguimiento de Pedidos esté habilitada no significa que cada mensaje de soporte recibirá una respuesta de estado de pedido.

La misión puede no responder, pedir más información o derivar cuando:

- El mensaje no es sobre seguimiento de pedidos.
- Otra misión activa puede encargarse mejor de la conversación.
- Hellotext no puede asociar al cliente con una orden activa, en preparación o enviada recientemente.
- El cliente da un ID de orden o número de tracking que no se encuentra.
- La orden existe pero todavía no hay datos de envío o tracking disponibles.
- No hay operador logístico conectado, o la consulta de tracking expira o no puede resolver la información del transportista.
- El canal no puede enviar el botón o CTA de tracking esperado.
- El cliente pide un cambio, cancelación, detalle de pago, reembolso, devolución, cambio o resolución de reclamo.
- Una persona necesita decidir, aprobar o investigar el caso.

Para el modelo general de decisión, mira [Cómo decide Hellotext si una misión puede enviar]({% link _journeys/how-hellotext-decides-whether-a-playbook-can-send.md %}).

## Cómo probarla

Prueba con preguntas de soporte realistas antes de habilitar la misión ampliamente.

Usa perfiles de cliente y canales de prueba que coincidan con tu plan de lanzamiento, luego prueba:

- "¿Dónde está mi pedido?" desde un cliente con envío activo.
- "¿Dónde está mi pedido?" desde un cliente con orden reciente pero todavía sin envío.
- Un mensaje con ID de orden válido.
- Un mensaje con número de tracking válido.
- Un mensaje con número de tracking válido que debería usar el operador logístico conectado.
- Un mensaje con ID de orden o tracking desconocido.
- Una orden enviada con URL de tracking que debería producir un CTA de tracking.
- Una orden enviada sin URL de tracking.
- Un pedido de cancelar una orden o cambiar una dirección.
- Un mensaje de facturación, pago, devolución, cambio, producto dañado o reclamo que debería derivarse.
- Una pregunta de recomendación de producto que debería ir a otra misión.
- Con Avisos del pedido activos, un pedido de prueba que confirmas, envías y entregas en tu tienda, con unos minutos entre cada paso.

Revisa si la misión usa datos disponibles, evita adivinar, pide el identificador faltante correcto, envía la acción de tracking esperada y deriva a la persona o equipo correcto.

## Qué revisar después del lanzamiento

Durante los primeros días, revisa:

- Qué mensajes de clientes activaron la misión.
- Si la misión encontró la orden o envío correcto.
- Si el cliente tuvo que dar ID de orden o número de tracking.
- Si los CTAs de tracking abrieron la URL correcta.
- Casos donde la misión no pudo encontrar datos de orden.
- Casos donde derivó y si esa derivación llegó al owner correcto.
- Preguntas repetidas que sugieren datos de orden faltantes, comunicación de envío poco clara o demoras del transportista.
- Tasa de resolución, tasa de derivación, velocidad de respuesta, respuestas de clientes y mensajes fallidos.
- Si los Avisos del pedido están activos: qué canal usó cada aviso y si los clientes respondieron.

Ajusta una cosa por vez: calidad de datos de orden, selección de canal, destino de derivación, tono o la integración de órdenes/envíos que alimenta la misión.

## Guías relacionadas

- [Biblioteca de misiones por objetivo]({% link _journeys/playbook-library-by-mission.md %})
- [Cómo habilitar una misión]({% link _journeys/how-to-enable-a-playbook.md %})
- [Cómo personalizar una misión de forma segura]({% link _journeys/how-to-customize-a-playbook-safely.md %})
- [Misión Generador de Reseñas]({% link _journeys/review-builder-playbook.md %})
- [Misión Respuestas Instantáneas]({% link _journeys/instant-answers-playbook.md %})
- [Misión Asistente de Cambios y Devoluciones]({% link _journeys/return-and-exchange-helper-playbook.md %})
- [Misión Asistente de Cancelación de Pedidos]({% link _journeys/order-cancellation-assistant-playbook.md %})
- [Misión Agente Personalizado]({% link _journeys/custom-agent-playbook.md %})
- [Verifica tus datos y señales después de configurar]({% link _integrations/verify-data-and-signals.md %})
- [Derivación de IA al Inbox]({% link _team/ai-handoff-to-inbox.md %})
- [Reportes de misiones]({% link _analytics-reporting-attribution/playbook-reporting.md %})
- [Resumen de inbox y conversaciones]({% link _team/inbox-overview.md %})
- [Fundamentos del canal de WhatsApp]({% link _numbers/whatsapp-channel-fundamentals.md %})
- [Cómo decide Hellotext si una misión puede enviar]({% link _journeys/how-hellotext-decides-whether-a-playbook-can-send.md %})
- [Soluciona una misión que no se disparó o no envió]({% link _journeys/troubleshoot-a-playbook-that-did-not-trigger-or-send.md %})
