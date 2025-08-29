// Datos de peliculas y series actualizados
const peliculas = [
  {titulo: "Inception", anio: 2010, genero: "Ciencia Ficción", duracion: "148 min", director: "Christopher Nolan", rating: "8.8/10", descripcion: "Un ladrón roba secretos entrando en los sueños.", imagen: "img/peliculas/Inception.jpg"},
  {titulo: "The Dark Knight", anio: 2008, genero: "Acción", duracion: "152 min", director: "Christopher Nolan", rating: "9.0/10", descripcion: "Batman enfrenta al Joker en Gotham.", imagen: "img/peliculas/TheDarkKnight.jpg"},
  {titulo: "Interstellar", anio: 2014, genero: "Ciencia Ficción", duracion: "169 min", director: "Christopher Nolan", rating: "8.6/10", descripcion: "Exploradores viajan a través de un agujero de gusano.", imagen: "img/peliculas/Interstellar.jpg"},
  {titulo: "Avatar", anio: 2009, genero: "Aventura", duracion: "162 min", director: "James Cameron", rating: "7.8/10", descripcion: "Un soldado se une a los Na'vi en Pandora.", imagen: "img/peliculas/Avatar.webp"},
  {titulo: "Titanic", anio: 1997, genero: "Romance", duracion: "195 min", director: "James Cameron", rating: "7.8/10", descripcion: "Una historia de amor en el barco más famoso.", imagen: "img/peliculas/Titanic.jpg"},
  {titulo: "Gladiator", anio: 2000, genero: "Acción", duracion: "155 min", director: "Ridley Scott", rating: "8.5/10", descripcion: "Un general romano busca venganza como gladiador.", imagen: "img/peliculas/Gladiator.jpg"},
  {titulo: "Forrest Gump", anio: 1994, genero: "Drama", duracion: "142 min", director: "Robert Zemeckis", rating: "8.8/10", descripcion: "La vida extraordinaria de un hombre común.", imagen: "img/peliculas/ForrestGump.jpg"},
  {titulo: "The Matrix", anio: 1999, genero: "Ciencia Ficción", duracion: "136 min", director: "Lana y Lilly Wachowski", rating: "8.7/10", descripcion: "Un hacker descubre la verdad del mundo simulado.", imagen: "img/peliculas/TheMatrix.jpg"},
  {titulo: "Avengers: Endgame", anio: 2019, genero: "Acción", duracion: "181 min", director: "Anthony y Joe Russo", rating: "8.4/10", descripcion: "Los Vengadores intentan revertir el chasquido.", imagen: "img/peliculas/AvengersEndgame.jpg"},
  {titulo: "Spider-Man: No Way Home", anio: 2021, genero: "Acción", duracion: "148 min", director: "Jon Watts", rating: "8.3/10", descripcion: "Peter Parker enfrenta el multiverso.", imagen: "img/peliculas/SpiderManNoWayHome.jpg"},
  {titulo: "Joker", anio: 2019, genero: "Drama", duracion: "122 min", director: "Todd Phillips", rating: "8.5/10", descripcion: "El origen del villano más famoso de Gotham.", imagen: "img/peliculas/Joker.jpg"},
  {titulo: "The Lion King", anio: 1994, genero: "Animación", duracion: "88 min", director: "Roger Allers & Rob Minkoff", rating: "8.5/10", descripcion: "La historia de Simba, el futuro rey.", imagen: "img/peliculas/TheLionKing.jpg"},
  {titulo: "Shrek", anio: 2001, genero: "Animación", duracion: "90 min", director: "Andrew Adamson & Vicky Jenson", rating: "7.8/10", descripcion: "Un ogro se embarca en una misión para salvar a una princesa.", imagen: "img/peliculas/Shrek.jpg"},
  {titulo: "Frozen", anio: 2013, genero: "Animación", duracion: "102 min", director: "Chris Buck & Jennifer Lee", rating: "7.4/10", descripcion: "Dos hermanas enfrentan la magia del hielo.", imagen: "img/peliculas/Frozen.jpg"},
  {titulo: "Toy Story", anio: 1995, genero: "Animación", duracion: "81 min", director: "John Lasseter", rating: "8.3/10", descripcion: "Los juguetes cobran vida cuando los humanos no miran.", imagen: "img/peliculas/ToyStory.jpg"},
];

