[Inicio](../README.md) / Mantenimiento

# Actualizar Debian sin perder de vista las aplicaciones

En el equipo comprobé que el servicio de actualizaciones desatendidas y el temporizador de APT estaban activos. Para un servidor en uso, antes de cambiar paquetes registra qué aplicaciones responden, guarda su configuración y prepara una copia recuperable.

## 1. Revisar cambios

```bash
sudo apt update
apt list --upgradable
sudo apt-get -s upgrade
```

La última orden simula los cambios. Revisa dependencias y reinicios durante una ventana de mantenimiento. Si la previsión es correcta, `sudo apt upgrade` instala las actualizaciones que aceptes.

## 2. Automatizar las actualizaciones de seguridad

En una instalación limpia, instala el paquete, configura su activación en el diálogo de Debian y revisa los orígenes permitidos en `/etc/apt/apt.conf.d/50unattended-upgrades`. Conserva solo los orígenes que hayas decidido automatizar. No actives reinicios automáticos si no puedes permitir interrupciones.

```bash
sudo apt install unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
sudo unattended-upgrade --dry-run --debug
systemctl list-timers apt-daily-upgrade.timer
sudo journalctl -u apt-daily-upgrade.service -n 15 --no-pager
```

La simulación permite ver qué paquetes se seleccionarían. Mantén su salida privada. El calendario muestra cuándo se intentará ejecutar y el diario indica qué ocurrió.

## 3. Verificar servicios

Comprueba `systemctl --failed`, abre WordPress, consulta `sudo docker compose ps` desde el directorio del aula y descarga un archivo de prueba. Repite después de cualquier reinicio planificado.

APT no actualiza por sí solo el código descargado de WordPress, Moodle ni las imágenes de tus contenedores. Anota sus versiones, revisa la compatibilidad de plugins, prueba primero en una copia y guarda los datos previos a cualquier migración de esquema. [Documentación de Debian](https://wiki.debian.org/UnattendedUpgrades).
