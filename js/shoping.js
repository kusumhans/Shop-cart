console.log("index js is loaded");

async function fetchCategories() {
    const response = await fetch('https://fakestoreapi.com/products/categories')
    const data = await response.json();
    return data;
}

async function populateCategories() {
    const categories = await fetchCategories();
    const loaderBackdrop = document.getElementById("loader-backdrop")
    loaderBackdrop.style.display = 'none';
    const categoryList = document.getElementById("categoryList")
    categories.forEach(category => {
        const categoryHolder = document.createElement("div");
        const categoryLink = document.createElement("a");
        categoryLink.href = `product-list.html?category=${category}`// first url is written and then query params is written here category is query params in query params there is symbols in categories then %20 or something is writen in http addtess 
        //ex :-men's clothing here men's apposetrophy is used the url encoded charater are used 
        //http://127.0.0.1:5500/shop-cart/product-list.html?category=men%27s%20clothing
        // %=%25,%25
        //&=%26,%26
        //'=%27,%27.
        categoryLink.textContent = category;
        categoryHolder.classList.add("category-item", "d-flex","flex-row", "justify-content-center", "align-item-center");
        categoryHolder.appendChild(categoryLink);
        categoryList.appendChild(categoryHolder);
    });
}
populateCategories();