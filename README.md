# Blog de Cine y Series

Este proyecto es un **blog interactivo de películas y series** desarrollado usando **HTML, CSS y JavaScript**. Permite a los usuarios explorar información de 15 películas y 15 series, buscar títulos, ver detalles de cada elemento y alternar entre **modo oscuro y claro**.


## 📌 Funcionalidades principales

1. **Visualización de tarjetas**  
   Cada película o serie se muestra como una tarjeta con:
   - Imagen de portada
   - Título
   - Año de estreno

2. **Detalles desplegables**  
   Al hacer clic en cualquier tarjeta, se despliega una sección con información adicional:
   - Género  
   - Duración  
   - Director  
   - Calificación

3. **Filtro de búsqueda**  
   - El usuario puede buscar por título usando el buscador.  
   - Si no se encuentra la película o serie, se muestra un mensaje:  
     ❌ No se encontró ninguna película o serie

4. **Modo oscuro / claro**  
   - Botón en la esquina superior derecha que permite alternar entre **modo oscuro (🌙)** y **modo claro (☀️)**.  
   - Cambia colores de fondo, texto y tarjetas de manera consistente.  

5. **Animaciones**  
   - Las tarjetas aparecen con un efecto de **fade-in** al cargar la página.  
   - Los detalles desplegables tienen animación suave al expandirse.  
   - El mensaje de “no encontrado” también tiene un **fade-in/fade-out**.

6. **Responsive Design**  
   - El layout se adapta a **móviles, tablets y escritorio** usando `flex` y `media queries`.  


## 🛠️ Tecnologías utilizadas

- HTML5  
- CSS3  
- JavaScript  


## 📷 Capturas de pantalla


- Página inicial con tarjetas de películas y series  
- Tarjeta desplegada con detalles  
- Modo oscuro  
- Mensaje de “no encontrado”  

Ejemplo:

![Pagina principal](img/Capturas/PaginaPrincipal.png)  
![Detalles de pelicula o serie](img/Capturas/Detalles.png)
![Boton de modo oscuro](img/Capturas/ModoOscuro.png)
![Busqueda fallida](img/Capturas/BusquedaFallida.png)


## 🎥 Video de demostración


[Video de la pagina](https://youtu.be/nCw3puWNzbo)


## ⚡ Uso

1. Abrir `index.html` en un navegador moderno.  
2. Navegar entre películas y series con los botones.  
3. Buscar títulos usando la barra de búsqueda.  
4. Hacer clic en cualquier tarjeta para ver detalles.  
5. Alternar entre **modo oscuro y claro** con el botón de la esquina superior derecha.

## 📂 Estructura del proyecto

/TareaLibre1
│
├── index.html
├── style.css
├── script.js
├── img/
│   ├── peliculas/
│   └── series/
└── README.md

## Notas
- El proyecto es totalmente **front-end**, no requiere base de datos ni servidor.  
- Puedes agregar nuevas películas o series editando los arrays `peliculas` y `series` en `script.js`.