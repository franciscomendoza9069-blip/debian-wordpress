[Inicio](../README.md) / Pruebas

# Hoja de aceptación de mi instalación

Copia esta hoja a tus notas privadas. Marca cada fila solo tras comprobar el resultado y anota fecha, entorno y versión. No hace falta instalar todos los módulos.

| Hecho | Prueba | Resultado esperado |
| --- | --- | --- |
| [ ] | Reiniciar el PC reutilizado | Mantiene su dirección reservada y responde por SSH |
| [ ] | Transferir un archivo por SFTP | Coinciden las huellas SHA256 de ida y vuelta |
| [ ] | Conectar desde otra red con Tailscale | Se verifica la misma huella SSH |
| [ ] | Revisar el cortafuegos desde la consola | Se conservan las vías de administración previstas |
| [ ] | Abrir WordPress por el túnel local | Entrada, imagen y panel disponibles |
| [ ] | Restaurar en otro entorno aislado | Mismos datos sin depender de la instalación original |
| [ ] | Comprobar HTTPS | Dominio y fechas correctos, simulación de renovación satisfactoria |
| [ ] | Abrir la demo de Cloudflare con y sin sesión | Solo la identidad autorizada ve el contenido |
| [ ] | Reiniciar el contenedor del aula | Curso y archivo de prueba disponibles |
| [ ] | Comprobar OpenClaw sin red | La imagen devuelve una versión sin credenciales |
| [ ] | Parar una instancia de demostración | La otra sigue sirviendo su página |
| [ ] | Consultar la última tarea de salud | El diario coincide con el resultado del servicio |
| [ ] | Simular actualizaciones de seguridad | Se reconocen los orígenes y paquetes esperados |

## Cómo documentar un resultado

Anota el objetivo, el síntoma, la prueba que permitió localizar la causa y el resultado después del cambio. Si compartes capturas, oculta direcciones internas, nombres privados, rutas, sesiones, códigos y datos de usuarios. [Ejemplos reales](casos.md).
