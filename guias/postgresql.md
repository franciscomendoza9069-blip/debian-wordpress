[Inicio](../README.md) / Aula

# PostgreSQL para Moodle

Requisitos: [Docker y Compose](docker.md), Git y la [plantilla descargada](../README.md). Este ejercicio empieza con un proyecto nuevo. Si `sudo docker compose ls -a` ya muestra taller-aula, no reutilices sus volúmenes ni regeneres contraseñas.

## 1. Crear la carpeta privada

Ejecuta cada paso por separado y detente ante cualquier error. El directorio debe ser nuevo.

```bash
umask 077
mkdir -m 700 "$HOME/taller-aula"
cd "$HOME/taller-aula"
cp "$HOME/homelab/ejemplos/aula/compose.yaml" .
openssl rand -hex 32 > admin_db.txt
sudo docker compose pull db
grupo=$(sudo docker run --rm --entrypoint id postgres:16-bookworm -g postgres)
sudo chgrp "$grupo" admin_db.txt
chmod 640 admin_db.txt
sudo docker compose config -q
sudo docker compose up -d db
sudo docker compose ps
```

El grupo numérico de PostgreSQL necesita leer el archivo cuando arranca la imagen. La carpeta exterior sigue siendo privada (700). Estas instrucciones suponen Docker con el mapeo de usuarios predeterminado. La [definición de Compose](../ejemplos/aula/compose.yaml) monta la contraseña administrativa como archivo. La [imagen oficial de PostgreSQL](https://hub.docker.com/_/postgres) la usa al inicializar un volumen vacío. Guarda una copia privada cifrada. Cambiar el archivo no rota una clave existente.

## 2. Crear una cuenta para el aula

Espera a que db figure como healthy. Abre la consola SQL con `sudo docker compose exec db psql -U postgres -d postgres`. En el indicador de psql escribe una línea cada vez. Al llegar a la segunda, introduce una contraseña nueva y guárdala en tu gestor.

```text
CREATE ROLE aula LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE;
\password aula
CREATE DATABASE aula OWNER aula ENCODING 'UTF8' TEMPLATE template0;
\q
```

La cuenta de Moodle es propietaria de su base sin ser administradora global. Prueba su contraseña por TCP dentro del contenedor.

```bash
sudo docker compose exec db psql -h 127.0.0.1 -U aula -d aula -W -c 'SELECT current_user, current_database();'
```

Ambas columnas deben mostrar aula. En Moodle el host de la base se llama **db**, el nombre del servicio de Compose. La dirección local del contenedor web apunta al propio contenedor web.

## 3. Ensayar una copia

Para una prueba sin usuarios conectados, detén primero el servicio aula si está en ejecución. Desde la carpeta privada ejecuta:

```bash
umask 077
destino=$(mktemp -d "$HOME/ensayo-aula-XXXXXXXX")
sudo docker compose exec -T db pg_dump -U postgres -Fc aula > "$destino/aula.dump"
sudo docker compose exec -T db pg_restore --list < "$destino/aula.dump" | head
```

La lista indica que el archivo se puede leer. Para verificar la recuperación, usa una instancia desechable con el rol aula creado, una base nueva y `pg_restore --exit-on-error`. No restaures encima del aula original. Conserva también los archivos de [Moodle](moodle.md).
