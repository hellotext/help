El límite de comunicaciones comerciales define cuántos mensajes comerciales puede recibir cada contacto en una semana. Evita que un cliente reciba demasiados mensajes de tu negocio, aunque varias misiones o campañas quieran escribirle al mismo tiempo.

Si nunca lo cambiaste, cada contacto puede recibir hasta **3 mensajes comerciales de misiones por semana** entre todos los canales, y las campañas quedan fuera del límite.

## Dónde se configura

1. Ve a **Ajustes** > **Resumen**.
2. En la tarjeta **Límite de comunicaciones comerciales**, selecciona **Configurar**.
3. En **Cómo aplicar el límite**, elige **General** o **Por canal**.
4. Escribe el **Máximo de mensajes por semana**: uno solo en **General**, o uno para cada canal en **Por canal**.
5. Activa **Aplicar también a campañas** si quieres que las campañas tengan su propio límite.
6. Selecciona **Guardar cambios**.

La tarjeta resume el límite que está aplicando tu negocio. El cambio rige desde que lo guardas: los mensajes de los últimos 7 días ya cuentan.

## General o por canal

**General** aplica un máximo compartido entre todos los canales. Con un máximo de 3, un contacto que esta semana recibió 2 mensajes de misiones por WhatsApp y 1 por email no recibe otro mensaje de misiones en ningún canal hasta que el más antiguo cumpla 7 días.

**Por canal** aplica un máximo independiente a cada canal: WhatsApp, Email, SMS, Push, Instagram y Messenger. Un mensaje por WhatsApp solo cuenta para el máximo de WhatsApp. Los canales que la tarjeta no muestra, como Webchat, no tienen límite.

## Cómo se cuenta la semana

La semana son los últimos 7 días contados desde este momento, no la semana del calendario. Cada mensaje deja de contar 7 días después de enviarse, y en ese momento se libera lugar para uno nuevo.

En las misiones, un mensaje ya planificado para ese contacto cuenta desde que se planifica, antes de enviarse. Así dos misiones no pueden ocupar el mismo lugar libre.

## Qué misiones respetan el límite

El límite se aplica a las misiones proactivas de venta, las que le escriben al cliente por iniciativa propia:

- [Recuperador de Carritos con IA]({% link _journeys/ai-cart-saver-playbook.md %})
- [Recuperación de Navegación]({% link _journeys/browse-recovery-playbook.md %})
- [Alerta de Baja de Precio]({% link _journeys/price-drop-pouncer.md %})
- [Vuelta a Stock]({% link _journeys/back-in-stock-pounce.md %})
- [Últimas Unidades]({% link _journeys/low-stock-pounce.md %})
- [Impulsor de Recompra]({% link _journeys/replenishment-driver-playbook.md %})
- [Impulsor de Ventas Cruzadas]({% link _journeys/cross-sell-driver-playbook.md %})
- [Completa el Look]({% link _journeys/complete-the-look-playbook.md %})
- [Impulsor de Primera Compra]({% link _journeys/first-purchase-driver-playbook.md %})
- [Reactivación Suave]({% link _journeys/soft-reactivation-playbook.md %})
- [Reactivación de Inactivos]({% link _journeys/dormant-revival-playbook.md %})
- [Sorpresa de Aniversario]({% link _journeys/anniversary-surprise-playbook.md %})
- [Último Intento]({% link _journeys/sunset-saver-playbook.md %})

No cuentan ni se detienen por el límite:

- Las respuestas a mensajes de tus clientes, como las de agentes de atención o ventas.
- [Pulso NPS]({% link _journeys/nps-pulse-playbook.md %}) y las encuestas de satisfacción: una encuesta no es un mensaje comercial y tiene su propia espera entre envíos.
- [Celebra su Cumpleaños]({% link _journeys/birthday-bash-playbook.md %}), que escribe una vez al año.
- Los avisos sobre pedidos, como actualizaciones y cancelaciones, y el pedido de reseñas.
- Las rutas.

