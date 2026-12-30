[Inicio](../README.md) / Aplicaciones propias

# Gestionar dos aplicaciones con systemd

En mi servidor hay dos aplicaciones que gestiona systemd. Para enseñar cómo se administra cada proceso sustituyo su código por dos páginas de prueba. Ambas usan la misma [unidad parametrizada](../ejemplos/apps/taller@.service). El identificador de instancia, por ejemplo 9100, determina la carpeta y el puerto.

## 1. Preparar contenido ficticio

En una instalación de ensayo, comprueba que las carpetas y los puertos 9100 y 9101 están libres. Desde la [copia de la plantilla](../README.md) ejecuta:

```bash
cd "$HOME/homelab"
sudo apt install python3 curl
sudo install -d -m 755 /srv/demo-9100 /srv/demo-9101
echo ok | sudo tee /srv/demo-9100/salud.txt
echo 'Aplicación de prueba' | sudo tee /srv/demo-9100/index.html
echo 'Vista previa' | sudo tee /srv/demo-9101/index.html
sudo chmod 644 /srv/demo-9100/salud.txt /srv/demo-9100/index.html /srv/demo-9101/index.html
```

El servidor HTTP de Python es para una demostración local, sin datos reales. Cada instancia usa una identidad temporal sin acceso al directorio personal. En una aplicación real el ejecutable, las dependencias, la configuración privada y el almacenamiento dependen del proyecto.

## 2. Instalar y arrancar

```bash
sudo install -m 644 ejemplos/apps/taller@.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now taller@9100.service taller@9101.service
curl -fsS http://127.0.0.1:9100/
curl -fsS http://127.0.0.1:9101/
```

El primer sitio debe mostrar **Aplicación de prueba** y el segundo **Vista previa**. Si un puerto está ocupado, consulta `sudo journalctl -u taller@9100.service -n 15 --no-pager` y revisa la carpeta correspondiente. Evita publicar el registro en bruto.

## 3. Probar la independencia de los procesos

Detén la vista previa con `sudo systemctl stop taller@9101.service`. Comprueba que `curl -fsS http://127.0.0.1:9100/salud.txt` sigue devolviendo **ok** y vuelve a iniciar la segunda con `sudo systemctl start taller@9101.service`.

Para retirar la demo detén primero el temporizador si lo has instalado y ejecuta `sudo systemctl disable --now taller@9100.service taller@9101.service`. La orden conserva las páginas.

[Comprobar el servicio periódicamente](automatizacion.md) · [Añadir un proxy local](proxy.md)
