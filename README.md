Adopta un Corazón

Este proyecto es una aplicación FullStack desarrollada con Node.js, Express, MongoDB y React.
La idea principal es crear una plataforma sencilla de adopción de animales donde los usuarios puedan solicitar la adopción de mascotas y los administradores puedan gestionar tanto los animales como las solicitudes.

Más allá de la parte técnica, el proyecto tiene un enfoque claro: promover la adopción responsable y el compromiso con los animales. La frase que resume el sentido del proyecto es:

“Su lealtad es eterna. Que tu compromiso también lo sea.”

Objetivo

El objetivo ha sido desarrollar una aplicación completa aplicando todos los conocimientos vistos durante el máster:
	•	Arquitectura cliente-servidor.
	•	Autenticación con JWT.
	•	Sistema de roles (usuario y administrador).
	•	Relaciones entre colecciones en MongoDB.
	•	CRUD completo.
	•	Protección de rutas.
	•	Uso de React con Hooks y Context API.
	•	Diseño visual personalizado.

Tecnologías utilizadas

Backend:
	•	Node.js
	•	Express
	•	MongoDB
	•	Mongoose
	•	JSON Web Token (JWT)

Frontend:
	•	React
	•	React Router
	•	Context API
	•	Hooks (useState, useEffect)
	•	CSS personalizado

Estructura y base de datos

La base de datos está compuesta por tres colecciones principales:

Usuarios
Contiene los datos del usuario, incluyendo nombre, email, contraseña encriptada y rol (admin o user).

Animales
Contiene la información de los animales disponibles para adopción: nombre, especie y edad.

Solicitudes
Relaciona a un usuario con un animal e incluye el estado de la solicitud (pendiente, aprobada o rechazada).

Las relaciones se gestionan mediante referencias en MongoDB, permitiendo vincular cada solicitud con su usuario y su animal correspondiente.

Funcionalidades principales
	•	Registro e inicio de sesión de usuarios.
	•	Autenticación mediante JWT.
	•	Protección de rutas según el rol.
	•	CRUD completo de animales (solo administrador).
	•	Envío de solicitudes de adopción (usuario).
	•	Aprobación o rechazo de solicitudes (administrador).
	•	Control visual según rol.
	•	Diseño personalizado con identidad propia.

Sistema de roles

Usuario:
	•	Puede ver la lista de animales.
	•	Puede enviar solicitudes de adopción.

Administrador:
	•	Puede crear, editar y eliminar animales.
	•	Puede ver todas las solicitudes.
	•	Puede aprobar o rechazar solicitudes.

Ejecución del proyecto

Backend:

cd backend
npm install
npm run dev

Frontend:

cd frontend
npm install
npm run dev

El backend se ejecuta en el puerto 3001.
El frontend se ejecuta en el puerto 5173.

Conclusión

Este proyecto demuestra la capacidad de desarrollar una aplicación FullStack completa con autenticación, control de roles, relaciones entre colecciones y una interfaz funcional.