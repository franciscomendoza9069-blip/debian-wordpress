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

## 2. Red privada con Tailscale

Esta parte es opcional. En Debian 13 confirma que `cat /etc/os-release` indica trixie. Añade el [repositorio firmado de Tailscale para Debian](https://pkgs.tailscale.com/stable/#debian-trixie). Ejecuta cada paso solo si el anterior termina sin error.

```bash
sudo apt install curl ca-certificates
sudo curl -fsSL https://pkgs.tailscale.com/stable/debian/trixie.noarmor.gpg -o /usr/share/keyrings/tailscale-archive-keyring.gpg
sudo curl -fsSL https://pkgs.tailscale.com/stable/debian/trixie.tailscale-keyring.list -o /etc/apt/sources.list.d/tailscale.list
sudo apt update
sudo apt install tailscale
sudo systemctl enable --now tailscaled
sudo tailscale up
tailscale ip -4
```

Abre el enlace de autorización en tu navegador privado. Instala [Tailscale en Windows](https://tailscale.com/download/windows) y entra en la misma red privada. Revisa qué dispositivos tienen acceso. En PowerShell repite la conexión SSH usando la IP que mostró la última orden. Verifica la misma huella. Puedes probar desde otra red usando el punto de acceso de tu móvil.

Seguimos usando OpenSSH normal sobre la red privada. No hace falta activar la función Tailscale SSH ni redirigir puertos en el router.

## 3. Protección de SSH

Desde la consola física de Debian instala los paquetes y abre el archivo de la regla.

```bash
sudo apt install fail2ban nftables python3-systemd
sudoedit /etc/fail2ban/jail.d/taller.local
```

Pega el [ejemplo de Fail2ban](../ejemplos/sshd.local), guarda y cierra. Utiliza el diario de systemd y limita los intentos fallidos. Valida antes de reiniciar y comprueba la sección sshd.

```bash
sudo fail2ban-client -t
sudo systemctl enable --now fail2ban
sudo systemctl restart fail2ban
sudo fail2ban-client status sshd
```

### Filtro opcional de entrada

El [ejemplo de nftables](../ejemplos/taller.nft) permite SSH por la red local IPv4 indicada, por Tailscale y por el propio servidor. Descarta las demás conexiones entrantes a SSH, también las IPv6 directas. No modifica otros puertos ni sustituye un cortafuegos completo.

**Usa la consola física.** Comprueba la red con `ip route` y revisa `sudo nft list ruleset`. Si ya administras reglas con otra herramienta, no apliques el ejemplo automáticamente. En una instalación limpia, copia el ejemplo con `sudoedit /etc/taller.nft` y adapta la red antes de continuar.

```bash
sudo nft -c -f /etc/taller.nft
sudo nft -f /etc/taller.nft
sudo nft list table inet taller
```

La primera orden comprueba la sintaxis. Si falla, detente. Abre otra sesión SSH desde Windows por cada ruta que uses. Si falla alguna, retira **solo esta tabla** desde la consola con `sudo nft delete table inet taller` y revisa la red.

La prueba es temporal. Para conservarla en un Debian limpio con nftables como único gestor de reglas, añade una sola línea `include "/etc/taller.nft"` al final de `/etc/nftables.conf` con sudoedit. Valida con `sudo nft -c -f /etc/nftables.conf`. Si pasa, ejecuta `sudo systemctl enable nftables` y prueba tras reiniciar con la consola disponible. No recargues un archivo que contenga `flush ruleset` sobre otros servicios activos. Para revertir, quita la línea añadida y retira la tabla de prueba.

[Anterior](01-debian.md) · [Siguiente → WordPress](03-wordpress.md)