const series = [
  {titulo: "Breaking Bad", anio: 2008, genero: "Drama", duracion: "62 episodios", director: "Vince Gilligan", rating: "9.5/10", descripcion: "Un profesor de química se convierte en narcotraficante.", imagen: "img/series/BreakingBad.jpg"},
  {titulo: "Stranger Things", anio: 2016, genero: "Ciencia Ficción", duracion: "34 episodios", director: "The Duffer Brothers", rating: "8.7/10", descripcion: "Niños enfrentan criaturas de otra dimensión.", imagen: "img/series/StrangerThings.jpg"},
  {titulo: "Game of Thrones", anio: 2011, genero: "Fantasía", duracion: "73 episodios", director: "David Benioff & D.B. Weiss", rating: "9.3/10", descripcion: "Reinos luchan por el Trono de Hierro.", imagen: "img/series/GameOfThrones.jpg"},
  {titulo: "The Office", anio: 2005, genero: "Comedia", duracion: "201 episodios", director: "Greg Daniels", rating: "8.9/10", descripcion: "La vida diaria en una oficina muy peculiar.", imagen: "img/series/TheOffice.jpg"},
  {titulo: "Friends", anio: 1994, genero: "Comedia", duracion: "236 episodios", director: "David Crane & Marta Kauffman", rating: "8.9/10", descripcion: "Seis amigos viven divertidas experiencias en NY.", imagen: "img/series/Friends.jpeg"},
  {titulo: "The Crown", anio: 2016, genero: "Drama", duracion: "60 episodios", director: "Peter Morgan", rating: "8.7/10", descripcion: "La vida de la Reina Isabel II y la monarquía.", imagen: "img/series/TheCrown.jpeg"},
  {titulo: "The Mandalorian", anio: 2019, genero: "Ciencia Ficción", duracion: "16 episodios", director: "Jon Favreau", rating: "8.8/10", descripcion: "Un cazarrecompensas en el universo Star Wars.", imagen: "img/series/Mandalorian.jpg"},
  {titulo: "Loki", anio: 2021, genero: "Ciencia Ficción", duracion: "6 episodios", director: "Michael Waldron", rating: "8.2/10", descripcion: "El dios del engaño enfrenta la TVA y el multiverso.", imagen: "img/series/Loki.jpeg"},
  {titulo: "The Simpsons", anio: 1989, genero: "Animación", duracion: "750+ episodios", director: "Matt Groening", rating: "8.6/10", descripcion: "Las aventuras de la familia amarilla más famosa.", imagen: "img/series/TheSimpson.jpeg"},
  {titulo: "Rick and Morty", anio: 2013, genero: "Animación", duracion: "61 episodios", director: "Justin Roiland & Dan Harmon", rating: "9.2/10", descripcion: "Un científico y su nieto viajan por universos.", imagen: "img/series/RickAndMorty.jpeg"},
  {titulo: "Peaky Blinders", anio: 2013, genero: "Drama", duracion: "36 episodios", director: "Steven Knight", rating: "8.8/10", descripcion: "Una familia de gánsteres en Birmingham.", imagen: "img/series/PeakyBlinders.jpeg"},
  {titulo: "Better Call Saul", anio: 2015, genero: "Drama", duracion: "63 episodios", director: "Vince Gilligan & Peter Gould", rating: "8.7/10", descripcion: "La historia del abogado Saul Goodman.", imagen: "img/series/BetterCallSaul.jpeg"},
  {titulo: "WandaVision", anio: 2021, genero: "Ciencia Ficción", duracion: "9 episodios", director: "Jac Schaeffer", rating: "7.9/10", descripcion: "Wanda y Vision viven en una realidad extraña.", imagen: "img/series/WandaVision.jpeg"},
  {titulo: "Narcos", anio: 2015, genero: "Drama", duracion: "30 episodios", director: "Chris Brancato & Carlo Bernard & Doug Miro", rating: "8.8/10", descripcion: "La historia de Pablo Escobar y el narcotráfico.", imagen: "img/series/Narcos.jpeg"},
  {titulo: "Dark", anio: 2017, genero: "Ciencia Ficción", duracion: "26 episodios", director: "Baran bo Odar & Jantje Friese", rating: "8.8/10", descripcion: "Un pueblo alemán guarda secretos sobre viajes en el tiempo.", imagen: "img/series/Dark.jpeg"},
];

