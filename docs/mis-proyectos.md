# Mis proyectos: Cristian Díaz

La base de todo lo que se cuenta en la página. De aquí salen las tarjetas, las páginas de cada proyecto y los logros.

**Este archivo no se sube a GitHub.** Va en `docs/mis-proyectos.md`, con esa línea en `.gitignore`.

**Reglas**

1. Solo va lo que Cristian hizo o confirmó. Lo que falta se marca `[PENDIENTE]`.
2. No van nombres de clientes ni de sistemas internos, código, direcciones, claves ni cifras de las empresas.
3. En los textos de la página se dice "construí", sin "solo". Si hubo equipo, se dice.
4. Cada proyecto se cuenta por separado, sin mencionar a los demás, aunque compartan stack o arquitectura.
5. Los errores encontrados y corregidos no van en esta primera versión.
6. En "Arquitectura destacable" van las decisiones que Cristian puede explicar en una entrevista, con su porqué.

| # | Proyecto | Dónde | Año | Estado |
|---|---|---|---|---|
| 1 | Autoventa | Kikes | 2026 | En desarrollo |
| 2 | Entregas | Kikes | 2026 | Sale el 28 de diciembre |
| 3 | Alistamiento y despacho en bodega | Somic | 2025 | En producción |

Los demás van solo con el título, hasta que Cristian los cuente.

---

## 1. Autoventa

**Kikes · 2026**

### Contexto

Un vendedor de ruta visita tiendas de barrio con la mercancía en el vehículo: vende, factura y entrega en el momento. No siempre tiene
señal, y no puede parar de vender por eso. El módulo cubre su día completo.

**Antes:** la empresa le alquilaba la aplicación a un proveedor. Decidió tener la suya, nativa de Android, y este módulo la reemplaza.

### El día del vendedor

1. **Inicio:** la app descarga clientes, precios, productos, inventario y datos de facturación.
2. **Ruta:** ve los clientes del día con su cupo, saldo y disponible.
3. **Venta:** arma el pedido con lo que de verdad lleva en el vehículo. Impuestos y totales se calculan al instante.
4. **Factura:** la genera en la tienda con su número consecutivo, descuenta el inventario y la imprime o la descarga en PDF. El ERP la
   procesa después y la publica en la DIAN.
5. **Imprevistos:** recargas de mercancía en ruta, producto dañado, anulaciones y motivos de no compra.
6. **Recaudo:** registra los pagos de los clientes.
7. **Cierre:** compara lo vendido, lo recargado y lo devuelto con un conteo físico.

También: indicadores del día y notificaciones. [PENDIENTE: ¿también lleva inventario inicial firmado y GPS?]

### Stack

Java 17, Android nativo (mínimo Android 7.1), MVVM con ViewModel y LiveData, Room, Retrofit y OkHttp, Navigation Component con Safe Args,
Material 3, ViewBinding y DataBinding, Gradle con Kotlin DSL.

### Arquitectura destacable

| Decisión | Por qué |
|---|---|
| **La base local manda.** Cada pantalla lee de Room, no de la red. | La app funciona igual con señal o sin ella. |
| **El envío se arma desde lo guardado,** nunca desde la pantalla. Aplica a facturas, novedades, recargas e inventario. | El primer intento y un reintento días después usan el mismo código. |
| **Las facturas se suben en cola, en el orden del consecutivo.** Hasta que no suba la 1, no sale la 2. | La numeración de la DIAN es consecutiva: así llegan en orden y sin saltos. |
| **Cada registro lleva un identificador único.** Si llega repetido, el servidor responde 409 y la app lo marca como enviado. | Reintentar nunca duplica. |
| **El pedido y el inventario cambian en una sola transacción.** | El carrito y el vehículo siempre cuadran. |
| **La descarga del inicio sí va en paralelo,** con cuatro hilos compartidos por toda la app. Si una falla, se guarda el primer error y las que ya van terminan. | El día arranca más rápido, y no quedan hilos vivos por cada pantalla. |
| **El PDF va aparte de la factura** y tiene su propio reintento. | Si el PDF falla, la factura ya quedó hecha. |
| **Totales, IVA y cupo se calculan en memoria,** desde el carrito. | El vendedor ve el cambio al instante. |

**Factura electrónica, quién hace qué:**

