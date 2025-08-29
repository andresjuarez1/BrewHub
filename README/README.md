# Documentación BrewHub

Documentación acerca del ejercicio técnico del proyecto BrewHub.
Este proyecto fue desarrollador en 2 partes, la parte "Backend" y "Frontend"

## Tecnologías

Las tecnologías utilizadas en el proyecto fueron:

- **PHP**
- **Laravel**
- **React**
- **TailwindCSS**
- **MySQL**

## Vistas del sistema

El sistema consiste en 2 vistas principales, un login para que el usuario administrador pueda ingresar y un dashboard de visualización de clientes o usuarios que se encuentran registrados en el sistema.

![Login](./images/login-view.png)

![Dashboard](./images/dashboard-view.png)

## Instalación

### Backend

El trabajo Backend se realizó con las siguientes tecnologías

- **PHP**
- **Laravel**
- **MySQL**
- **Composer**

Para la instalación del entorno de ejecución de este sistema, es el siguiente

1. Clonar el repositorio desde github.

   - _git clone https://github.com/andresjuarez1/Exercise-BrewHub.git_

2. Acceder a la carpeta **Exercise-Brewhub** y posteriormente acceder a la carpeta **Backend**

   - _cd Exercise-BrewHub_
   - _cd Backend_

3. Instalaremos las dependencias necesarias de **Composer** para la correcta instalación del proyecto

   - _composer install_

4. Crearemos la variable de entorno y su configuración con el archivo .env.example

   - _cp .env.example .env_

5. Generamos la clave de la aplicación, esta es una clave única

   - _php artisan key:generate_

6. Ejecutamos las migraciones para la creación de las tablas que se encontrarán en nuestra base de datos, para posteriormente rellenar dichas tablas con datos con los seeders.

   - _php artisan migrate_
   - _php artisan migrate --seed_

7. Ejecutamos el servidor del **Backend** para que las peticiones sean realizadas con éxito, el servidor se ejecutará en tu http://localhost:8000
   - _php artisan serve_

Sí se siguen los pasos correctamente, visualizaremos lo siguiente en la vista del servidor:

![Dashboard](./images/server-response.png)

### Frontend

El trabajo Frontend se realizó con las siguientes tecnologías

- **NodeJS v20 o superior**
- **npm v10 o superior**
- **React**
- **TailwindCSS**
- **Vite**

La instalación del entorno para ejecutar el Frontend

1. Clonar el repositorio desde github.

   - _git clone https://github.com/andresjuarez1/Exercise-BrewHub.git_

2. Acceder a la carpeta **Exercise-Brewhub** y posteriormente acceder a la carpeta **Frontend**

   - _cd Exercise-BrewHub_
   - _cd Frontend_

3. Instalaremos las dependencias necesarias de **Node** para la correcta instalación del proyecto

   - _npm install_

   En caso de que el _npm install_ no instale todas las dependencias, tendremos que instalar dependencias externas como **axios** o alguna otra

4. Iniciamos el proyecto, por defecto un proyecto de React con Vite se inicializará en el puerto **5173** al hacer esto podremos entrar al proyecto **Frontend** desde la siguiente url _http://localhost:5173_
   - _npm run dev_

Sí se siguen los pasos correctamente, visualizaremos lo siguiente en la vista de la url:

![Dashboard](./images/frontend-response.png)

## Inicio del recorrido

En la pantalla principal del **Login** podremos ingresar las credenciales del usuario administrador que se hizo por defecto al realizar las migraciones.

- **Correo electrónico:** admin@test.com
- **Contraseña:** password

Ingresaremos al sistema y podremos visualizar la lista de usuarios con datos falsos y además al usuario admnistrador (por defecto y según la captura el nombre de este usuario es Diego López).

## CRUD

Al entrar al sistema se podrá visualizar las diferentes opciones a realizar en el sistema, es decir el **CRUD**

- Crear un usuario
- Visualizar los usuarios
- Editar un usuario
- Eliminar un usuario de la lista

## Filtrado de usuarios

Se puede realizar el filtrado de usuarios por las siguientes características:

- Nombre del usuario
- Correo
- Fecha de registro (únicamente el día o año)

