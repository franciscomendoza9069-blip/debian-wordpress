[Inicio](../README.md) / Web

# PHP y la extensión mysqli

Usa el [sitio Apache del laboratorio](apache.md) solo en la interfaz local. En Debian 13 con Apache y mod_php instala el intérprete y el controlador de MySQL.

```bash
sudo apt install libapache2-mod-php php-mysql
sudo apache2ctl configtest
```

Si la configuración es válida, reinicia Apache con `sudo systemctl restart apache2`. En una instalación de ensayo crea una página temporal con nombre único. No necesita credenciales de MariaDB.

```bash
archivo=$(sudo mktemp --suffix=.php /srv/taller/wordpress/comprobar-XXXXXXXX)
echo '<?php echo extension_loaded("mysqli") ? "mysqli disponible" : "falta mysqli";' | sudo tee "$archivo" >/dev/null
sudo chmod 644 "$archivo"
curl -fsS "http://127.0.0.1:8088/$(basename "$archivo")"
sudo rm -- "$archivo"
```

Ejecuta una línea cada vez. Si falla la creación del archivo, detente. La última orden retira exclusivamente la página temporal. Debes leer **mysqli disponible**. Si ves código PHP sin ejecutar, detén la instalación antes de introducir credenciales. Comprueba el módulo de Apache con `sudo apache2ctl -M | grep php`. Para PHP-FPM la configuración es diferente.

[Continuar con MariaDB](mariadb.md)
