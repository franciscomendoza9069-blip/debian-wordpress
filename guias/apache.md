[Inicio](../README.md) / Web

# Apache en una interfaz local

Este ejercicio es para un Debian limpio y dedicado. Si ya hay sitios, no reemplaces sus puertos. Para montar WordPress directamente usa el [recorrido integrado](03-wordpress.md).

1. Ejecuta `sudo apt install apache2 curl`. Guarda el archivo original con `sudo cp -n /etc/apache2/ports.conf /etc/apache2/ports.conf.original`.
2. En `sudoedit /etc/apache2/ports.conf` deja únicamente `Listen 127.0.0.1:8088`. Crea la raíz del sitio y una página de prueba.

```bash
sudo install -d /srv/taller/wordpress
echo 'Laboratorio disponible' | sudo tee /srv/taller/wordpress/prueba.txt
sudoedit /etc/apache2/sites-available/taller.conf
```

3. Pega el [VirtualHost de ejemplo](../ejemplos/taller.conf). La directiva Listen abre el puerto y VirtualHost asocia las peticiones con una carpeta.

```bash
sudo a2dissite 000-default
sudo a2ensite taller
sudo apache2ctl configtest
```

Con **Syntax OK**, ejecuta `sudo systemctl restart apache2` y después `curl -fsS http://127.0.0.1:8088/prueba.txt`. Debe devolver el texto anterior. Comprueba con `sudo apache2ctl -S` qué sitio se ha cargado.

Para continuar con WordPress desde esta práctica, mueve la carpeta de ensayo a un nombre libre antes del paso 3 de la guía integrada. Por ejemplo, si solo contiene tus pruebas y no existe el destino, usa `sudo mv -T /srv/taller/wordpress /srv/taller/ensayo`. Omite la creación de /srv/taller si ya existe.

[Siguiente → PHP](php.md)