1. **La app (Cristian):** crea la factura en el celular con su número consecutivo, dentro del rango autorizado, y arma los datos que exige.
2. **El ERP (no es de Cristian):** la recibe, la procesa y la publica en la DIAN.

No decir "integré la DIAN" ni "hice la facturación electrónica". Sí decir "genero la factura en el celular y el ERP la publica en la DIAN".

### Resultado

- La empresa pasa de una aplicación alquilada a una propia, que cubre la jornada del vendedor desde el inicio hasta el cierre de inventario.
- **Estado: en desarrollo.** Salida prevista para mayo de 2027. En la página va "En desarrollo", sin la fecha: es información de la empresa.
- Pasa a "En producción" el día que salga, no antes.

### Texto para la página (por aprobar)

- **Qué hice:** Construí el módulo con el que un vendedor de ruta vende y genera la factura en la tienda, aunque no tenga señal.
- **Cómo:** Todo se guarda primero en el celular y se envía cuando hay señal. Si una venta llega dos veces, no se duplica.
- **Tecnologías:** Java, Android, Room, Retrofit
- **Estado:** En desarrollo
- **Problema:** La empresa alquilaba la aplicación y quería una propia. Un vendedor factura en la tienda, y si la app depende de la señal, la
  venta se detiene.
- **Movimiento 1:** Al empezar el día se descarga todo lo necesario: clientes, precios, productos e inventario.
- **Movimiento 2:** El pedido y el inventario del vehículo cambian juntos, en una sola transacción.
- **Movimiento 3:** La factura se guarda en el celular con un identificador único.
- **Movimiento 4:** Cuando hay señal, las facturas suben en cola, en el orden de su número. Hasta que no sube una, no sale la siguiente.
- **Resultado:** Una aplicación propia y nativa de Android que cubre la jornada completa: el vendedor puede vender sin señal, y reintentar no crea ventas repetidas.

### Privado: no va a la página

- Los nombres de módulos, clases, prefijos y estados internos.
- La cantidad de servicios a los que se conecta la app y cómo se autentica con cada uno.
- Que las respuestas del backend llegan con formatos distintos y por eso se leen a mano. Es una crítica al sistema de la empresa. En una
  entrevista se puede contar sin nombrarla: "me tocó un backend con respuestas inconsistentes y lo aislé en una capa".
- **Riesgo por revisar en Kikes:** las claves guardadas en `BuildConfig` se pueden sacar del APK. Lo recomendable es que el servidor
  entregue un token por usuario.

### Para la entrevista

- ¿Cómo evitas que dos vendedores usen el mismo número de factura sin internet? [PENDIENTE]
- ¿Qué pasa si el servidor guarda la factura, pero la respuesta no llega? El estado "enviado" no alcanza: ahí actúan el identificador único y
  el 409.
- ¿Por qué cuatro hilos y no uno por descarga? ¿Por qué el grupo de hilos es compartido?
- ¿Qué pasa si la descarga del inicio del día queda a medias? [PENDIENTE]
- ¿Tu app se conecta con la DIAN? No: genera la factura y el ERP la procesa y la publica.
- ¿Qué pasa si el ERP o la DIAN rechazan una factura que ya se entregó en la tienda? [PENDIENTE]
- **¿Qué pasa si la primera factura de la cola falla siempre?** Las demás quedan esperando. ¿Se avisa, se corrige o se anula? [PENDIENTE]
- ¿Por qué las descargas van en paralelo y las facturas en cola? Las descargas no dependen una de otra; las facturas sí, por el consecutivo.
- ¿Cómo lo probaste? [PENDIENTE]

---

## 2. Entregas

**Kikes · 2026**

### Contexto

En preventa, el pedido se toma un día y se entrega otro. El repartidor sale con pedidos ya vendidos: los entrega, los factura en el
momento y resuelve lo que no salió como se esperaba.

**Antes:** no había una aplicación de entregas. El repartidor salía con su ruta en una app que solo mostraba los clientes y su ubicación.
Lo demás se anotaba a mano.

### El día del repartidor

1. **Inicio:** descarga clientes, pedidos del día, cambios de producto, inventario del vehículo, precios y datos de facturación.
2. **Ruta:** ve a quién le falta entregar, con filtros y ordenado por cercanía. El GPS indica si está en el sitio del cliente.
3. **Cliente:** ve en una sola lista los pedidos y los cambios de producto pendientes.
4. **Entrega y factura:** factura lo que de verdad entregó. Si es distinto a lo pedido, la diferencia queda como novedad y el inventario
   se ajusta.
