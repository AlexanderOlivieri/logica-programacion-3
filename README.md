[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&pause=1000&color=F7D600&width=435&lines=L%C3%B3gica+de+Programaci%C3%B3n+3+-+Factorial)]()

## 📋 Descripción
Programa en JavaScript que calcula el factorial de un número ingresado por el usuario. Incluye validación del dato de entrada (debe ser un número entero positivo) y muestra el resultado tanto en el DOM como en la consola.

![portada_proyecto](https://github.com/AlexanderOlivieri/logica-programacion-3/blob/main/assets/logica-programacion-3.png)

## 🎯 Objetivos
- Solicitar un número al usuario mediante un input.
- Validar que el dato ingresado sea un número entero positivo.
- Calcular el factorial usando un bucle `for`.
- Mostrar el resultado en el DOM y en la consola.

## 🛠️ Tecnologías usadas

 <p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=html,css,js,bootstrap,vscode,git,github" />
  </a>
</p>

- **HTML5** – Estructura de la página.
- **CSS3** – Estilos personalizados.
- **Bootstrap 5** – Diseño rápido y responsivo.
- **JavaScript (Vanilla)** – Lógica y manipulación del DOM.

## 🚀 Cómo ejecutar
1. Descarga o clona el repositorio.
2. Abre el archivo `index.html` en tu navegador.
3. Escribe un número entero positivo y presiona **"Calcular Factorial"**.

## 🧠 Algoritmo (pseudocódigo)

NICIO
Leer número
SI el dato NO es un número ENTONCES
Mostrar mensaje de error
Volver a solicitar
FIN SI
factorial = 1
PARA i desde 1 HASTA número HACER
factorial = factorial * i
FIN PARA
Mostrar factorial
FIN


## ✅ Pruebas realizadas
| Entrada | Salida esperada | Resultado |
|---------|-----------------|-----------|
| 5       | 120             | ✅        |
| 6       | 720             | ✅        |
| "abc"   | Error           | ✅        |
| -3      | Error           | ✅        |

## 📁 Estructura del proyecto
logica-programacion-3/
│
├── index.html
├── logica.js
├── styles.css
└── README.md

## 👨‍💻 Autor
Alexander Olivieri

Estudiante de Generation Mx - Ejercicio 3.

## 📌 Notas
- Se usa `Number()` y `isNaN()` para validar la entrada.
- Se usa `Number.isInteger()` para verificar que sea entero.
- El resultado se imprime con `console.log()` y se muestra en el DOM con `innerHTML`.


