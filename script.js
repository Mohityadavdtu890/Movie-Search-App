const apiKey = "180e55c6";

const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");

const movieCard = document.getElementById("movieCard");

const poster = document.getElementById("poster");
const title = document.getElementById("title");
const rating = document.getElementById("rating");
const year = document.getElementById("year");
const genre = document.getElementById("genre");
const director = document.getElementById("director");
const runtime = document.getElementById("runtime");
const plot = document.getElementById("plot");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const favBtn = document.getElementById("favBtn");
const favoriteList = document.getElementById("favoriteList");

let currentMovie = null;

function loadFavorites() {
    favoriteList.innerHTML = "";

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favorites.forEach(movie => {
        const card = document.createElement("div");
        card.className = "favorite-card";

        card.innerHTML = `
            <img src="${movie.poster}" alt="">
            <h3>${movie.title}</h3>
        `;

        favoriteList.appendChild(card);
    });
}

async function searchMovie() {

    const movie = movieInput.value.trim();

    if(movie === "") return;

    loading.classList.remove("hidden");
    error.classList.add("hidden");
    movieCard.classList.add("hidden");

    try{

        const response = await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`);

        const data = await response.json();

        loading.classList.add("hidden");

        if(data.Response === "False"){
            error.classList.remove("hidden");
            return;
        }

        currentMovie = {
            title: data.Title,
            poster: data.Poster
        };

        poster.src = data.Poster;
        title.textContent = data.Title;
        rating.textContent = data.imdbRating;
        year.textContent = data.Year;
        genre.textContent = data.Genre;
        director.textContent = data.Director;
        runtime.textContent = data.Runtime;
        plot.textContent = data.Plot;

        movieCard.classList.remove("hidden");

    }catch(err){
        loading.classList.add("hidden");
        error.classList.remove("hidden");
    }
}

favBtn.addEventListener("click", ()=>{

    if(!currentMovie) return;

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.some(movie => movie.title === currentMovie.title);

    if(!exists){
        favorites.push(currentMovie);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        loadFavorites();
        alert("Added to Favorites!");
    }
});

searchBtn.addEventListener("click", searchMovie);

movieInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        searchMovie();
    }
});

loadFavorites();