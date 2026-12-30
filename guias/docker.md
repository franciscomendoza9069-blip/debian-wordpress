[Inicio](../README.md) / Contenedores

# Docker Engine y Compose en Debian 13

En el equipo original conviven aplicaciones del sistema y servicios en contenedores. Para este laboratorio uso Compose para describir la red, los volúmenes y los procesos de un aula. El archivo Compose no contiene los datos de los cursos.

## 1. Comprobar antes de instalar

Si `sudo docker version` y `sudo docker compose version` ya funcionan, continúa en el paso 3. En una instalación con otros paquetes de contenedores, consulta antes las [instrucciones de Docker para Debian](https://docs.docker.com/engine/install/debian/). No retires paquetes de un servidor en uso para seguir este ejercicio.

## 2. Instalación limpia

Confirma que `cat /etc/os-release` indica Debian 13 trixie. Añade la clave solo al repositorio de Docker y utiliza la arquitectura detectada por Debian.

```bash
sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
sudo tee /etc/apt/sources.list.d/docker.sources >/dev/null <<EOF
Types: deb
URIs: https://download.docker.com/linux/debian
Suites: trixie
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
```

## 3. Verificar el motor y el proyecto

```bash
sudo docker run --rm hello-world
sudo docker compose version
sudo docker ps --format 'table {{.Names}}\t{{.Status}}'
```

La primera prueba descarga una imagen, ejecuta un contenedor y lo retira. Sigue usando sudo para controlar el motor. Evita compartir el socket de Docker con las aplicaciones.

Para el [aula](postgresql.md), usa una carpeta privada fuera de Git y un nombre de proyecto nuevo. `docker compose config -q` comprueba el modelo, `up -d` arranca los servicios y `ps` muestra su estado. `stop` los detiene sin borrar los volúmenes. Evita `down -v` si necesitas mantener datos.

Revisa los puertos publicados antes de iniciar. El ejemplo deja PostgreSQL dentro de la red de Compose y publica la web en la interfaz local del host. No des por hecho que las reglas del host filtran todos los puertos que Docker publica.

[Base de datos del aula](postgresql.md) · [Asistente aislado](openclaw.md)
