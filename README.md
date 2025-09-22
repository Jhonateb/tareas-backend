# Proyecto: CRUD de Tareas (Backend)

Este es el backend para la aplicación de gestión de tareas, desarrollado con NestJS como parte del examen final. Provee una API RESTful segura para la autenticación de usuarios y la gestión de sus tareas.

## ✨ Características

-   **Autenticación de Usuarios:** Sistema de registro y login basado en JWT (JSON Web Tokens).
-   **Seguridad:** Endpoints de tareas protegidos, accesibles solo con un token JWT válido.
-   **Gestión de Tareas:** Funcionalidad CRUD completa (Crear, Leer, Actualizar, Borrar) para que cada usuario administre sus propias tareas.
-   **Validación:** Uso de DTOs y `class-validator` para asegurar la integridad de los datos que llegan a la API.

## 🛠️ Tecnologías Utilizadas

-   **Framework:** NestJS
-   **Base de Datos:** PostgreSQL
-   **ORM:** TypeORM
-   **Autenticación:** Passport.js con estrategia JWT
-   **Validación:** `class-validator`, `class-transformer`


## 🔧 Variables de Entorno

Antes de ejecutar el proyecto, es necesario crear un archivo `.env` en la raíz. Puedes copiar el archivo `.env.example` que se encuentra en el repositorio para usarlo como plantilla y llenarlo con tus credenciales.


## 🚀 Cómo Ejecutar el Proyecto

1.  Clonar el repositorio:
    ```bash
    git clone [https://github.com/tu-usuario/nombre-del-repo-backend.git](https://github.com/tu-usuario/nombre-del-repo-backend.git)
    ```
2.  Navegar a la carpeta del proyecto:
    ```bash
    cd nombre-del-repo-backend
    ```
3.  Instalar las dependencias:
    ```bash
    npm install
    ```
4.  Crear un archivo `.env` basado en el `.env.example` y configurar las variables de entorno para la conexión a la base de datos y el `JWT_SECRET`.

5.  Asegurarse de tener una instancia de PostgreSQL corriendo.

6.  (Opcional) Correr las migraciones para construir la base de datos:
    ```bash
    npm run typeorm migration:run
    ```
7.  Iniciar la aplicación en modo de desarrollo:
    ```bash
    npm run start:dev
    ```
La API estará disponible en `http://localhost:3000`.