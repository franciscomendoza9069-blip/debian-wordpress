[Inicio](../README.md) / Red y acceso

# Tailscale y OpenSSH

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
