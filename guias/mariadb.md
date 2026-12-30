[Inicio](../README.md) / Datos

# MariaDB para WordPress

En Debian instala el motor con `sudo apt install mariadb-server` y arráncalo con `sudo systemctl enable --now mariadb`. Si ya hiciste estos pasos en la guía de WordPress, basta con la prueba de conexión al final.

## Crear una base vacía y un usuario local

En Debian genera una contraseña única con `openssl rand -hex 24` y guárdala en tu gestor. Abre MariaDB con `sudo env MYSQL_HISTFILE=/dev/null mariadb`. En el indicador de MariaDB ejecuta este SQL **sustituyendo primero el marcador**. Si la base o el usuario ya existen, detente y revisa el montaje.

```sql
CREATE DATABASE taller CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'wp_taller'@'localhost' IDENTIFIED BY 'SUSTITUIR_ANTES_DE_EJECUTAR';
GRANT ALL PRIVILEGES ON taller.* TO 'wp_taller'@'localhost';
EXIT;
```

El permiso solo cubre la base del laboratorio. Ejecuta `mariadb -u wp_taller -p taller -e "SELECT DATABASE();"` e introduce la contraseña cuando la pida. Debe devolver `taller`.

[Continuar con WordPress](03-wordpress.md#3-descargar-wordpress)
