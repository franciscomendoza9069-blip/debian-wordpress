# HomeLab Debian — De un PC viejo a un servidor multifunción

Quería probar cambios en una web de WordPress sin afectar a sus visitantes. Preparé un USB con Rufus, instalé Debian en un PC antiguo y lo conecté por Ethernet. La primera migración acabó con una pantalla en blanco. Había copiado la base de datos, pero me faltaban el tema, las imágenes y los plugins.

Ese problema fue el punto de partida. Hoy administro el equipo desde Windows, guardo archivos, alojo aplicaciones y mantengo un aula Moodle y un asistente en contenedores. En este repositorio explico cómo funciona cada pieza y cómo montar un laboratorio propio por etapas.

**[Montar el servidor](guias/01-debian.md)** · **[Ver cómo resolví tres incidencias](guias/casos.md)** · **[Consultar los ejemplos](ejemplos/)**

## Qué aprendí administrando el servidor

| Reto | Decisión técnica | Cómo lo compruebo |
| --- | --- | --- |
| Administrar Debian fuera de casa | Combinar Tailscale con OpenSSH y distinguir un fallo de red de un bloqueo de acceso | [Conexión desde Windows y diagnóstico](guias/casos.md) |
| Mantener una copia de WordPress | Separar los datos de MariaDB de los archivos del sitio | [Restaurar una entrada con su imagen](guias/04-copias.md) |
| Ejecutar varias aplicaciones en un PC | Combinar servicios de systemd y contenedores con datos persistentes | [Aula con Moodle y PostgreSQL](guias/moodle.md) |
| Gestionar el acceso web | Distinguir el certificado del sitio, el conector de Cloudflare y los permisos del visitante | [Comprobar cada capa](guias/cloudflare.md) |
| Mantener el equipo | Programar tareas, revisar el último resultado y conservar copias independientes | [Servicio, temporizador y registros](guias/automatizacion.md) |

## Arquitectura

Diagrama funcional del laboratorio. Agrupa los servicios por función y omite dominios, direcciones y rutas privadas. Las conexiones de Cloudflare se muestran sin atribuirles destinos que no he verificado.

```mermaid
flowchart LR
    W["Windows"] -->|"LAN o Tailscale"| S["SSH y SFTP"]
    S --> H["PC con Debian"]
    H --> F["File Browser"] --> D[("Archivos")]
    H --> A["Apache y PHP"] --> WP["WordPress"]
    WP --> M[("MariaDB")]
    WP --> P[("Temas y medios")]
    H --> C["Docker"]
    C --> MO["Moodle"]
    MO --> PG[("PostgreSQL")]
    MO --> MD[("moodledata")]
    C --> O["OpenClaw"]
    H --> U["systemd"]
    U --> AP["Aplicaciones propias"]
    U --> T["Salud y copias"]
    U --> CERT["Certbot y actualizaciones"]
    H --> SEC["nftables y Fail2ban"]
    H --> TUN["cloudflared"] -->|"Salida"| CF["Cloudflare"]
    classDef data fill:#ddf4ff,color:#123752,stroke:#218bff
    classDef base fill:#065f46,color:#fff,stroke:#064e3b
    class D,M,P,PG,MD data
    class H base
```

El inventario del equipo confirmó servicios de sistema y tres contenedores en ejecución. Comprobé los conectores con métricas y consulté los plugins activos de WordPress. Una aplicación en marcha todavía necesita su propia prueba funcional. Las guías siguientes proponen pruebas reproducibles con datos ficticios.

## Elige tu recorrido

| Objetivo | Guías independientes |
| --- | --- |
| **Preparar el PC** | [USB con Rufus y Debian](guias/01-debian.md) → [SSH](guias/ssh.md) → [SFTP](guias/02-acceso.md) |
| **Administrar a distancia** | [Tailscale](guias/tailscale.md) · [File Browser](guias/archivos.md) · [Fail2ban](guias/fail2ban.md) · [nftables](guias/nftables.md) |
| **Montar una web local** | [Apache](guias/apache.md) → [PHP](guias/php.md) → [MariaDB](guias/mariadb.md) → [WordPress y plugins](guias/03-wordpress.md) |
| **Entender la publicación web** | [Proxy inverso](guias/proxy.md) · [HTTPS y Certbot](guias/certbot.md) · [Cloudflare Tunnel y Access](guias/cloudflare.md) |
| **Desplegar aplicaciones** | [Docker y Compose](guias/docker.md) · [PostgreSQL](guias/postgresql.md) → [Moodle](guias/moodle.md) · [OpenClaw](guias/openclaw.md) |
| **Operar el servidor** | [Aplicaciones con systemd](guias/aplicaciones.md) · [Comprobaciones programadas](guias/automatizacion.md) · [Actualizaciones](guias/actualizaciones.md) · [Copias y recuperación](guias/04-copias.md) |

## Cómo usar esta plantilla

1. Pulsa **Use this template → Create a new repository**. Elige un repositorio privado si guardarás tus notas allí. También puedes seguir las guías desde esta página.
2. Completa la [ficha de tu equipo](ejemplos/ficha.md) sin contraseñas. Para descargar los ejemplos en Debian, instala Git y clona el repositorio. Usa la URL de tu copia si ya la has creado.

```bash
sudo apt install git
git clone https://github.com/franciscomendoza9069-blip/debian-wordpress.git "$HOME/homelab"
cd "$HOME/homelab"
```

3. Empieza en un equipo de pruebas con Debian 13. El recorrido básico conserva todos los pasos en las guías 01 a 04. Los demás módulos son opcionales. Ejecuta las órdenes en Debian salvo cuando se indique Windows, SQL u otro entorno.
4. Prueba un servicio antes de añadir otro. Guarda copias, ficheros de entorno y credenciales fuera del repositorio. Los ejemplos se han adaptado para el laboratorio y no contienen la configuración privada del equipo.

**Alcance de las pruebas.** Las comprobaciones del equipo real son independientes de las plantillas. El despliegue completo de los ejemplos en una instalación limpia queda por validar. [Lista de comprobación](guias/validacion.md) · [Diagnóstico y verificador de copias](guias/incidencias.md)
