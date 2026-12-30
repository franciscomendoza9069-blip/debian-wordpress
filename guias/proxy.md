[Inicio](../README.md) / Publicación

# Proxy inverso con Apache

Un proxy inverso recibe la petición y la entrega al proceso que sirve la aplicación. Esta práctica usa la [aplicación de ejemplo](aplicaciones.md) en el puerto 9100 y un puerto local de Apache distinto del de WordPress. Comprueba que 8090 está libre y que la aplicación responde antes de añadir el proxy.

```bash
curl -fsS http://127.0.0.1:9100/salud.txt
sudo apt install apache2
sudo a2enmod proxy proxy_http
sudoedit /etc/apache2/sites-available/demo-local.conf
```

Copia el [ejemplo](../ejemplos/demo-local.conf), ejecuta `sudo a2ensite demo-local` y después `sudo apache2ctl configtest`. Si la sintaxis es válida, recarga con `sudo systemctl reload apache2`. Comprueba que `curl -fsS http://127.0.0.1:8090/salud.txt` devuelve el mismo texto que el origen.

Si falla el origen, revisa su unidad de systemd. Si solo falla el proxy, revisa el sitio y los módulos de Apache. Para retirar el ejercicio usa `sudo a2dissite demo-local`, valida la configuración y recarga. Este sitio acepta solo tráfico local.

[Referencia de Apache](https://httpd.apache.org/docs/2.4/howto/reverse_proxy.html)
