[Inicio](../README.md) / Operación

# Programar y diagnosticar una tarea con systemd

Encontré tareas de comprobación, copias, renovación y limpieza de registros en mi servidor. Este ejercicio reproduce una comprobación HTTP sencilla. Es independiente del código de mis aplicaciones.

## 1. Instalar las dos unidades

Arranca la [demo 9100](aplicaciones.md). El [servicio](../ejemplos/mantenimiento/taller-salud.service) consulta una página con un límite de cinco segundos. El [temporizador](../ejemplos/mantenimiento/taller-salud.timer) dispara el servicio a los 30 segundos y luego aproximadamente cada cinco minutos.

```bash
cd "$HOME/homelab"
sudo install -m 644 ejemplos/mantenimiento/taller-salud.service ejemplos/mantenimiento/taller-salud.timer /etc/systemd/system/
sudo systemd-analyze verify taller-salud.service taller-salud.timer
sudo systemctl daemon-reload
sudo systemctl start taller-salud.service
systemctl show taller-salud.service -p Result -p ExecMainStatus
```

Si la validación falla, revisa el mensaje antes de continuar. Busca **Result=success** y **ExecMainStatus=0**. Una unidad oneshot puede quedar inactiva después de terminar correctamente.

## 2. Comprobar el calendario

```bash
sudo systemctl enable --now taller-salud.timer
systemctl list-timers taller-salud.timer
sudo journalctl -u taller-salud.service -n 12 --no-pager
```

Observa la próxima ejecución, espera a que pase y comprueba la última salida. La solicitud debe devolver **ok**. La prueba detecta fallos de conexión y errores HTTP, pero no interpreta el contenido ni envía alertas.

## 3. Ensayar un fallo en la demo

Solo en tu laboratorio, detén `taller@9100.service` y repite el inicio manual de la comprobación. Busca el error en el diario. Vuelve a iniciar la aplicación, comprueba primero la página con curl y lanza de nuevo el servicio de salud. El resultado debe volver a success.

Para dejar de programar la tarea usa `sudo systemctl disable --now taller-salud.timer`. Para las copias añade una validación de restauración. Un proceso que termina bien puede haber guardado datos incompletos.
