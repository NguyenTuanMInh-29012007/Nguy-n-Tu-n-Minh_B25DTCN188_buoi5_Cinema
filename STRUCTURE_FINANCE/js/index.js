let listMovie = JSON.parse(localStorage.getItem("movies")) || [];

//Poster
let posterPage = document.getElementById("img-poster-page");
let h1Title = document.getElementById("h1-title-page");
let pContent = document.getElementById("p-content");


let trendingFilm = listMovie.filter(film => film.status === 1);
let randomFilm;
if(trendingFilm.length > 0){
    let randomIndex = Math.floor(Math.random() * trendingFilm.length);
    randomFilm = trendingFilm[randomIndex];

    posterPage.src = randomFilm.posterUrl;
    h1Title.innerText = randomFilm.title;
    pContent.innerText = randomFilm.description;
}


//------Danh sach------
let listItem = document.querySelector(".list-item");
let btnSeeAll = document.getElementById("btnSeeAll");

let moviesForList = listMovie.filter(film => film.id !== randomFilm.id);

let isFullList = false;

//renderList
let renderList = () => {
    if(Array.isArray(moviesForList)){
        let html = "";

        let listToRender = isFullList ? moviesForList : moviesForList.slice(0, 4);

        listToRender.forEach((element, index) => {
            html += `
                <div class="item">
                    <img class="img-item" src="${element.posterUrl}">
                    <div class="box-item">
                        <h3 class="h3-item">${element.title}</h3>   
                        <div class="content-item">
                            <img class="img-clock" src="/assets/icons/oclock.png">
                            <span class="time-item">${element.duration} phút</span>
                            <img src="/assets/icons/•.png">
                            <span class="content">${element.genres}</span>
                        </div>
                        <button class="buy-tickets">Mua Vé</button>
                    </div>                 
                </div>
            `;
        });
        listItem.innerHTML = html;
    }
}



if(moviesForList.length <= 4){
    btnSeeAll.style.display = "none";
}


btnSeeAll.addEventListener("click", (e) => {
    e.preventDefault();
    isFullList = true;
    renderList();

    btnSeeAll.style.display = "none";
})

renderList();