# Código Básico

Este repositorio reúne una colección de pequeños proyectos, pruebas y ejercicios de programación que desarrollé de manera completamente autodidacta, **antes de iniciar mis estudios formales en desarrollo de software**.

Cada carpeta refleja una etapa distinta de esos primeros acercamientos al código: desde mis primeros archivos en HTML puro utilizando ventanas emergentes del navegador (`alert()` y `prompt()`), pasando por la manipulación del DOM, el diseño de interfaces con CSS y la lógica de videojuegos sencillos, hasta construir un primer servidor multijugador local con Node.js y Express.

Más allá de buscar soluciones definitivas o código optimizado, el propósito de este repositorio es conservar un registro real de mi punto de partida, documentar cómo entendía y estructuraba la programación en ese momento y poder contrastar mi evolución técnica con el tiempo.

---

## Proyectos incluidos

### 1. `Paginas/`

Esta carpeta guarda mis primeros acercamientos a la programación web utilizando únicamente HTML básico, sin hojas de estilo CSS ni recursos externos. Son páginas de prueba sencillas diseñadas para entender cómo funciona la estructura mínima de un documento web y cómo insertar scripts de JavaScript directamente dentro del código.

Incluye pequeños experimentos con variables, operaciones matemáticas elementales y cuadros de diálogo nativos del navegador (`prompt()` y `alert()`) para interactuar por primera vez con la persona que abre la página.

---

### 2. `Piedrapapeltijera/`

Una implementación clásica del juego de Piedra, Papel o Tijera en la que el usuario se enfrenta contra la computadora. La carpeta contiene tres documentos HTML distintos que permiten ver claramente cómo fue evolucionando el mismo ejercicio en muy poco tiempo:

* Una primera versión con toda la lógica escrita directamente dentro del HTML.
* Una versión intermedia que mejora la presentación y la experiencia añadiendo emojis para representar cada jugada.
* Una versión más organizada que separa la lógica en un archivo independiente (`Codigo.js`), incorporando funciones reutilizables (`aleatorio` y `eleccion`) y un bucle `while` para jugar rondas continuas hasta que alguno consiga 3 victorias.

---

### 3. `Cifrado César/`

Una herramienta web pensada para cifrar y descifrar mensajes aplicando el clásico cifrado César. Permite ingresar un texto, definir un número de desplazamiento (rotación) y transformar cada letra según esa posición en el alfabeto.

En lo visual, el proyecto utiliza una fotografía de un busto de piedra de Julio César como fondo de pantalla junto con campos de texto contrastados y estilos básicos en CSS. Es un ejercicio enfocado en el manejo de cadenas de texto, eventos de clic y teclado, y aritmética modular en JavaScript.

---

### 4. `Cronometro/`

Un cronómetro web de estilo minimalista diseñado para medir el tiempo transcurrido en minutos y segundos. Destaca por su interfaz circular en fondo oscuro, tipografía monoespaciada (`Roboto Mono`) y una esfera blanca animada con CSS que recorre el perímetro cada 60 segundos.

Cuenta con controles para iniciar, pausar y detener el conteo. En la parte lógica utiliza `Date.now()` para calcular el tiempo real transcurrido y evitar los desfases habituales que ocurren al depender únicamente de contadores simples con `setInterval`.

---

### 5. `Juego de la serpiente/`

Una versión clásica del juego *Snake* construida sobre un tablero de 10×10 utilizando CSS Grid. El jugador controla la serpiente con las flechas del teclado para recolectar puntos de comida, hacerla crecer de tamaño y sumar puntaje intentando no chocar contra los muros ni contra su propio cuerpo.

A nivel de lógica, el proyecto administra el estado del tablero en una matriz, mantiene un registro de las casillas libres (`emptySquares`) para que la comida nunca aparezca encima de la serpiente e incluye un botón para iniciar y reiniciar la partida junto con el aviso de *Game Over*.

---

### 6. `mokepon/`

Un juego web inspirado en los combates clásicos de Pokémon. Permite elegir entre tres criaturas (Capipepo, Hipodoge y Ratigueya), recorrer un mapa en un elemento `<canvas>` (`mokemap.png`) mediante controles direccionales y enfrentarse a un rival seleccionando distintos ataques elementales.

Este proyecto marcó un paso importante en complejidad visual y estructural: incorpora tarjetas dinámicas, estilos adaptables a pantallas pequeñas mediante `@media` queries, tipografías personalizadas (`Fredoka` y `Poppins`) y una configuración inicial de `package.json` con Node.js para empezar a explorar entornos fuera del navegador.

---

### 7. `PROGRAMAR_2_MOKEPON/`

La evolución cliente-servidor del proyecto `mokepon`. En esta versión el juego deja de depender únicamente del navegador e integra un servidor backend construido con **Node.js, Express y `cors`** ejecutándose en el puerto `8080`.

Entre sus principales aportes frente a la primera versión se encuentran:

* Gestión de jugadores, posiciones en el mapa y selección de ataques mediante endpoints REST (`/unirse`, `/mokepon/:jugadorId`, `/mokepon/:jugadorId/posicion` y `/mokepon/:jugadorId/ataques`).
* Soporte de controles táctiles (`ontouchstart` y `ontouchend`) para facilitar el movimiento desde dispositivos móviles.
* Incorporación de íconos específicos de cada mascota para su representación dentro del mapa y entrega de archivos estáticos desde la carpeta `public`.

---

## Estructura del repositorio

```text
codigo-basico/
├── Cifrado César/
├── Cronometro/
├── Juego de la serpiente/
├── mokepon/
├── Paginas/
├── Piedrapapeltijera/
└── PROGRAMAR_2_MOKEPON/
```

---

## Cómo probar los proyectos

### Proyectos de navegador (HTML, CSS y JavaScript)

1. Clona o descarga este repositorio:
   ```bash
   git clone [https://github.com/TU_USUARIO/codigo-basico.git](https://github.com/TU_USUARIO/codigo-basico.git)
   ```
2. Entra a la carpeta del proyecto que quieras explorar.
3. Abre el archivo HTML principal directamente en tu navegador web.

### `PROGRAMAR_2_MOKEPON/` (con servidor Node.js)

1. Entra a la carpeta `PROGRAMAR_2_MOKEPON/`.
2. Instala las dependencias necesarias:
   ```bash
   npm install
   ```
3. Inicia el servidor:
   ```bash
   node index.js
   ```
4. Abre `http://localhost:8080` en tu navegador web.
