[Inicio](../README.md) / Archivos

# File Browser y almacenamiento privado

En mi equipo File Browser arranca como servicio y permite organizar archivos en el navegador. Es independiente del directorio de WordPress. Para una instalación nueva recomiendo el [ejercicio de SFTP](02-acceso.md), que aprovecha la cuenta SSH sin añadir otro panel web.

## Revisar una instalación existente

```bash
systemctl is-active filebrowser
systemctl is-enabled filebrowser
systemctl show filebrowser -p User -p Group
```

La primera orden comprueba el estado actual y la segunda el inicio automático. Verifica que el servicio emplea una cuenta dedicada sin privilegios y que solo puede leer su carpeta de trabajo. Si el usuario está vacío en una unidad del sistema, revisa si se ejecuta como root. No publiques registros que puedan incluir información de acceso.

## Alternativa para reproducir la función

Crea una carpeta privada en Debian con `install -d -m 700 "$HOME/archivos"` y usa un cliente SFTP. Sube un documento ficticio, descárgalo y compara las huellas SHA256. Después realiza la misma prueba desde Tailscale.

**Decisión de mantenimiento.** El [proyecto File Browser](https://github.com/filebrowser/filebrowser) advierte de limitaciones de mantenimiento. Evita la exposición pública, los comandos remotos y el acceso al resto del sistema. Si vas a retirarlo, verifica antes que tienes copia de los archivos y que SFTP funciona.
