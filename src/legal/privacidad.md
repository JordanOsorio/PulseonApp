# Política de privacidad de Pulse-On

Versión 2026.12.18. Idioma: español. Esta versión entra en vigencia cuando Fracto SpA la publique. Hasta esa publicación es un borrador. No afirma, por sí sola, el cumplimiento de la Ley 19.628 ni de la Ley 21.719.

## 1. Responsable

El responsable del tratamiento es Fracto SpA, RUT 78.217.501-7, con domicilio en Eulogia Sánchez 065, Providencia, Santiago, Chile. El contacto para ejercer derechos o hacer preguntas es contacto@fracto.cl. No se pedirá la contraseña por ese correo. El sitio es https://pulseon.cl.

## 2. A quién se dirige

Pulse-On está dirigido a personas de 18 años o más, en Chile. No está diseñado para niños, niñas ni adolescentes. La cuenta parte de una declaración de edad. Si después se registra una fecha de nacimiento que no cumple el mínimo, el servicio deja de estar disponible para esa cuenta. Sin fecha de nacimiento, el sistema no comprueba la edad por otro medio.

## 3. Qué datos se tratan

Según lo que la persona use, se distinguen estas categorías.

**Datos esenciales de cuenta.** Nombre, correo y contraseña transformada con un hash. Se envían al servicio para crear la cuenta, iniciar sesión y recuperar el acceso.

**Datos de perfil.** Fecha de nacimiento, sexo y motivos para usar la aplicación, cuando la persona los entrega. Quedan en el celular y, si se guardan en la cuenta, también en la base del servicio.

**Datos de salud informados en el perfil.** Altura y peso, solo si la persona autoriza el tratamiento de datos de salud dentro de Pulse-On. Esa autorización no envía altura ni peso a Google Gemini.

**Datos de Apple Health y Health Connect.** Pasos, sueño y otras series que la persona permita leer en el celular. Permanecen en la aplicación para mostrarse. No se envían a la base de datos ni al servicio de inteligencia artificial.

**Registros manuales de actividad.** Rutinas, progresos y comidas que la persona anota. Se guardan en el celular. No se sincronizan hoy con la base de la cuenta.

**Fotografías y descripciones.** La imagen de una comida, o un texto que la describe, solo si la persona autoriza ese análisis. La aplicación corrige la orientación y quita metadatos EXIF y GPS antes de enviar la imagen. El servicio vuelve a quitar esos metadatos. Si no puede hacerlo, rechaza la imagen y no la envía al modelo. Si la preparación falla, no se envía la foto original. El contenido visible de la foto o del texto sí puede incluir, si la persona lo pone ahí, un nombre, una cara u otro dato. Quitar metadatos no anonimiza lo que se ve en la imagen.

**Resultados generados por inteligencia artificial.** Estimaciones nutricionales y planes de entrenamiento. Son orientativos y pueden ser incorrectos. El plan generado puede guardarse en el celular. El servicio de inteligencia artificial conserva el resultado en una caché breve para entregar o reintentar el mismo trabajo.

**Datos técnicos de seguridad.** Token de acceso, identificador de la cuenta dentro de ese token, generación de sesión y controles para cortar el acceso. La dirección IP se usa de forma transitoria para limitar abusos. El registro de consentimientos no guarda IP, correo ni contraseña.

**Registros de consentimiento.** Finalidad, estado, versión del documento, momento y origen de la aceptación, el rechazo o la revocación. Se asocian a la cuenta mientras esta existe.

**Telemetría y consumo de proveedores.** Intentos de inteligencia artificial con tipo de operación, modelo, resultado técnico y conteo de tokens o costo, asociados a la cuenta mientras existe. Al eliminar la cuenta, esos intentos pasan a totales diarios sin identificador de cuenta.

**Datos almacenados solo en el celular.** Base local de la aplicación, preferencias, fotografías de comidas ya guardadas y una copia del estado de consentimientos para poder trabajar sin conexión. El token de sesión se guarda en el almacén seguro del sistema. La base local y las fotos no tienen un cifrado propio de Pulse-On y pueden entrar en un respaldo del dispositivo.

**Información en la base y en la cola.** La cuenta, el perfil autorizado, los consentimientos y el consumo identificable están en PostgreSQL. Redis guarda sesiones cortadas, límites de uso, trabajos en curso y cachés de inteligencia artificial. Esos datos de Redis no son el historial permanente de la cuenta.