// ---------- Función para mostrar lista ----------
function mostrarLista(tipo) {
    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    let lista = tipo === "peliculas" ? peliculas : series;

    lista.forEach(item => {
        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${item.imagen}" alt="${item.titulo}">
            <div class="card-content">
                <h3>${item.titulo}</h3>
                <p><b>Año:</b> ${item.anio}</p>
            </div>
            <div class="detalles">
                <p><b>Género:</b> ${item.genero}</p>
                <p><b>Duración:</b> ${item.duracion}</p>
                <p><b>Director:</b> ${item.director}</p>
                <p><b>Calificación:</b> ${item.rating}</p>
            </div>
        `;

        const detalles = card.querySelector(".detalles");
        detalles.style.maxHeight = "0px";
        detalles.style.overflow = "hidden";
        detalles.style.transition = "max-height 0.3s ease, padding 0.3s ease";

        card.addEventListener("click", () => {
            if(detalles.style.maxHeight === "0px") {
                detalles.style.maxHeight = detalles.scrollHeight + "px";
                detalles.style.padding = "10px";
            } else {
                detalles.style.maxHeight = "0px";
                detalles.style.padding = "0px 10px";
            }
        });

        contenedor.appendChild(card);
    });

    const todasCards = document.querySelectorAll(".card");
    todasCards.forEach((card, index) => {
        setTimeout(() => card.classList.add("visible"), index * 100);
    });
}

// ---------- Filtro de búsqueda ----------
function filtrar() {
    const texto = document.getElementById("buscador").value.toLowerCase().trim();
    const cards = document.querySelectorAll(".card");
    let encontrado = false;

    cards.forEach(card => {
        const titulo = card.querySelector("h3").innerText.toLowerCase().trim();
        if(titulo.includes(texto)) {
            card.style.display = "";
            encontrado = true;
        } else {
            card.style.display = "none";
        }
    });

    let mensaje = document.getElementById("mensaje-no-encontrado");
    if(!encontrado && texto !== "") {
        if(!mensaje) {
            mensaje = document.createElement("p");
            mensaje.id = "mensaje-no-encontrado";
            mensaje.textContent = "❌ No se encontró ninguna película o serie";
            document.getElementById("contenedor").appendChild(mensaje);
        }
        mensaje.classList.add("visible"); // fade-in
    } else {
        if(mensaje) {
            mensaje.classList.remove("visible"); // fade-out
            setTimeout(() => mensaje.remove(), 500);
        }
    }

    const todasCards = document.querySelectorAll(".card");
    todasCards.forEach((card, index) => {
        setTimeout(() => card.classList.add("visible"), index * 100);
    });
}

// ---------- Botón de modo oscuro/claro ----------
const botonModo = document.getElementById("modo");

botonModo.addEventListener("click", () => {
    document.body.classList.toggle("claro");

    if(document.body.classList.contains("claro")) {
        botonModo.textContent = "☀️"; // sol = modo claro
    } else {
        botonModo.textContent = "🌙"; // luna = modo oscuro
    }
});

// ---------- Mostrar películas al inicio ----------
mostrarLista("peliculas");