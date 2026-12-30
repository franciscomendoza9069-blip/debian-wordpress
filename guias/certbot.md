[Inicio](../README.md) / Publicación

# HTTPS y renovación con Certbot

En mi equipo encontré certificados locales y el temporizador de Certbot activo. Para saber si HTTPS funciona hay que comprobar por separado el certificado que recibe el navegador y la renovación en el servidor.

## Revisar un sitio existente

```bash
sudo apt install certbot python3-certbot-apache
sudo certbot certificates
systemctl list-timers certbot.timer
```

Revisa el nombre, las fechas y la ruta en privado. Desde el navegador abre el sitio autorizado, consulta el certificado y compara el nombre y la caducidad. Si hay un proxy delante, puede presentar su propio certificado.

## Emitir para un dominio propio, solo si procede

Esta rama requiere un sitio público independiente con un VirtualHost de Apache, ServerName correcto, DNS apuntando a ese servidor y validación HTTP accesible por el puerto 80. Los ejemplos locales de esta plantilla no cumplen esas condiciones. Para un sitio privado conserva el túnel SSH. No abras puertos para completar el ejercicio.

Tras guardar copia de la configuración, sustituye el dominio reservado por el tuyo. La primera orden puede modificar Apache. La segunda simula una renovación y puede ejecutar los hooks configurados. Revisa esos hooks y usa una ventana de mantenimiento.

```bash
sudo certbot --apache -d web.example.org
sudo certbot renew --dry-run
```

Comprueba la salida de la simulación. Para el paquete Debian, revisa `systemctl status certbot.timer` y, si falta activarlo, usa `sudo systemctl enable --now certbot.timer`. Si falla la renovación, comprueba los registros, el dominio y el método de validación antes de repetir.

[Manual de Certbot](https://eff-certbot.readthedocs.io/en/stable/using.html)
