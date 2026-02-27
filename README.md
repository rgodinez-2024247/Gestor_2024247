# 🏆 Gestor de Opiniones - Entrega Final (Sprint 2, Sprint 3 y PMA)

Este repositorio contiene la versión actualizada y mejorada del **Gestor de Opiniones**, abarcando las funcionalidades desarrolladas durante el Sprint 2 y Sprint 3, además de una refactorización y mejora general como parte del PMA

--- 

**¿Por qué se hizo esta mejora?**
Se trabajaron el sprint 2 y 3 porque en primer lugar el sprint 2 habia fallado y no se habia subido bien por tema de un .git que rechazo subir la capa de server admin de las publicaciones.

Y el sprint 3 se trabajo completamente desde cero ya que en la primera oportunida no pudo iniciar este mismo, entonces se hace entrega del mismo en este PMA
---

## 💬 Sprint 2: Publicaciones
El Sprint 2 se centró en la creación de publicaciones y opciones con las mismas de parte del usuario.


## 💬 Sprint 3: Comentarios

El Sprint 3 se centró en la interacción de los usuarios con las publicaciones.
* **Crear Publicacion:** Los usuario pueden crear una publicacion, poniendo un titulo, categoria, texto y el autor
* **Listar Publicaciones:** Se crea para poder ver todas las publicaciones realizadas teniendo aparte de los atributos del crear una publicación, cuenta con el ID de la publicación y la fecha que se realizo.

* **Buscar por Id:**Se utiliza para poder buscar las publicaciones por medio del `ID` de la publicación.
* **Actualizar:**Se tiene este para que el usuario pueda actualizar su propia publicacion por medio del Id y debe meter tambien los atributos y los cambios a realizar.
* **Eliminar Publicación:**Para poder eliminar su publicación se hace mediando el `ID` y por medio del autor de la misma para poder aprobar la eliminación.

### 1. Sistema de Comentarios
* **Crear Comentario:** Los usuarios pueden opinar en publicaciones específicas.
* **Listar Comentarios:** Visualización de todos los comentarios anidados por el `ID` de la publicación.
* **Editar Comentario (Control de Acceso):** Solo el creador original (validado por su autoría) puede modificar el texto de su comentario.
* **Eliminar Comentario (Control de Acceso):** Solo el creador original tiene los permisos necesarios para borrar su propio comentario.

---

## ⚙️ Instrucciones de Ejecución

1. Clonar el repositorio.
2. Levantar la base de datos de PostgreSQL usando Docker:
   ```bash
   cd postgre_db
   docker-compose up -d
3. Instalar las dependencias del Servidor Node:
   ```bash
   cd server_admin
   pnpm install
4. Iniciar el entorno de desarrollo:
   ```bash
   pnpm run dev
5. El servidor estará corriendo en:
   ```bash
   http://localhost:3021/gestor_opiniones/v1 Para verificar su estado, debe de hacer una petición a GET a la ruta de health check /health.