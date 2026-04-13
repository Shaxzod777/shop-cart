const API = "https://68316bb86205ab0d6c3c3acd.mockapi.io"
const grid = document.querySelector(".grid")

//1. Создаем главную функцию для запуска
async function start() {
    const resProducts = await fetch(API + "/products")
    const products = await resProducts.json()

    const resFavorites = await fetch(API + "/favorites")
    const favorites = await resFavorites.json()

    products.forEach(item => {
        const card = createCard(item, favorites)
        grid.appendChild(card)
    });
}


function createCard(item, favorites) {
    const div = document.createElement("div")
    div.classList.add("card")

    const isFavorite = favorites.some(f => f.title === item.title)

    div.innerHTML = `
        <div class="card-image">
          <img src="${item.image}" alt="">
        </div>
  
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>
            ${item.description}
          </p>
  
          <div class="card-info">
            <span>$ ${item.price}</span>
            <span>★ ${item.rating.rate}</span>
            <span>◻️ ${item.rating.count}</span>
          </div>
  
          <button class="fav ${isFavorite ? "added": ""}">
             ${isFavorite ? "Добавлено": "В избранное"}
          </button>
    `

    const btn = div.querySelector(".fav");
    btn.onclick = () => addToFavorites(item, btn)

    return div
}

//Логика добавление удаления
function addToFavorites(item, btn) {

    fetch(API + "/favorites")
        .then(res => res.json())
        .then(favorites => {

            let isFavorite = favorites.find(fav => fav.title === item.title)

            if (isFavorite) {
                fetch(API + "/favorites/" + isFavorite.id, {
                    method: 'DELETE',
                }).then(res => {
                    btn.textContent = "В избранное"
                    btn.classList.remove("added")
                });
                
                
            } else {
                fetch(API + "/favorites", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json", // Required for the server to parse JSON
                    },
                    body: JSON.stringify(item), // Convert JS object to JSON string
                }).then(res => {
                    btn.textContent = "Добавлено"
                    btn.classList.add("added")
                });
                
            }



        })

}

start()