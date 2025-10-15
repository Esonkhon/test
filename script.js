let cntfluid = document.querySelector(".container-fluid")
let cnt = document.querySelector(".container")
let mainChoose = document.querySelector(".mainChoose")
let mainUl = document.querySelector(".mainUl")
let button = document.querySelector(".button")
let header = document.querySelector(".header")
let back = document.querySelector(".back")







function mainPage(){
    mainChoose.textContent = "Какой жанр Вы хотите посмотреть:"
                        
    fetch("data.json")
    .then(response => response.json())
    .then(json => {
        json.genres.forEach(element => {
            let li = document.createElement("li")
            li.textContent = element
            mainUl.appendChild(li)
            li.addEventListener("click", () => showMovies(element, json.movies[element]));
        })
    }).catch(error => console.error("Ошибка", error))
}

mainPage()

function showMovies(genre, movies) {
    mainUl.innerHTML = ""
    mainChoose.textContent = `Фильм в жанре ${genre}`

    movies.forEach(movie => {
        let li = document.createElement("li");

        let img = document.createElement("img")
        img.src = movie.image
        img.alt = movie.title

        let title = document.createElement("h3")
        title.textContent = movie.title

        li.appendChild(img)
        li.appendChild(title)
        mainUl.appendChild(li)
    })
}

button.addEventListener("click", () => {
    header.classList.toggle("header-dark")
    button.classList.toggle("button-dark")
    cnt.classList.toggle("container-dark")
})