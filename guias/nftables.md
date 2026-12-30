[Inicio](../README.md) / Red y acceso

# nftables y acceso por interfaz

Instala el paquete con `sudo apt install nftables`. Revisa la [configuración de Tailscale](tailscale.md) si utilizas acceso remoto.

El [ejemplo de nftables](../ejemplos/taller.nft) permite SSH por la red local IPv4 indicada, por Tailscale y por el propio servidor. Descarta las demás conexiones entrantes a SSH, también las IPv6 directas. No modifica otros puertos ni sustituye un cortafuegos completo.

**Usa la consola física.** Comprueba la red con `ip route` y revisa `sudo nft list ruleset`. Si ya administras reglas con otra herramienta, no apliques el ejemplo automáticamente. En una instalación limpia, copia el ejemplo con `sudoedit /etc/taller.nft` y adapta la red antes de continuar.

```bash
sudo nft -c -f /etc/taller.nft
sudo nft -f /etc/taller.nft
sudo nft list table inet taller
```

La primera orden comprueba la sintaxis. Si falla, detente. Abre otra sesión SSH desde Windows por cada ruta que uses. Si falla alguna, retira **solo esta tabla** desde la consola con `sudo nft delete table inet taller` y revisa la red.

La prueba es temporal. Para conservarla en un Debian limpio con nftables como único gestor de reglas, añade una sola línea `include "/etc/taller.nft"` al final de `/etc/nftables.conf` con sudoedit. Valida con `sudo nft -c -f /etc/nftables.conf`. Si pasa, ejecuta `sudo systemctl enable nftables` y prueba tras reiniciar con la consola disponible. No recargues un archivo que contenga `flush ruleset` sobre otros servicios activos. Para revertir, quita la línea añadida y retira la tabla de prueba.
