async function getData(search = "batman") {
    const apiUrl = `https://www.omdbapi.com/?s=${encodeURIComponent(search)}&apikey=8f8f8a41`;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        const container = document.getElementById("movie-container");
        container.innerHTML = "";

        if (data.Response === "False") {
            container.innerHTML = `
                <div class="col-12 text-center">
                    <h3>${data.Error}</h3>
                </div>
            `;
            return;
        }

        data.Search.forEach(movie => {
            container.innerHTML += `
                <div class="col-lg-3 col-md-4 col-sm-6">
                    <div class="card h-100">
                        <img src="${movie.Poster}" class="card-img-top" alt="${movie.Title}">
                        <div class="card-body">
                            <h5 class="card-title">${movie.Title}</h5>
                            <p class="card-text">${movie.Year}</p>
                        </div>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.error(error);
    }
}

// Load Batman movies by default
getData();

// Search button
document.getElementById("searchBtn").addEventListener("click", () => {
    const searchText = document.getElementById("searchInput").value.trim();

    if (searchText) {
        getData(searchText);
    }
});

// Search when Enter is pressed
document.getElementById("searchInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const searchText = e.target.value.trim();

        if (searchText) {
            getData(searchText);
        }
    }
});