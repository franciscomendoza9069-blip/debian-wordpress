[Inicio](../README.md) / Acceso

# SSH desde Windows

Necesitas la IP reservada y el usuario del [paso 1](01-debian.md). En Debian ejecuta:

```bash
sudo apt install openssh-server
sudo systemctl enable --now ssh
sudo sshd -t
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

La tercera orden valida la configuración. Guarda la huella pública para compararla en Windows. En PowerShell prueba la conexión y el nombre del equipo.

```powershell
ssh alumno@192.168.1.50 hostname
```

Acepta la identidad solo si coincide. Para reutilizar la conexión crea o edita el archivo `%USERPROFILE%\.ssh\config` e incorpora el [alias de ejemplo](../ejemplos/ssh-config). Sustituye el usuario y el destino. Ahora `ssh taller hostname` debe devolver el mismo resultado. Si la identidad cambia, compruébala en la consola física antes de volver a confiar en ella.

[Transferir archivos](02-acceso.md) · [Acceder desde otra red](tailscale.md)
