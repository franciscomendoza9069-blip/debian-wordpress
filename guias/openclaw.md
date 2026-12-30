[Inicio](../README.md) / Contenedores

# OpenClaw en un contenedor separado

En el servidor comprobé que el contenedor del asistente estaba en ejecución. Para aprender a desplegarlo separo la verificación de la imagen del alta de proveedores, dispositivos y canales.

## 1. Prueba sin credenciales

Con [Docker](docker.md) instalado, descarga la imagen oficial y consulta su identificador de contenido. La etiqueta latest cambia. Para repetir exactamente el ejercicio conserva la referencia con su digest.

```bash
imagen=ghcr.io/openclaw/openclaw:latest
sudo docker pull "$imagen"
ref=$(sudo docker image inspect --format '{{index .RepoDigests 0}}' "$imagen")
echo "$ref"
sudo docker run --rm --network none --cap-drop ALL --security-opt no-new-privileges --entrypoint node "$ref" /app/openclaw.mjs --version
```

La última orden debe imprimir una versión y terminar. No arranca un asistente permanente. Si cambia la estructura de la imagen, revisa la [instalación oficial](https://docs.openclaw.ai/install/docker) antes de seguir.

## 2. Preparar un asistente local

1. Dedica una máquina de laboratorio o una cuenta separada al asistente. Usa un directorio de datos vacío fuera de Git. No montes el directorio personal completo, el socket de Docker ni claves SSH.
2. En la guía oficial de Docker selecciona el despliegue con imagen precompilada. Utiliza la referencia comprobada como OPENCLAW_IMAGE. Revisa el archivo Compose antes del arranque. Limita la publicación del panel en el host a `127.0.0.1:18789:18789` y elimina publicaciones adicionales innecesarias.
3. Ejecuta el asistente de configuración desde la copia oficial correspondiente a tu versión. Conserva la autenticación del panel. Para empezar usa solo el chat local, sin integraciones ni permisos de ejecución sobre el servidor.
4. Revisa `sudo docker compose ps` desde el directorio del despliegue. Si el panel figura en todas las interfaces, detén el servicio y corrige la publicación antes de configurarlo.
5. Con el alias [SSH](ssh.md) abre en Windows `ssh -N -L 127.0.0.1:18789:127.0.0.1:18789 taller`. Conecta desde el navegador local, completa el emparejamiento y configura un proveedor autorizado solo si necesitas una prueba de conversación. Revisa antes el coste y los datos que enviarás.

Prueba con contenido ficticio y verifica que el asistente no necesita acceso a las otras aplicaciones. Si usas varias cuentas con distintos niveles de confianza, separa sus entornos. [Red y almacenamiento en Docker](https://docs.openclaw.ai/install/docker/networking-and-storage).
