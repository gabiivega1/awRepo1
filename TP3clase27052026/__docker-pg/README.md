# Crear contenedor

Crear contenedor de BD con postgresSQL

## Uso de Dockerfile

Crear la imagen con una Dockerfile

```dockerfile
docker build -t nombre_imagen .
```

## Correr un contenedor

El contenedor está basado en la imagen creada arriba

```dockerfile
docker run --name nombre_contenedor -e POSTGRES_USER=mi_usuario -e POSTGRES_PASSWORD=mi_pass -e POSTGRES_DB=mi_base_datos -p 5432:5432 -d nombre_imagen
```

## Instalar Docker en windows

[instalacion](https://docs.docker.com/desktop/install/windows-install/)

## Lenguaje SQL REFERENCIA

[W3Schools](https://www.w3schools.com/sql/default.asp)

## Algunos comandos Docker

| Comando                                                             | Descripcion                                                                                                    |
| :------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------- |
| `docker images`                                                     | lista las imagenes (o agregar `ls`)                                                                            |
| `docker build -t nombre_imagen .`                                   | Cea una imagen desde Dockerfile (`-t` tag) con el tag `nombre_imagen`, y el punto (` . `) hace referencia a la ubicacion del Dockerfile.                                                                    |
| `docker build -t nombre_imagen:numero_version .`                    | Cea una imagen desde Dockerfile con version                                                                    |
| `docker rmi id_imagen`                                              | Borrar una imagen                                                                                              |
| `docker ps`                                                         | Lista los contenedores activos                                                                                 |
| `docker ps -a`                                                      | lista todos los contenedores                                                                                   |
| `docker run nombre_imagen`                                     | Inicializar un contenedor a partir de una imagen imagen                                                       |
| `docker run --rm nombre_imagen`                                     | rm elimina el contenedor una vez finalizada la ejecución                                                       |
| `docker run -d --name nombre_contenedor -p 4000:3000 nombre_imagen` | Corre el contenedor [create/pull/start] (`-p` puerto / `-d` en background o daemon / `--name` le da un nombre). Con respecto a los puertos, el primero es el local y el segundo el del contenedor (local:contenedor) |
| `docker create --name nombre_contenedor nombre_imagen`              | Iniciar un contenedor ya creado                                                                                |
| `docker start id_contenedor`                                        | Iniciar un contenedor ya creado                                                                                |
| `docker stop id_contenedor`                                         | Parar un contenedor                                                                                            |
| `docker rm id_contenedor`                                           | Eliminar un contenedor                                                                                            |
| `docker exec -it nombre_contenedor bash`                            | Entrar al contenedor interactivamente (SO linux)                                                               |
| `docker stats`                                                      | Muestra recursos utilizados                                                                                    |

## Para pegar en la terminal

E:\Escritorio\clases-aw2\TP3clase27052026>pnpm init
[ERR_PNPM_PACKAGE_JSON_EXISTS] package.json already exists

E:\Escritorio\clases-aw2\TP3clase27052026>npm i -g pnpm

changed 1 package in 2s

1 package is looking for funding
  run `npm fund` for details

E:\Escritorio\clases-aw2\TP3clase27052026>pnpm init    
[ERR_PNPM_PACKAGE_JSON_EXISTS] package.json already exists

E:\Escritorio\clases-aw2\TP3clase27052026>pnpm add express
Already up to date
Progress: resolved 66, reused 66, downloaded 0, added 0, done
Done in 625ms using pnpm v11.4.0

E:\Escritorio\clases-aw2\TP3clase27052026>pnpm add pg
Packages: +14
++++++++++++++
Progress: resolved 80, reused 66, downloaded 14, added 14, done

dependencies:
+ pg 8.21.0

Done in 999ms using pnpm v11.4.0

E:\Escritorio\clases-aw2\TP3clase27052026>