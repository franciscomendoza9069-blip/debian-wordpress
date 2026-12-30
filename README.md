# De PC viejo a servidor casero con Debian

Preparé un USB con Rufus, instalé Debian en un PC que ya tenía y lo conecté al router por cable. Ahora puedo administrar ese ordenador desde Windows, guardar archivos en casa y probar cambios en una copia de WordPress mientras la web pública sigue en su alojamiento.

Esta guía te lleva desde el primer arranque hasta una prueba de restauración. Puedes parar después del paso 2 si solo quieres un servidor de archivos.

**[Empezar por el USB](guias/01-debian.md)** · [Rellenar mi ficha](ejemplos/ficha.md) · [Resolver problemas](guias/incidencias.md)

## Así funciona mi montaje

```mermaid
flowchart TB
    PC["Mi ordenador Windows"]
    PC -->|En casa| LAN["Router · red local"]
    PC -->|Fuera de casa| TS["Red privada Tailscale"]
    subgraph HOME["PC reutilizado · Debian"]
      SSH["SSH · administración"]
      FB["File Browser · gestión web"]
      FILES[("Archivos personales")]
      WEB["Apache + PHP"]
      WP["WordPress de pruebas"]
      DB[("MariaDB")]
      CONTENT["Imágenes, temas y plugins"]
      SSH -->|SFTP en la guía| FILES
      FB --> FILES
      WEB --> WP
      WP --> DB
      WP --> CONTENT
    end
    LAN --> SSH
    TS --> SSH
    LAN --> FB
    SSH -->|Túnel en la guía| WEB
    PROD["WordPress en hosting externo"] -.->|Copia puntual .wpress| WP
```

La copia de WordPress es independiente. Si cambias el tema en el laboratorio, la web pública conserva el suyo. En mi equipo usé File Browser. Para reproducir el montaje hoy propongo transferir archivos por SFTP y abrir la web a través de SSH. Así puedes practicar sin publicar la web ni el gestor de archivos en Internet.

## Monta el tuyo

| Paso | Qué vas a hacer | Cómo sabrás que funciona |
| --- | --- | --- |
| [1 · Preparar Debian](guias/01-debian.md) | Crear el USB, instalar Debian y reservar una IP | Entras desde PowerShell y ves el nombre del servidor |
| [2 · Archivos y acceso remoto](guias/02-acceso.md) | Transferir archivos, configurar Tailscale y limitar los accesos | Recuperas un archivo y coinciden sus huellas |
| [3 · Laboratorio web](guias/03-wordpress.md) | Configurar Apache, PHP, MariaDB y WordPress | Abres una entrada con una imagen por el túnel |
| [4 · Migración y copias](guias/04-copias.md) | Importar una web y ensayar la recuperación | Otra instalación muestra la misma entrada e imagen |

## Cómo aprovechar la plantilla

1. Arriba, pulsa **Use this template → Create a new repository**. Elige un nombre y marca **Private** si vas a tomar notas personales. También puedes leer todo desde aquí.
2. Guarda tus decisiones en la [ficha del montaje](ejemplos/ficha.md). Usa un gestor de contraseñas para los secretos.
3. Sigue las guías en orden. Cada bloque indica en qué equipo se ejecuta. Los ejemplos se copian al servidor cuando se necesitan.

Crear el repositorio solo copia los archivos. El sistema se instala en tu PC con el USB. Los comandos presuponen una **instalación limpia de Debian 13 de 64 bits** y una red doméstica de confianza. Si ya tienes servicios o datos, ensaya primero en otro equipo.

## Lo que aprendí migrando la web

La primera vez importé el SQL y me encontré con una pantalla en blanco. La base de datos contenía las entradas y la configuración, pero faltaban los plugins, el tema y las imágenes de `wp-content`. Lo resolví con una exportación completa de All-in-One WP Migration. De ahí sale la prueba final de esta guía: abrir una entrada con su imagen después de restaurar.

En [incidencias y diagnóstico](guias/incidencias.md) cuento también qué hice cuando faltaba una extensión de PHP y cómo comprobé tres copias con el [verificador de CRC](verify-ai1wm-crc.js).