Cada misión mantiene además su propia frecuencia y sus reglas de horario. El límite no reemplaza esas reglas: se suma a ellas.

## Qué pasa cuando un contacto llega al límite

El límite no da de baja al contacto ni lo bloquea. Solo hace que las misiones esperen o usen otro canal:

- En **General**, la misión espera hasta que el contacto tenga lugar. Si la oportunidad vence antes, se omite.
- En **Por canal**, si el canal elegido está completo, la misión usa otro canal permitido que todavía tenga lugar. Por ejemplo, con WhatsApp completo y lugar en email, la misión escribe por email. Si todos los canales están completos, espera.

Por eso una misión activa puede no escribirle a un cliente aunque la señal exista. Para revisar un caso puntual, usa [Cómo decide Hellotext si una misión puede enviar]({% link _journeys/how-hellotext-decides-whether-a-playbook-can-send.md %}).

## Campañas

Mientras **Aplicar también a campañas** está desactivado, las campañas no tienen límite. Al activarlo, las campañas tienen su propio límite semanal, con los mismos números que las misiones:

- Los dos límites son independientes. Las campañas no gastan el lugar de las misiones, ni las misiones el de las campañas. Con un máximo general de 3, un contacto puede recibir hasta 3 campañas y 3 mensajes de misiones en la misma semana.
- Cada campaña cuenta una vez por contacto desde que se lanza, aunque tenga varios envíos.
- En **Por canal**, una campaña cuenta en el canal por el que se envía. Una campaña por WhatsApp y SMS cuenta en los dos, y deja fuera al contacto que llegó al máximo en cualquiera de ellos.
- Las campañas de los últimos 7 días cuentan desde que activas la opción.

Cuando creas una campaña, los contactos que ya llegaron al límite quedan fuera. La cantidad de clientes segmentados y el costo estimado de Meta ya los descuentan. En **Revisa y confirma**, la tarjeta **Límite de comunicaciones** muestra cuántos clientes quedan fuera y por qué. Solo aparece cuando el límite deja fuera a alguien.

La lista final se decide al lanzar la campaña. Si programas una campaña y antes se envían otras, puede quedar fuera una cantidad distinta de la que mostró la confirmación.

Las misiones **Estacionales** eligen un canal para cada contacto: si el canal de un contacto está completo, usan el siguiente canal permitido en lugar de dejarlo fuera.

Un contacto que no recibió nada de una campaña deja de contar para el límite:

- Si todos sus envíos fallaron, deja de contar cuando la campaña termina. Mientras la campaña sigue en curso, un reintento todavía puede enviarle el mensaje.
- Si quedó en el grupo de control de la campaña, nunca cuenta.

## Preguntas frecuentes

### ¿El límite da de baja o bloquea a los contactos?

No. Un contacto que llegó al límite sigue suscrito y puede escribirte. Las misiones y campañas vuelven a escribirle cuando tiene lugar.

### ¿Las respuestas a mis clientes cuentan?

No. Las respuestas a mensajes de tus clientes no cuentan ni se detienen por el límite.

### ¿Por qué la cantidad de clientes segmentados de una campaña es menor de lo que esperaba?

Si activaste **Aplicar también a campañas**, los contactos que ya recibieron el máximo de campañas en los últimos 7 días quedan fuera. La tarjeta **Límite de comunicaciones** de **Revisa y confirma** muestra cuántos son.

## Guías relacionadas

- [Cómo decide Hellotext si una misión puede enviar]({% link _journeys/how-hellotext-decides-whether-a-playbook-can-send.md %})
- [Crea una campaña]({% link _campaigns/creating-a-campaign.md %})
- [¿A quién puedo escribirle?]({% link _audience/consent-and-subscriber-status.md %})
- [Resumen de misiones y automatización]({% link _journeys/playbooks-overview.md %})
