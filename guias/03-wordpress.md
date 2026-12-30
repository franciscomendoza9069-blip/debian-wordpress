[Inicio](../README.md) · Paso 3 de 4

# Tu primera web en el laboratorio

Usaremos Apache para recibir peticiones, PHP para ejecutar WordPress y MariaDB para guardar entradas y opciones. La web escuchará únicamente en el propio servidor. Windows la verá mediante un túnel SSH. Estas instrucciones presuponen un Debian limpio, sin otros sitios.

## 1. Debian · preparar los servicios

```bash
sudo apt install apache2 mariadb-server libapache2-mod-php php-mysql php-curl php-gd php-mbstring php-xml php-zip php-intl curl ca-certificates openssl
sudo systemctl enable --now mariadb apache2
sudo systemctl is-active mariadb apache2
```

Ambos deben mostrar `active`. Apache instala una página predeterminada. Antes de poner datos en el equipo, guarda su configuración inicial y abre el archivo de puertos.

```bash
sudo cp -n /etc/apache2/ports.conf /etc/apache2/ports.conf.original
sudoedit /etc/apache2/ports.conf
```

En este servidor dedicado deja como único contenido `Listen 127.0.0.1:8088`. A continuación abre `sudoedit /etc/apache2/sites-available/taller.conf` y pega el [sitio de ejemplo](../ejemplos/taller.conf). Usaremos enlaces permanentes simples.

## 2. Crear una base vacía y un usuario local

En Debian genera una contraseña única con `openssl rand -hex 24` y guárdala en tu gestor. Abre MariaDB con `sudo env MYSQL_HISTFILE=/dev/null mariadb`. En el indicador de MariaDB ejecuta este SQL **sustituyendo primero el marcador**. Si la base o el usuario ya existen, detente y revisa el montaje.

```sql
CREATE DATABASE taller CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'wp_taller'@'localhost' IDENTIFIED BY 'SUSTITUIR_ANTES_DE_EJECUTAR';
GRANT ALL PRIVILEGES ON taller.* TO 'wp_taller'@'localhost';
EXIT;
```

El permiso solo cubre la base del laboratorio. Ejecuta `mariadb -u wp_taller -p taller -e "SELECT DATABASE();"` e introduce la contraseña cuando la pida. Debe devolver `taller`.

## 3. Descargar WordPress

Ejecuta cada bloque en Debian. Usa un directorio temporal nuevo y detente si ya existe el destino.

```bash
trabajo=$(mktemp -d)
curl -fL https://wordpress.org/latest.tar.gz -o "$trabajo/wp.tar.gz"
tar -xzf "$trabajo/wp.tar.gz" -C "$trabajo"
sudo mkdir /srv/taller
sudo cp -R "$trabajo/wordpress" /srv/taller/
cd /srv/taller/wordpress
sudo chown -R root:www-data .
sudo install -d -o www-data -g www-data -m 0750 wp-content/uploads
sudo cp wp-config-sample.php wp-config.php
sudo chown root:www-data wp-config.php
sudo chmod 640 wp-config.php
sudoedit wp-config.php
```

En [wp-config.php](https://developer.wordpress.org/apis/wp-config-php/) cambia los valores existentes de DB_NAME, DB_USER, DB_PASSWORD y DB_HOST por `taller`, `wp_taller`, tu contraseña y `localhost`. Sustituye las ocho claves y sales de ejemplo por valores distintos generados localmente con `openssl rand -hex 48` para cada una. Antes del comentario final de configuración añade estas líneas una sola vez.

```php
define( 'WP_ENVIRONMENT_TYPE', 'local' );
define( 'WP_HOME', 'http://127.0.0.1:8088' );
define( 'WP_SITEURL', 'http://127.0.0.1:8088' );
define( 'DISABLE_WP_CRON', true );
```

Esto fija la URL del laboratorio y desactiva la ejecución automática de tareas de WordPress al visitar páginas. Los plugins aún podrían contactar con servicios externos. Solo la carpeta de subidas queda escribible por Apache. Las actualizaciones de código y la instalación de plugins se hacen desde Debian con una cuenta administradora.

## 4. Activar y comprobar

```bash
sudo a2dissite 000-default
sudo a2ensite taller
sudo apache2ctl configtest
```

Espera a ver **Syntax OK** antes de continuar. Si falla, revisa el archivo y la línea que indica Apache.

```bash
sudo systemctl restart apache2
sudo ss -ltnp | grep apache2
curl -I http://127.0.0.1:8088/
```

Comprueba que Apache escucha solo en `127.0.0.1:8088`. Una redirección al instalador es normal.

## 5. Windows · abrir el túnel

En otra ventana de PowerShell sustituye el destino por tu usuario y tu IP local o de Tailscale.

```powershell
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8088:127.0.0.1:8088 alumno@192.168.1.50
```

La ventana queda ocupada mientras el túnel está activo. En Windows abre [http://127.0.0.1:8088](http://127.0.0.1:8088), elige el idioma y crea un administrador de WordPress distinto del usuario de MariaDB. Publica una entrada llamada **Prueba de taller** con una imagen. Comprueba que se ve desde otra pestaña. Ctrl+C cierra el túnel.

[Anterior](02-acceso.md) · [Siguiente → Migración y copias](04-copias.md)
