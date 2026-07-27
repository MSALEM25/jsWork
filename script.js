async function getData() {
    const apiUrl = "https://www.omdbapi.com/?s=batman&apikey=8f8f8a41";

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        renderMovies(data);

    } catch (error) {
        console.error(error);
    }
}

getData();


/**
 * Search API to retrieve array of movies
 * 
 * @param {String} searchQuery 
 * @returns 
 */
function getMovies(searchQuery) {   
    // Step 1: Construct the API URL with the search query
    const apiUrl = `https://www.omdbapi.com/?s=${searchQuery}&apikey=8f8f8a41`;

    // Step 2: Fetch data from the API
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            // Step 3: Extract the movies array from the response
            renderMovies(data);
        })

}

function renderMovies(moviesArray) {
    // Step 1: Reset the movies list
    resetMoviesList();

    // Step 2: Loop through the movies array and create HTML elements for each movie
    // Create UI
        
            const container = document.querySelector(".movie-container");
            moviesArray.Search.forEach(movie => {
            const cardList = document.createElement("div")
            cardList.className ="col-lg-3 col-md-4"
            const card = document.createElement("div")
            card.className = "card h-100";
            cardList.appendChild(card)
    
            const cardImg = document.createElement("img");
            cardImg.src = `${movie.Poster}`
            cardImg.className = "card-img-top ";
            card.appendChild(cardImg);
            const cardTitle = document.createElement("h5");
            cardTitle.className = "card-title";
            cardTitle.textContent = `${movie.Title}`
            card.appendChild(cardTitle);
            const cardText = document.createElement("p")
            cardText.className = "card-text"
            cardText.textContent = `${movie.Year}`
            card.appendChild(cardText);
            container.appendChild(cardList);
        });
    
}

const searchField = document.querySelector("#search-field");
 const defualtSearch = document.querySelector(".defaultSearch");
        const searchingMovies = document.querySelector(".searchingMovies");
        searchingMovies.style.display = "none";
searchField.addEventListener('keyup', (e) => {
    // Step 1: Get the search query from the input field
    // let searchQuery = e.target.value;
    // console.log(searchQuery);
    // Step 2: Validate the search query length
        const searchQuery = e.target.value.trim();
       searchingMovies.innerHTML = `Searching for movies "${searchQuery}"`;
   
    if(searchQuery.length >= 2) {
        getMovies(searchQuery);
        defualtSearch.style.display = "none";
        searchingMovies.style.display = "block";

        // alert("Search for movies with more than 3 characters");
        // Step 3: Call the getMovies function with the search query
        // getMovies(searchQuery);
    }
    else if(searchQuery.length === 0) {
        // resetMoviesList();
        getMovies('batman');
        defualtSearch.style.display = "block";
        searchingMovies.style.display = "none";

    }

    
})

function resetMoviesList() {
    const moviesContainer = document.querySelector(".movie-container");
    moviesContainer.innerHTML = "";
}


// getMovies >> renderMovies >> resetMoviesList >> ....

function isLoading() {

}

// Initialize the app by fetching movies with a default search query
function init() {
    
    getMovies('superman');
}