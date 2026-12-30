[Inicio](../README.md) · Paso 4 de 4

# Copiar una web y demostrar que puedes recuperarla

Empieza con la entrada de prueba del paso 3. Para practicar basta con datos ficticios. El primer ejercicio no requiere ningún plugin.

## 1. Guardar archivos y base de datos

En Debian asegúrate de que nadie edita la web ni hay tareas escribiendo en ella durante la copia. Ejecuta las órdenes en la misma terminal. Si una falla, detente. La copia contiene datos privados y la contraseña de la base de datos.

```bash
umask 077
copia=$(mktemp -d "$HOME/taller-XXXXXXXX")
echo "$copia"
sudo mariadb-dump --single-transaction taller > "$copia/taller.sql"
sudo tar -C /srv/taller -czf - wordpress > "$copia/web.tar.gz"
cd "$copia"
test -s taller.sql && tar -tzf web.tar.gz > /dev/null && sha256sum taller.sql web.tar.gz > SHA256SUMS
sha256sum -c SHA256SUMS
```

El volcado guarda la base y el archivo comprimido incluye todo WordPress. Anota el nombre de la carpeta. Conserva una copia de los tres archivos en otro soporte cifrado y desconectado. Puedes descargarlos desde la carpeta de tu usuario con SFTP. No los añadas a Git.

## 2. Simular la recuperación

Usa **otro equipo o una máquina virtual aislada y desechable**. Repite los pasos 1 y 3 con las mismas versiones, una base vacía y una contraseña nueva. Detente antes de abrir el instalador web. Copia los tres archivos a una carpeta privada en esa máquina y entra en ella. Verifica con `hostname` que estás en el destino de pruebas.

```bash
sha256sum -c SHA256SUMS
sudo mariadb taller -e 'SHOW TABLES;'
```

Continúa solo si ambas sumas coinciden y no hay tablas. En la instalación limpia de este ejercicio restauramos los archivos de la web conservando la configuración y las claves nuevas del destino.

```bash
sudo systemctl stop apache2
sudo tar -xzf web.tar.gz -C /srv/taller --exclude='wordpress/wp-config.php'
sudo mariadb taller < taller.sql
sudo apache2ctl configtest
sudo systemctl start apache2
```

Usa únicamente copias propias de confianza. Cierra el túnel anterior y abre otro hacia el equipo de prueba. Entra con el usuario de WordPress de la copia. Comprueba el título, la imagen y el panel de administración. Anota el resultado en la [ficha](../ejemplos/ficha.md). Si falta la imagen, revisa `wp-content/uploads`. Si aparece el instalador, comprueba el nombre de la base y el prefijo de tablas.

## 3. Opcional · cómo trasladé una web completa

En mi caso utilicé [All-in-One WP Migration](https://wordpress.org/plugins/all-in-one-wp-migration/) para incluir los archivos que faltaban en la primera importación SQL. El archivo `.wpress` se importa con el plugin. Es un formato distinto del par SQL y tar del ejercicio anterior.

1. Trabaja únicamente con una web que tengas permiso para copiar. Usa una exportación anonimizada y sin claves externas. Desde la web de origen elige **All-in-One WP Migration → Exportar → Archivo** y guarda la descarga en privado.
2. Prepara una instalación local desechable y haz copia antes de importar. En el montaje del paso 3, descarga el ZIP del plugin desde el enlace oficial en Debian. Desde la carpeta donde guardaste el ZIP ejecuta lo siguiente, solo si el plugin aún no existe.

```bash
sudo apt install unzip
sudo unzip -n all-in-one-wp-migration.zip -d /srv/taller/wordpress/wp-content/plugins/
sudo install -d -o www-data -g www-data -m 0750 /srv/taller/wordpress/wp-content/plugins/all-in-one-wp-migration/storage
```

3. Activa el plugin en **Plugins**. Antes de importar, aísla el laboratorio de servicios externos para evitar envíos de correo, cobros o sincronizaciones reales. Conserva la conexión por la LAN. Desactivar el cron por sí solo no garantiza el aislamiento.
4. Comprueba que estás en **127.0.0.1:8088**. Ve a **Importar → Archivo**. La importación sustituye los datos del destino y puede requerir escritura en más directorios. Si el plugin señala permisos o límites de tamaño, revisa las rutas concretas y los límites de tu versión antes de seguir. No concedas permisos globales. Si la importación no es compatible, utiliza el ejercicio anterior con un volcado y archivos de tu propia instalación de prueba.
5. Comprueba los usuarios importados, el prefijo de tablas, las URL y los enlaces permanentes. Revisa imágenes, tema, plugins y acceso al panel con el laboratorio aún aislado. No sincronices el resultado automáticamente con la web pública.

[Anterior](03-wordpress.md) · [Incidencias y verificador](incidencias.md) · [Inicio](../README.md)
