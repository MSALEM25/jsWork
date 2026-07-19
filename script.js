async function getData() {
    const apiUrl = "https://www.omdbapi.com/?s=batman&apikey=8f8f8a41";

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        const container = document.getElementById("movie-container");

        container.innerHTML = "";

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

getData();