[Inicio](../README.md) · [Copias](04-copias.md)

# Incidencias del servidor

| Síntoma | Qué comprobar primero |
| --- | --- |
| APT no resuelve nombres | Comprueba la ruta con `ip route` y la resolución con `getent hosts deb.debian.org`. Revisa el DNS que entrega el router. |
| SSH falla antes de pedir la contraseña | Comprueba `tailscale status` en ambos equipos. En mi caso otra VPN en Windows interfería con el tráfico. |
| SSH sigue bloqueado tras reiniciar | Revisa `sudo fail2ban-client status sshd` desde la consola. Fail2ban había restaurado un bloqueo. Comprueba qué equipo lo originó y espera a que caduque. |
| La página local no abre | En Debian prueba `curl -I http://127.0.0.1:8088/`. Si responde, comprueba el túnel de Windows. |

## Recuperar la web tras un error de mysqli

WordPress indicaba que faltaba la extensión de MySQL. Recuperé la web tras instalar o activar las extensiones de MySQL para PHP 8.4 y reiniciar Apache. Quedó sin determinar qué provocó la ausencia del módulo.

Si se repite, mi primera comprobación será identificar la versión de PHP y las extensiones que carga Apache. La consola puede usar otra configuración. Después de corregir el módulo, comprobaré la portada y el acceso al panel.

## Comprobar una exportación de All-in-One WP Migration

Desde la raíz del repositorio, con Node.js y sin dependencias externas, ejecuta sobre una copia local de confianza:

~~~sh
node verify-ai1wm-crc.js "copia.wpress"
~~~

El script lee el archivo completo en memoria y compara el tamaño y el CRC32 del contenido con los valores del registro final. También comprueba el CRC32 de cada entrada. Está pensado para el formato con cabeceras de 4377 bytes y CRC incluido. El informe JSON puede contener rutas privadas.

| Entradas analizadas | Tamaño y CRC global coinciden | Entradas con discrepancias |
| ---: | :---: | ---: |
| 16 139 | Sí | 0 |
| 15 463 | No | 2 |
| 6 | Sí | 0 |

Para interpretar el resultado, revisa que archiveCrcOk sea true y fileCrcErrors esté vacío. Un archivo pequeño puede pasar ambas comprobaciones aunque falte parte del sitio. Antes de depender de una copia, prueba la restauración en un entorno aislado y revisa páginas, imágenes y acceso al panel.

Las exportaciones, credenciales y configuraciones de producción quedan fuera del repositorio.
