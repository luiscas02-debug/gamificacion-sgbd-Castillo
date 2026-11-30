# 🎮 Misión: Arquitectos de Datos (Gamificación de Gestión de Bases de Datos)

Aplicación web interactiva y guía práctica de comandos desarrollada para la asignatura de **Gestión de Base de Datos** (Universidad Autónoma de Chiriquí - UNACHI).

## 👥 Integrantes
* **Idoya Stonestreet**
* **M. Castillo**

## 🎯 Objetivo del Proyecto
Reforzar de manera dinámica los conceptos fundamentales de los **Sistemas de Gestión de Bases de Datos (SGBD)** junto con las operaciones CRUD prácticas:
* **Modelo Entidad-Relación (E-R):** Entidades, atributos, relaciones y cardinalidad ($1:1$, $1:N$, $N:M$).
* **Modelo Relacional:** Relaciones, tuplas, atributos, grado, llaves primarias/foráneas e integridad referencial.
* **Metadatos y Diseño:** Diccionario de datos, normalización (1FN, 2FN, 3FN) y propiedades ACID de las transacciones.
* **Bloque NoSQL (MongoDB):** Comandos esenciales CRUD (`insertOne`, `find`, `updateOne`, `deleteOne`).

## ✨ Características del Juego Web (`index.html`)
* **Opciones aleatorias:** Las alternativas de selección múltiple se mezclan automáticamente en cada pregunta.
* **Retos directos de consola CRUD:** Validación rápida de comandos (`insertOne`, `deleteOne`).
* **Guardado automático (`localStorage`):** Conserva los nombres de los equipos o jugadores, permite reanudar una partida en curso si se recarga la página y almacena el historial de récords.
* **Comodines interactivos:** `Consulta 50/50`, `Rollback` y `+15s Turbo`.

## 📂 Contenido del Repositorio
* `index.html`: Juego web interactivo listo para abrir en cualquier navegador o desplegar con GitHub Pages.
* `comandos_mongosh.js`: Script con los comandos CRUD ejecutados paso a paso sobre la base de datos de ejemplo `moda_chic`.
* `README.md`: Documentación general del proyecto.

## 🚀 Cómo ejecutarlo
1. **Juego Web:** Abre el archivo `index.html` en cualquier navegador web moderno (Chrome, Edge, Firefox) o accede mediante el enlace de GitHub Pages del repositorio.
2. **Práctica en MongoDB:** Abre **MongoDB Compass**, conéctate a `localhost:27017`, despliega la consola `>_ Open MongoDB shell` y ejecuta los bloques de `comandos_mongosh.js`.