[Inicio](../README.md) / Publicación

# Cloudflare Tunnel y control de acceso

En mi servidor comprobé dos servicios de cloudflared con conexiones activas. La métrica cuenta conexiones del proceso. Para identificar la aplicación que atiende cada uno hay que contrastar su ruta en el panel. El ejemplo utiliza una página ficticia de estado.

| Capa | Pregunta que responde |
| --- | --- |
| DNS y proxy | ¿Qué nombre se utiliza y quién recibe la petición? |
| Tunnel | ¿Está conectado el servidor con Cloudflare y a qué origen se dirige la ruta? |
| Access | ¿Qué usuarios pueden abrir la aplicación? |
| Aplicación | ¿La página responde con el contenido previsto? |

## Ejercicio opcional con un dominio propio

1. Arranca la [demo de systemd](aplicaciones.md). En Debian verifica `curl -fsS http://127.0.0.1:9100/salud.txt`. Debe mostrar **ok**.
2. En el panel de [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/choose-application-type/) crea primero una aplicación autoalojada para un subdominio nuevo bajo tu control, por ejemplo `demo.example.org`. Permite solo tu identidad de prueba y revisa que no haya reglas de omisión. Mantén fuera de la ruta el panel SSH, el gestor de archivos y las bases de datos.
3. Sigue el [asistente oficial de Tunnel](https://developers.cloudflare.com/tunnel/get-started/) en una máquina de laboratorio sin otro servicio cloudflared. Crea un túnel administrado desde el panel, selecciona Debian y tu arquitectura. Ejecuta el comando privado de instalación en la consola del laboratorio. Contiene una credencial. No lo pegues en Git, capturas ni incidencias. Si ya hay un conector, evita sustituirlo.
4. Comprueba el estado del conector antes de añadir una ruta de aplicación publicada. Usa el mismo nombre protegido y el servicio **HTTP** con dirección `127.0.0.1:9100`. El conector debe estar en el mismo equipo que la demo. Verifica el registro DNS creado en la zona correcta.
5. Desde una ventana privada sin sesión abre la ruta `/salud.txt` del subdominio. Debe pedir autenticación o denegar el acceso. Con la identidad permitida tiene que responder **ok**. Si es público sin iniciar sesión, retira la ruta y revisa Access.

## Comprobar y retirar

```bash
systemctl is-active cloudflared
curl -fsS http://127.0.0.1:9100/salud.txt
```

Contrasta ambas pruebas con el panel. Si conoces la dirección local de métricas configurada para tu conector, consulta allí `cloudflared_tunnel_ha_connections`. Un valor positivo confirma conexiones activas, no la autorización del visitante. [Métricas oficiales](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/monitor-tunnels/metrics/).

Al finalizar, elimina primero la ruta de prueba y su registro DNS exclusivo. Comprueba que el nombre ya no entrega la demo antes de retirar la política. Mantén intactas las rutas y políticas de otras aplicaciones.
