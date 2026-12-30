[Inicio](../README.md) · Paso 1 de 4

# Instalar Debian desde un USB

Yo usé un PC viejo y preparé el USB con Rufus desde Windows. Estos son los ajustes que propongo para repetir el montaje con un equipo dedicado.

## 1. Antes de encender el servidor

Prepara un PC Intel o AMD de 64 bits, pantalla y teclado para instalar, cable Ethernet, un router con acceso a Internet, otro equipo con Windows y un USB que puedas borrar. Comprueba en la ficha del procesador que admite 64 bits. Conecta el PC al router y a la corriente.

**El USB se sobrescribirá. El particionado completo también borra el disco elegido.** Guarda tus archivos en otro soporte, comprueba que puedes abrirlos y desconecta los discos que no vas a usar. Si debes conservar Windows en ese mismo disco, detente antes del particionado.

## 2. Windows · preparar el USB

1. Descarga la imagen **netinst amd64 de Debian 13 (trixie)** desde [Debian](https://www.debian.org/releases/trixie/debian-installer/). Comprueba la [integridad de la imagen](https://www.debian.org/CD/verify).
2. Abre [Rufus](https://rufus.ie/es/). Comprueba el nombre y la capacidad del USB en **Dispositivo**. Pulsa **Seleccionar** y abre la ISO.
3. Pulsa **Empezar**. Si ofrece grabar en modo DD, elige ese modo para copiar la imagen tal cual. Confirma solo si el destino es el USB. Cuando termine, expúlsalo.

## 3. PC viejo · instalar

1. Arranca desde el USB usando el menú de arranque del fabricante. Selecciona **Graphical install** o **Install**. Indica idioma, ubicación y teclado.
2. Deja que el router asigne una dirección por DHCP. Pon un nombre corto al equipo, por ejemplo `taller`. En una red doméstica sin dominio puedes dejarlo en blanco.
3. En el instalador de Debian deja vacía la contraseña de root para administrar con sudo desde el primer usuario. Crea tu cuenta con contraseña única. En esta guía usaré `alumno`.
4. Solo para un disco dedicado y respaldado, selecciona **Guiado – utilizar todo el disco** y una sola partición para los archivos. Revisa modelo, capacidad y cambios antes de escribir.
5. Elige una réplica de Debian y selecciona **servidor SSH** y **utilidades estándar del sistema**. Puedes desmarcar el escritorio. Instala GRUB en el disco del sistema si lo solicita, retira el USB al reiniciar y entra con tu usuario.

## 4. Debian · identificar y actualizar

```bash
hostname
ip -br address
ip route
sudo apt update
sudo apt upgrade
sudo systemctl enable --now ssh
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

Las tres primeras órdenes muestran nombre, direcciones y rutas. Busca la IPv4 de Ethernet, no la de `lo`. APT actualiza el índice y después los paquetes. La última línea muestra la huella pública del servidor para verificar la primera conexión.

En el router busca **LAN → DHCP → Reservas**, identifica el equipo por su dirección física (consulta `ip link`) y reserva su IP. Reinicia desde consola con `sudo reboot`, comprueba de nuevo la dirección y completa la [ficha](../ejemplos/ficha.md). No abras puertos en el router.

## 5. Windows · entrar por SSH

En PowerShell sustituye el usuario y la IP por los tuyos. Si Windows no reconoce ssh, instala **Cliente OpenSSH** desde Características opcionales.

```powershell
ssh alumno@192.168.1.50
```

Compara la huella ED25519 con la de la pantalla de Debian antes de aceptar. Introduce la contraseña aunque no aparezcan caracteres. Ejecuta `hostname` y comprueba que muestra el nombre del servidor. Con `exit` vuelves a Windows.

[Manual oficial de Debian](https://www.debian.org/releases/trixie/installmanual.es.html) · [Siguiente → Archivos y acceso remoto](02-acceso.md)
