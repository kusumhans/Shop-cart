document.addEventListener("DOMContentLoaded", async() => { 
    async function populateProduct() {
        const queryParams = getQueryParams();
        if(queryParams['id']){
            const ProductId = queryParams['id'];
            const product = await fetchProductId(ProductId);
            const productName = document.getElementById('product-name')
            const productPrice = document.getElementById('product-price')            
            const productDescription = document.getElementById('product-description-data')
            const productImg = document.getElementById('product-img')

            productName.textContent = product.title;
            productPrice.textContent = product.price;
            productDescription.textContent = product.description;
            productImg.src = product.image;
            removeLoader();


        }
    }
    populateProduct();
});