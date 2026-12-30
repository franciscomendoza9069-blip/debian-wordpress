[Inicio](../README.md) / Aula

# Moodle con PostgreSQL

El inventario mostró dos contenedores asociados al aula. El siguiente montaje didáctico utiliza la imagen de desarrollo de MoodleHQ y datos ficticios. Las versiones aquí elegidas son las del ejercicio. [Requisitos de Moodle 5.2](https://moodledev.io/general/releases/5.2) · [Imagen PHP de MoodleHQ](https://github.com/moodlehq/moodle-php-apache).

## 1. Preparar el código

Completa [PostgreSQL](postgresql.md) primero. En Debian, desde tu cuenta normal, descarga el código de la rama estable. El contenedor debe poder leer el directorio, que queda protegido en el host por la carpeta privada superior.

```bash
cd "$HOME/taller-aula"
(umask 022 && git clone --depth 1 --branch MOODLE_502_STABLE https://github.com/moodle/moodle.git moodle)
git -C moodle rev-parse HEAD
sudo docker compose up -d aula
sudo docker compose ps
sudo docker compose exec -u www-data aula test -w /var/www/moodledata
```

Registra la revisión para poder reproducir el código. Si el directorio de datos no es escribible, comprueba los permisos del volumen recién creado. Puedes asignar solo su raíz a www-data con `sudo docker compose exec -u root aula chown www-data:www-data /var/www/moodledata`. El código se monta en modo lectura.

## 2. Abrir la instalación local

En PowerShell crea un túnel desde Windows al puerto publicado por Compose. Ajusta la cuenta y la IP.

```powershell
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8089:127.0.0.1:8089 alumno@192.168.1.50
```

Abre [el aula local](http://127.0.0.1:8089) y sigue el [instalador de Moodle](https://docs.moodle.org/502/en/Installing_Moodle). Si responde el listado de archivos en vez del instalador, detente y confirma que la imagen sirve el subdirectorio public.

| Campo | Valor para el laboratorio |
| --- | --- |
| Dirección web | http://127.0.0.1:8089 |
| Datos | /var/www/moodledata |
| Controlador | PostgreSQL |
| Servidor y puerto | db y 5432 |
| Base y usuario | aula y aula |
| Contraseña | La del rol aula, distinta de la administrativa |

Al estar el código protegido, el instalador puede pedirte crear el archivo de configuración. Mantén una sesión SSH abierta en Windows y utiliza otra terminal conectada a Debian. Copia el texto generado a `sudoedit moodle/config.php` en Debian. Si el editor no permite crear el archivo en una carpeta propiedad de tu usuario, créalo con nano y restringe los permisos inmediatamente. Comprueba el grupo con `sudo docker compose exec aula id -g www-data` y asigna ese mismo grupo numérico al archivo con `sudo chown root:$(sudo docker compose exec -T aula id -g www-data) moodle/config.php`. Aplica `sudo chmod 640 moodle/config.php`. Guárdalo fuera del control de versiones. Continúa y crea una cuenta administradora con una contraseña exclusiva.

## 3. Comprobar la persistencia

Crea un curso ficticio y añade un PDF de ejemplo. Ejecuta las tareas pendientes desde Debian y reinicia solo la web.

```bash
sudo docker compose exec -T -u www-data aula php /var/www/html/admin/cli/cron.php
sudo docker compose restart aula
```

Vuelve a entrar y abre el PDF. Para un aula permanente programa el [cron de Moodle](https://docs.moodle.org/502/en/Cron) cada minuto desde el directorio del proyecto. No dejes la atención de tareas en manos de una ejecución manual.

## 4. Guardar una copia coherente

En un laboratorio sin cron externo detén el servicio aula, realiza el [volcado de PostgreSQL](postgresql.md) y, en la misma terminal, usa la variable destino de ese paso. Si hay un cron programado, páusalo antes.

```bash
sudo docker compose run --rm --no-deps -T --entrypoint tar aula -C /var/www/moodledata -czf - . > "$destino/cursos.tar.gz"
tar -tzf "$destino/cursos.tar.gz" >/dev/null
sudo docker compose start aula
```

Conserva de forma cifrada la configuración, el código exacto con sus plugins, el volcado y el volumen de datos. Reactiva las tareas que hayas pausado. La prueba de recuperación consiste en reconstruir una segunda aula aislada y abrir el mismo PDF.