# Acerca del proyecto

## ¿Cómo organice los componentes según Atomic Design y por qué?

Según el libro https://atomicdesign.bradfrost.com/ y su explicación en el capítulo 2 https://atomicdesign.bradfrost.com/chapter-2/ **Atomic Design** se compone de los siguientes puntos:

![Dashboard](./images/atomic-design-process.png)

- **Atoms (Átomos):** Son los primeros componentes que se utilizan, sirven como los componentes fundamentales que componen todas nuestras interfaces de usuario, los que incluyen los elementos _HTML_.
- **Molecules (Moléculas):** Son grupos relativamente simples de elementos de la interfaz de usuario que funcionan como una unidad, por ejemplo une campo de busqueda o un formulario con un botón.
- **Organisms (Organizmos):** Son componentes relativamente complejos de la interfaz , que están compuestos por grupos de moléculas, átomos u otros organismos para completar la vista.
- **Templates (Ventanas):** Son los objetos (a nivel de página) que integran componentes en un diseño y articulan la estructura de contenido de la vista deseada, es decir las secciones.
- **Pages (Páginas):** Las páginas son instancias específicas de plantillas que muestran el aspecto de una interfaz de usuario con contenido representativo real y estructurado en base a los diversos componentes que se tienen.

Una de las ventajas de usar **Atomic Design** es que al dividir los componentes en partes más pequeñas y reutilizables, se puede garantizar la consistencia en todo el proyecto, para evitar el tipico problema de "re-inventen la rueda" y asegurar que todos los elementos se vean y se comporten de la misma manera, sin importar dónde se usen o como se usen.
También la metdología es ideal para proyectos grandes o complejos, ya que al tener una estructura organizada y modular, el diseño se puede escalar fácilmente a medida que se agregan nuevas funcionalidades o se diseñan nuevas páginas.

## ¿Qué problemas encontraste y como lo solucionaste?

Uno de los problemas iniciales fue un problema de enrutado de la aplicación, tuve algunas dificultades para que se me reconocieran las rutas a las cuales hacer las peticiones, ya que no estaba tomando en cuenta la carpeta de bootstrap en el backend, concretamente esta parte:

```
    ->withRouting(
     web: __DIR__ . '/../routes/web.php',
     api: __DIR__ . '/../routes/api.php',
     commands: __DIR__ . '/../routes/console.php',
     health: '/up',
 )
```

En esta parte, se especifican los archivos donde están definidas las rutas web y API.
El frontend no reconocía las rutas por lo tanto fue un tiempo considerado, muchas pruebas en postman y archivos modificados para encontrar este detalle.

Anteriormente trabajaba una versión de Laravel menor a la que se utilizó acá, por lo tanto tenía una idea de como podría implementar el tema de las autenticaciones, configuración de cookies y el tema de CORS con la librería Sanctum, sin embargo esa implementación siempre cambia con las versiones de laravel, fue una cuestión de hacer pruebas y realizar bien las configuraciones para que el status sea aceptado.

## ¿Cómo asegurariamos la seguridad del sistema de login?

Para proteger las credenciales y la integridad de las sesiones de los usuarios, el sistema de login se basa en Laravel **Sanctum**.
Esta librería permite gestionar la autenticación de una forma robusta y segura, implementando las siguientes medidas clave:

- **Gestión de sesiones segura:** La autenticación se maneja a través de sesiones basadas en cookies, garantizando su uso exclusivamente en entornos HTTPS para proteger los datos en tránsito, el proceso es que **Sanctum** genera un **token de sesión** que se almacena en una cookie HTTP-only, previniendo así el acceso a este token por parte de scripts maliciosos.
- **Tokens CSRF:** La parte importante son los tokens de protección contra la falsificación de peticiones en sitios cruzados (CSRF) para asegurar que cada solicitud POST, PUT o DELETE que llega al servidor es legítima y proviene de nuestro frontend
- **Implementación:** Laravel Sanctum se beneficia del middleware, lo que hace este middleware es que permite definir una cantidad máxima de intentos de acceso para una ruta específica, bloqueando temporalmente a un usuario o una dirección IP si se excede ese límite desde el request del login.