No se piden diagnósticos ni historial clínico para esta versión. Las limitaciones de entrenamiento se filtran en el celular para armar el catálogo. Al modelo de un plan se envían el nivel, el objetivo, los días, la duración, el equipo y la lista de ejercicios ya filtrada. No se envían edad, sexo, altura, peso, lesiones, limitaciones, nombre, correo ni identificadores de cuenta. Un cliente anterior todavía puede mandar algunos de esos campos al servicio: el servicio los descarta y no los reenvía al modelo.

## 4. Qué sale del celular y qué se queda

Sale hacia el servicio de cuentas: nombre, correo, contraseña en el alta, y luego el perfil que la persona guarde, incluida altura y peso solo con autorización de salud.

Sale hacia el servicio de inteligencia artificial, además del token de acceso: la fotografía o la descripción, y en un plan el nivel, el objetivo, el horario, el equipo y los ejercicios filtrados. No salen el nombre, el correo ni la contraseña como campos del análisis. Tampoco salen edad, sexo, altura, peso, limitaciones ni las series de Apple Health o Health Connect. El servicio sí conoce el identificador de la cuenta porque está en el token, y lo usa para el permiso, el cupo y el registro de consumo. Ese identificador no se copia en el mensaje que recibe el modelo.

Se queda en el celular: lecturas de salud del sistema, registros manuales, fotos guardadas, preferencias y la base local.

## 5. Para qué

- Crear y proteger la cuenta, iniciar sesión y recuperar el acceso.
- Mostrar el catálogo y lo que la persona registra en el celular.
- Aplicar los límites del plan vigente.
- Estimar nutrientes o proponer un plan cuando existe una autorización específica.
- Atender una eliminación o un ejercicio de derechos.
- Prevenir abuso y cortar sesiones que ya no deben valer.

No hay publicidad ni cesión de datos para marketing en esta versión. Pulse-On no entrena un modelo propio con las fotografías ni con los textos.

## 6. Encargados y transferencias

Estos proveedores pueden tratar datos fuera de Chile. Esta política no afirma que exista un contrato de encargado firmado ni una certificación que Fracto no haya incorporado al expediente. La retención de cada proveedor es la suya y no se confunde con la de Pulse-On.

**Contabo.** Aloja la aplicación de cuentas y el servicio de inteligencia artificial en un servidor virtual de la Unión Europea. La geolocalización de la dirección IP apunta a Francia, en la zona de Grand Est, comuna de Lauterbourg. El domicilio físico exacto del centro de datos todavía no está confirmado en el contrato. Esta política no publica la dirección IP del servidor.

**Supabase.** Opera la base PostgreSQL. El administrador confirmó que el proyecto y sus respaldos están en Estados Unidos.

**Google Gemini.** El administrador confirmó que el proyecto usado en producción tiene facturación activa. Por las condiciones públicas de la API de pago, Google trata los mensajes y las respuestas como encargado y no los usa para mejorar sus productos. Google registra mensajes y respuestas durante un periodo limitado para detectar abusos y para divulgaciones legales, y ese material puede almacenarse de forma transitoria en países donde Google o sus agentes tengan instalaciones. La integración actual no usa búsqueda fundamentada ni una conversación con estado guardado por Google. Los registros de desarrollo que Google ofrece en el proyecto, y el plazo en que los conserva, dependen de la configuración de ese proyecto y todavía deben confirmarse. Una fotografía o un texto pueden identificar a la persona por lo que ella incluya, aunque Pulse-On no adjunte su nombre ni su correo.

**Resend.** Envía correos transaccionales, como la bienvenida y la recuperación de contraseña. Esos correos llevan el nombre y el correo de la cuenta. El de bienvenida no adjunta la versión ni el texto legal aceptado. El país de tratamiento del proveedor queda pendiente de confirmación contractual.

**Vercel.** Aloja el sitio https://pulseon.cl. El sitio no instala una herramienta de analítica propia. Guarda en el navegador la sesión del portal y la preferencia de tema. Carga tipografías desde Google Fonts, de modo que una visita puede comunicar datos técnicos de conexión a Google. El país de tratamiento de Vercel queda pendiente de confirmación contractual.

## 7. Autorizaciones

Son distintas y no se aceptan con una sola casilla:

1. Términos y condiciones.
2. Constancia de lectura de esta política.
3. Tratamiento de los datos esenciales de la cuenta.
4. Declaración de mayoría de edad.
5. Datos de salud y actividad, opcional.
6. Análisis de fotografías, opcional.
7. Análisis por texto, opcional.
8. Planes de entrenamiento con inteligencia artificial, opcional.

