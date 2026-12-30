[HomeLab Debian](../README.md) / Experiencia práctica

# Tres fallos que cambiaron mi forma de administrar el servidor

## 1. La base de datos estaba importada y la pantalla seguía en blanco

**Síntoma.** Tras exportar el SQL e importarlo en MariaDB, la copia local de WordPress no se veía correctamente.

**Qué faltaba.** Las entradas estaban en la base de datos. El código de los plugins, las imágenes y el tema dependían de los archivos del sitio. Repetí la migración con All-in-One WP Migration para trasladar ambos conjuntos.

**Cómo lo compruebo ahora.** Abro una entrada con una imagen, reviso el tema y entro en el panel. Al comprobar tres exportaciones con el [script de Node.js](../verify-ai1wm-crc.js), una presentó dos discrepancias de CRC. Una suma correcta solo comprueba la integridad de los datos que contiene la copia. [Procedimiento de recuperación](04-copias.md).

## 2. Debian estaba conectado, pero SSH fallaba antes de pedir la contraseña

**Diagnóstico.** En Windows aparecía un error de permisos antes del inicio de sesión. El servidor seguía en la red privada. Otra VPN del cliente interfería con el tráfico de Tailscale.

En otra ocasión el fallo continuó después de reiniciar. Comprobé que la regla de acceso por Tailscale persistía. El registro de Fail2ban mostraba que había recuperado un bloqueo anterior del propio cliente.

**Resolución.** Se retiró solo el bloqueo del equipo identificado. Se verificó que el acceso volvía tras reiniciar Fail2ban, manteniendo la protección para el resto de la red. Hoy separo las pruebas de conectividad, filtrado y autenticación antes de cambiar reglas. [Guía de diagnóstico](incidencias.md).

## 3. WordPress avisaba de una extensión ausente

**Diagnóstico.** Faltaba mysqli en el entorno de PHP que servía la página. La salida de PHP en la terminal podía corresponder a otra configuración.

**Resolución.** Recuperé la web activando los módulos de MySQL para PHP 8.4 y reiniciando Apache. No quedó determinado por qué faltaban. En el [ejercicio de PHP](php.md) pruebo la extensión a través del propio servidor web.

## Qué consideraría una prueba completa

El servicio arranca, responde desde el cliente previsto y recupera sus datos en una segunda instalación. Para un túnel añado una prueba de acceso autorizado y otra sin sesión. Para una tarea automática reviso el resultado de la última ejecución además del estado del temporizador.
