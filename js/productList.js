console.log("index is loaded");

document.addEventListener("DOMContentLoaded", async() => { 
    async function fetchProduct() {
        const response = await axios.get("https://fakestoreapi.com/products");
        console.log(response.data);
        return response.data;
    }

    async function fetchProdutByCategory(category){
         const response = await axios.get(`https://fakestoreapi.com/products/category/${category}`);
        console.log(response.data);
        return response.data;
    }

    async function fetchCategories() {
        const response = await fetch('https://fakestoreapi.com/products/categories')
        const data = await response.json();
        return data;
    }


     const downloadedProducts = await fetchProduct();
    async function populateProduct(flag, customProducts) {
        let products = customProducts;
        const queryParamsObject = getQueryParams();
        if(flag == false){
           if(queryParamsObject['category']){
            products = await fetchProdutByCategory(queryParamsObject['category']);
           }else{
               products = await fetchProduct();
           }
        }

            const productList = document.getElementById("productlist");

        products.forEach(product => {
            const productItem = document.createElement("a");
            productItem.target = "_blank";
            productItem.href = `product-detail.html?id=${product.id}`;
            productItem.classList.add("product-item", "text-decoration-none", "d-inline-block");

            const productImage = document.createElement("div");
            const productName = document.createElement("div");
            const productPrice = document.createElement("div");

            productImage.classList.add("product-image");
            productName.classList.add("product-name", "text-center");
            productPrice.classList.add("product-price", "text-center");

            productName.textContent = product.title.substring(0, 12)+ "...";//string substring method is used to minimize the size of string in the browser to raad about it just google string substring method.
            productPrice.textContent = `$ ${product.price}`;

            const ImageInsideProductImage = document.createElement("img");
            ImageInsideProductImage.src = product.image;

            productList.appendChild(productItem)
            productItem.appendChild(productImage);            
            productItem.appendChild(productName);
            productItem.appendChild(productPrice);       
            productImage.appendChild(ImageInsideProductImage);
        });
    }

    async function populateCategories() {
         const categories = await fetchCategories();
         const categoryList = document.getElementById("category")
         categories.forEach(category => {
            const categoryLink = document.createElement("a");
         categoryLink.classList.add("d-flex",  "text-decoration-none");
         categoryLink.textContent = category;
         categoryLink.href = `product-list.html?category=${category}`;
         categoryList.appendChild(categoryLink)
         })
    }

        async function downloadedContentAndPopulate() {
            Promise.all([populateProduct(false),populateCategories()])
            .then(() => {

                removeLoader();
            })
        }
downloadedContentAndPopulate();
   


const filterSearch = document.getElementById("search");
filterSearch.addEventListener( "click", async () => {
    const productList = document.getElementById("productlist")
    const minPrice = Number(document.getElementById("minprice").value);
    const maxPrice = Number(document.getElementById("maxprice").value);
    const products = downloadedProducts;
    filteredProducts = products.filter(product => product.price >= minPrice && product.price <= maxPrice );
    productList.innerHTML = "";
    populateProduct(true, filteredProducts);

});
    const resetFilter = document.getElementById("clear");
    resetFilter.addEventListener("click", ()=> {
        window.location.reload();
    })
})

/*
https://www.flipkart.com/killer-men-doctor-soft-orthopedic-comfort-lightweight-durable-diabetic-non-slip-slipper-flip-flops/p/itm9217ab48e8b5d?pid=SFFHBV6HGUZF7W97&lid=LSTSFFHBV6HGUZF7W97FSAXCF&marketplace=FLIPKART&store=osp%2Fcil&srno=b_1_5&otracker=browse&fm=organic&iid=en_OyGJg1D_W8oRlZrfa8MF0PGUcDQ9fIRqbpp-YB4LRw4uCSHj4Bwmc_h4C7j0VIcW2mjb7ZkqyZ280uM4XKYLwA%3D%3D&ppt=browse&ppn=browse
// there are three forms to send data in http 1. is URL params 2.query params 3. request body here we explaied all these 
1.URL params :- url params is the place in the given http flipkart/killer-men/p-itm is the url before the question mark alll are url 
2. query params :- after queation mark is the query params 
3. request body:- there are multiple component of http  request. ex - URL , methods, headers, req body here header comtain extra information */ 


