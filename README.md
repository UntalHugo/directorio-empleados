# Directorio de Empleados

Aplicacion movil desarrollada con Ionic + Angular que permite consultar un directorio de empleados, filtrar por departamento y guardar favoritos.

## Integrante

- Hugo Ayala

## Fuente de datos

DummyJSON Users API - https://dummyjson.com/docs/users

API REST publica que provee datos ficticios de usuarios con nombre, email, telefono, foto, departamento, cargo y empresa.

## Funcionalidades

- Lista de empleados con avatar, cargo, departamento y email
- Busqueda de empleados por nombre
- Pull-to-refresh para recargar la lista
- Vista de departamentos con filtro de empleados por departamento
- Sistema de favoritos: deslizar un empleado para agregarlo o quitarlo
- Modal con el detalle completo del empleado

## Como ejecutar el proyecto

1. Clonar el repositorio: git clone git@github.com:UntalHugo/directorio-empleados.git
2. Entrar a la carpeta: cd directorio-empleados
3. Instalar dependencias: npm install
4. Levantar el servidor: npm start
5. Abrir en el navegador: http://localhost:4200

## Tecnologias utilizadas

- Ionic 9
- Angular 21
- TypeScript
- DummyJSON API

## Capturas de pantalla

### Pestana Empleados
![Empleados](./src/assets/screenshots/tab1.png)

### Pestana Departamentos
![Departamentos](./src/assets/screenshots/tab2.png)

### Pestana Favoritos
![Favoritos](./src/assets/screenshots/tab3.png)

### Detalle del empleado
![Modal detalle](./src/assets/screenshots/modal.png)
