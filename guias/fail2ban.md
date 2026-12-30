[Inicio](../README.md) / Red y acceso

# Fail2ban para SSH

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


Revisa el registro con `sudo journalctl -u fail2ban -n 20 --no-pager` en la consola privada. No provoques bloqueos para probar el servicio. [Caso real](casos.md).
