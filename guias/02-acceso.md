[Inicio](../README.md) · Paso 2 de 4

# Guardar archivos y entrar desde fuera de casa

En mi servidor instalé File Browser como servicio para organizar archivos desde el navegador. Hoy [sus responsables recomiendan tratarlo como software sin mantenimiento](https://github.com/filebrowser/filebrowser). Para este ejercicio utilizaremos SFTP, incluido con OpenSSH. Si ya tienes File Browser, mantenlo aislado de Internet.

## 1. Prueba de ida y vuelta

En Debian crea una carpeta a la que solo acceda tu usuario.

```bash
install -d -m 700 "$HOME/archivos"
```

En PowerShell entra en una carpeta de trabajo vacía. Cambia la cuenta y la IP en todos los ejemplos.

```powershell
"Prueba del servidor" | Set-Content origen.txt
Get-FileHash origen.txt
sftp alumno@192.168.1.50
```

Cuando veas el indicador `sftp>`, escribe las líneas siguientes. Suben un archivo, muestran el contenido remoto y descargan una copia con otro nombre.

```text
cd archivos
put origen.txt
ls
get origen.txt vuelta.txt
bye
```

En PowerShell ejecuta `Get-FileHash vuelta.txt`. Los dos valores SHA256 deben coincidir. Para trabajar con ventanas puedes usar un cliente gráfico SFTP con el mismo equipo, usuario y puerto 22.

## 2. Elegir el acceso y protegerlo

- [Tailscale](tailscale.md) permite usar SSH desde fuera de la red doméstica.
- [Fail2ban](fail2ban.md) limita los intentos fallidos.
- [nftables](nftables.md) restringe las redes e interfaces admitidas.
- [File Browser](archivos.md) explica el gestor web que usé y la alternativa por SFTP.

[Anterior](01-debian.md) · [Siguiente → WordPress](03-wordpress.md)