Las opcionales nacen desactivadas. Revocarlas detiene usos futuros de esa función. No borra la cuenta, no borra sola los datos del celular y no equivale a quitar el permiso de Apple Health o Health Connect. Un cambio material de finalidad, proveedor o tratamiento pedirá una autorización nueva. Usar la aplicación no renueva sola una autorización específica.

## 8. Derechos

La persona puede pedir acceso, rectificación y eliminación. También puede pedir el bloqueo de un dato cuando corresponda discutir su exactitud o su licitud, y puede oponerse a un tratamiento que dependa de una autorización, revocándola. La Ley 19.628 reconoce derechos sobre datos personales. La Ley 21.719, que entra en vigencia el 15 de octubre de 2027, ampliará el marco. Esta política no afirma que el servicio ya cumpla esa ley futura ni un plazo de respuesta que Fracto no haya definido.

La vía es contacto@fracto.cl. No se debe enviar la contraseña. La eliminación de la cuenta está en la aplicación y en https://pulseon.cl/eliminar-cuenta, también si falta aceptar una versión nueva.

Estas acciones no son la misma:

- Revocar una autorización deja sin efecto usos futuros de esa finalidad y mantiene la cuenta.
- Eliminar la cuenta borra la cuenta y los datos ligados a ella en la base operativa, con los residuos descritos más abajo.
- Eliminar datos del dispositivo ocurre en el celular cuando la eliminación de la cuenta se confirma. Si la confirmación falla, los datos locales se conservan.
- Revocar un permiso del sistema operativo se hace en los ajustes del celular y no borra la autorización registrada por Pulse-On.

Hoy la persona puede hacer por sí misma la rectificación del perfil, la revocación de autorizaciones y la eliminación de su cuenta. Fracto no tiene todavía un procedimiento interno terminado para entregar una copia completa, bloquear un dato disputado o atender una solicitud que no pueda resolverse desde la aplicación.

## 9. Retención y eliminación

Los datos de la cuenta se conservan mientras la cuenta existe. Al confirmar la eliminación, la cuenta y los datos ligados a ella en la base operativa —incluidos los consentimientos— se borran. No se conservan ahí el nombre ni el correo para auditoría.

No toda la información desaparece en el mismo momento.

- Puede quedar un marcador de la eliminación. Es un seudónimo calculado de forma que no muestra el nombre ni el correo. No es un dato anónimo: quien conserva el secreto puede volver a relacionarlo con el identificador de esa cuenta. También quedan totales diarios de costo del proveedor, sin identificador de cuenta, y una marca técnica de intentos ya contados.
- Durante un plazo breve, equivalente a la vigencia del token de acceso, el servicio puede responder que la cuenta fue eliminada. Si el token ya expiró, la respuesta es un rechazo genérico de sesión y no incluye ese aviso. Un celular desconectado conserva sus datos locales hasta que vuelve a conectarse y recibe la confirmación de eliminación. Si solo recibe el rechazo genérico, la aplicación cierra la sesión y no borra por eso la base local.
- Los archivos temporales y la caché de inteligencia artificial se borran al terminar el trabajo o al vencer el plazo configurado para ese trabajo. Ante un fallo se reintenta un número acotado de veces y el archivo permanece mientras el reintento sigue abierto. Cancelar la espera no detiene una llamada que ya empezó. Esos plazos son de operación, del orden de minutos, y no son una política de conservación de la cuenta.
- Los respaldos de la base están en Estados Unidos. Fracto aprobó una política de respaldo diario con retención de 30 días. Esa rotación todavía no está verificada como operativa. Hasta esa verificación, esta política no afirma que un respaldo anterior a 30 días ya haya sido eliminado.
- Una restauración de un respaldo antiguo puede volver a crear una cuenta ya eliminada y un consentimiento ya revocado. Reconciliar esos hechos depende de un procedimiento manual. No es una garantía automática.
- El celular puede conservar una copia en un respaldo del sistema aunque la aplicación borre su base. Pulse-On no controla esa copia.

## 10. Seguridad

El acceso usa tokens con rotación y con cortes de sesión. Las contraseñas no se guardan en texto plano. La base del celular no está cifrada por la aplicación. Ninguna medida se presenta aquí como invulnerable.

## 11. Cambios

La versión y la fecha van en el encabezado. Una versión publicada no se reescribe en silencio. Si el texto cambia, se publica otra versión. El texto de cada versión se conserva asociado a su hash. La aplicación muestra el texto vigente antes de aceptarlo. Todavía no entrega por sí sola un archivo con la copia exacta aceptada. Se puede pedir a contacto@fracto.cl.