5. **Cambios de producto:** el cliente firma en el celular y queda un PDF. Si no se pudo entregar, se registra el motivo.
6. **Novedades:** motivos de no entrega y diferencias, con fotos y observaciones.
7. **Cierre:** inventario final e indicadores: vendido, entregado y por visitar.

También: consulta y anulación de facturas, y avisos por correo sobre la factura electrónica.

### Stack

Java 17, Android nativo (mínimo Android 7.1), MVVM con ViewModel y LiveData, Room, Retrofit y OkHttp, Navigation Component con Safe Args,
Material 3, ubicación de Google (FusedLocationProvider) y envío de archivos en varias partes (multipart).

### Arquitectura destacable

| Decisión | Por qué |
|---|---|
| **Cada factura se reporta a dos sistemas,** el de facturación y el ERP, con un estado y un reintento para cada uno. | Si uno falla, se reintenta solo ese. El otro no se repite. |
| **Las facturas se suben en cola, en el orden del consecutivo.** Hasta que no suba la 1, no sale la 2. | La numeración de la DIAN es consecutiva: así llegan en orden y sin saltos. |
| **El estado del cliente se calcula,** no se escribe a mano. Sale de todos sus pedidos del día: si falta alguno, "en proceso"; si alguno no se entregó, "no entregado"; si todos se entregaron, "entregado". | Nunca queda un cliente marcado como entregado con un pedido pendiente. |
| **La firma se guarda en el celular antes de enviarla.** | Si falla la red, el cliente no tiene que firmar otra vez. |
| **Pedidos y cambios de producto se unen en una sola lista,** aunque vienen de tablas distintas y sin una llave en común. | El repartidor ve todo lo del cliente en un solo lugar. |
| **Lo que solo sabe el celular sobrevive a la sincronización:** antes de reemplazar los datos del servidor, se leen esos campos y se vuelven a poner. | Actualizar no borra el avance de la jornada. |
| **La ubicación viaja con la factura.** | Queda registrado si se hizo en el sitio del cliente. |

### Resultado

- El repartidor pasa de anotar a mano a hacer toda la jornada en el celular: inicio, entrega, factura, novedades y cierre de
  inventario.
- **Estado:** sale el 28 de diciembre de 2026. [PENDIENTE: confirmar que salió, y ahí se marca "En producción"]

### Texto para la página (por aprobar)

- **Qué hice:** Construí el módulo con el que un repartidor entrega pedidos ya vendidos, los factura y registra las novedades.
- **Cómo:** Cada factura se reporta a dos sistemas, con un reintento para cada uno. Si uno falla, el otro no se repite.
- **Tecnologías:** Java, Android, Room, Retrofit
- **Estado:** En producción, desde que salga
- **Problema:** La aplicación del repartidor solo mostraba los clientes y su ubicación. Lo demás se anotaba a mano.
- **Movimiento 1:** El repartidor factura lo que de verdad entregó. La diferencia queda como novedad.
- **Movimiento 2:** Las facturas se guardan en el celular y suben en cola, en el orden de su número, a dos sistemas.
- **Movimiento 3:** Si uno no responde, queda pendiente solo ese y se reintenta después.
- **Movimiento 4:** El estado del cliente se calcula con todos sus pedidos del día.
- **Resultado:** Lo que se anotaba a mano queda en una sola aplicación, y una falla en un sistema no detiene la entrega.
- **Pizarra sugerida:** una factura sale hacia dos sistemas. Uno la recibe a la primera; el otro falla y llega en el reintento.

### Privado: no va a la página

- Los nombres de los dos sistemas, las rutas de la API, las clases y los prefijos.
- Que el mismo servicio responde a veces un PDF y a veces un JSON.

### Para la entrevista

- ¿Qué pasa si un sistema tiene la factura y el otro no? ¿Quién se da cuenta, y cómo se resuelve? [PENDIENTE]
- **¿Qué pasa si la primera factura de la cola falla siempre?** Las demás quedan esperando. ¿Se avisa, se corrige o se anula? [PENDIENTE]
- ¿La cola aplica para los dos sistemas o solo para el de facturación? [PENDIENTE]
- ¿Por qué calcular el estado y no guardarlo?

---

## 3. Alistamiento y despacho en bodega

