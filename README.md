# Formulario Interactivo con Validación Básica

## Descripción
Este proyecto consiste en un formulario creado con HTML, CSS y JavaScript esencial, que permite validar datos ingresados por el usuario y mostrar mensajes dinámicos según su edad.
El objetivo es practicar la declaración de variables (let, const), el uso de operadores de comparación, funciones, manipulación del DOM y gestión de eventos.

## Cómo usar
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/BrunoBoccasile/diplofullstack_tarea_2.git
2. Abrir el archivo index.html en cualquier navegador moderno (Chrome, Firefox, Edge, Safari).

## Funcionalidad

El formulario obtiene los datos con document.querySelector.

Se evalúa si la edad es mayor o igual a 18 usando el operador >=.

Dependiendo del resultado, se muestra un mensaje en pantalla:

✅ Bienvenido, [nombre], tienes acceso al evento.

❌ Lo sentimos, [nombre], debes ser mayor de edad.

Se usa addEventListener para ejecutar la función al enviar el formulario.

Se evita el comportamiento por defecto con event.preventDefault().

El mensaje cambia de color dinámicamente (verde para positivo, rojo para negativo).

## Fuentes

- Bibliografía: [W3Schools](https://www.w3schools.com/)

## Capturas de pantalla

<img src="./assets/success.png" alt="Captura1">
<img src="./assets/error_1.png" alt="Captura2">
<img src="./assets/error_2.png" alt="Captura3">

## Créditos
- Autor: Bruno Boccasile
- Curso: React JS
- Unidad: 1