**Somic · 2025**

### Contexto

Desarrollo dentro de un ERP que usan varias distribuidoras de medicamentos. Antes de facturar una venta, la bodega tiene que buscar la
mercancía, empacarla y despacharla, y algunos productos necesitan frío.

**Antes:** el jefe de bodega repartía el trabajo a mano.

### Cómo funciona

1. **Programación:** en la web se define qué auxiliar trabaja en cada sector, subsector o ubicación. Cada parte tiene un solo responsable.
2. **Remisión de venta:** al guardarla, el sistema mira de dónde sacar cada producto, según lo que hay.
3. **División:** crea un movimiento por cada sector, subsector o ubicación, y separa la carga fría de la seca.
4. **Asignación:** cada movimiento le llega al celular del auxiliar de esa parte. Si no hay ninguno programado, queda sin asignar y se
   asigna desde una pantalla que los reúne todos.
5. **Alistamiento:** el auxiliar busca la mercancía, digita las cantidades y cierra la preparación.
6. **Empaque:** le llega a quien tiene el rol de empacar.
7. **Despacho:** sale la mercancía y la venta queda lista para facturar.

### Stack

- **Web:** GeneXus, compilado en Java
- **Móvil:** GeneXus, compilado en Java, y Android nativo con Java (Android Studio)
- **Backend:** Node.js y Spring Boot
- **Base de datos:** SQL Server

### Arquitectura destacable

| Decisión | Por qué |
|---|---|
| **Guardar la remisión reparte todo el trabajo.** | El jefe de bodega ya no asigna uno por uno. |
| **La división se configura por bodega:** sector, subsector o ubicación. | Cada una se organiza distinto. |
| **La carga fría nunca se mezcla con la seca** en un mismo documento. | Lo garantiza el sistema, no la memoria de alguien. |
| **Un solo responsable por cada parte.** | Se sabe quién alista cada cosa. |
| **Lo que no se pudo asignar queda visible.** | Ningún pedido se pierde por falta de programación. |
| **Cada etapa abre la siguiente.** | No se empaca lo que no se ha alistado. |

### Resultado

- **Estado: en producción.** Lo usan varias empresas.
- Cristian fue el ingeniero asignado a la salida en vivo con un cliente, junto con una compañera de soporte.

### Texto para la página (por aprobar)

- **Qué hice:** Construí, en web y en móvil, el proceso que reparte cada venta entre los auxiliares de bodega y la lleva hasta el despacho.
- **Cómo:** Al guardar la venta, el sistema la divide por zonas, separa la carga fría de la seca y le asigna cada parte a su responsable.
- **Tecnologías:** GeneXus, Java, Android, Spring Boot, Node.js, SQL Server
- **Estado:** En producción
- **Problema:** El jefe de bodega repartía el trabajo a mano, y hay medicamentos que no pueden ir con los demás.
- **Movimiento 1:** Se programa qué auxiliar trabaja en cada parte de la bodega.
- **Movimiento 2:** Al guardar la venta, el sistema crea un movimiento por cada zona y separa la carga fría.
- **Movimiento 3:** Cada movimiento le llega al celular de su responsable, que alista y cierra.
- **Movimiento 4:** Al cerrar, pasa a empaque y después a despacho.
- **Resultado:** El trabajo se reparte solo al guardar la venta. Está en producción y lo usan varias empresas.
- **Pizarra sugerida:** una venta se divide en dos zonas, cada una con su auxiliar, y se junta en el despacho.

### Privado: no va a la página

- Los nombres del sistema y de los clientes, y la cantidad de empresas.

### Para la entrevista

- ¿Qué pantallas del móvil eran en GeneXus y cuáles en Android nativo, y por qué? [PENDIENTE]
- ¿Qué hacía Node.js y qué hacía Spring Boot? [PENDIENTE]
- ¿Qué pasa si el auxiliar no encuentra la cantidad que dice el sistema? Se hace una reorganización, que es otro desarrollo.
- ¿Qué pasa si no hay auxiliar programado? El movimiento queda sin asignar y se asigna desde la web.

---

## Inventario físico

## Reorganización de bodega

## Costeo avícola

## SweetNest

## Inventario de activos

## PQRSDF

## Proyecto de grado

## PuppeteerSoft

## Certificados

## Asistencia de estudiantes

## API en .NET

---

# Logros
