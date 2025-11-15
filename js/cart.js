document.addEventListener("DOMContentLoaded", () => { 

    function prepareWrapperDiveForCartItem(product, productQuantityMapping){
        const orderDetailProduct  = document.createElement('div')
        orderDetailProduct.classList.add("order-detail-product","ps-5", "d-flex", "flex-row")

        const orderDetailProductImage = document.createElement('div');
        orderDetailProductImage.classList.add("order-detail-product-image", "d-flex");
        const Image = document.createElement("img");
        Image.src = product.image ;
        orderDetailProductImage.appendChild(Image);

        const  orderDetailsProductData = document.createElement('div');
        orderDetailsProductData.classList.add("order-details-product-data", "d-flex", "flex-column", "justify-content-center");
        const Name = document.createElement("div")
        const Price = document.createElement('div');
        orderDetailsProductData.appendChild(Name);
        orderDetailsProductData.appendChild(Price);

        Name.textContent = product.title    ;
        Price.textContent = product.price;

        const  orderDetailsProductAction = document.createElement('div');
        orderDetailsProductAction.classList.add( "order-details-product-action", "d-flex", "flex-column")
        const  orderDetailsProductQuantity = document.createElement('div');
        orderDetailsProductQuantity.classList.add( "order-details-product-quantity");
        const quantityLabel = document.createElement('div');
        quantityLabel.textContent = "Quantity";
        quantityLabel.classList.add("fw-bold");
        const formGroup = document.createElement('div');
        formGroup.classList.add("form-group");

        const Select = document.createElement("select")
        Select.classList.add("form-select");
        for(let i=1; i<=10; i++){
            const option = document.createElement("option");
            option.textContent = i;
            option.value = i;

            if(i == productQuantityMapping[product.id]){
                option.selected = true;
            }
            Select.appendChild(option);
        }
        formGroup.appendChild(Select);
        orderDetailsProductQuantity.appendChild(quantityLabel)
        orderDetailsProductQuantity.appendChild(formGroup)
        orderDetailsProductAction.appendChild(orderDetailsProductQuantity)

        const remove = document.createElement("button")
        remove.classList.add("order-detail-product-remove", "btn", "btn-danger")
        remove.textContent = 'remove'
        orderDetailsProductAction.appendChild(remove)

        orderDetailProduct.appendChild(orderDetailProductImage)
        orderDetailProduct.appendChild(orderDetailsProductData)
        orderDetailProduct.appendChild(orderDetailsProductAction)

        const Hr = document.createElement("hr")
        const orderDetail = document.getElementById("orderDetail")
        orderDetail.appendChild(orderDetailProduct);
        orderDetail.appendChild(Hr)
        

        const cartWrapper = document.getElementById("cart-wrapper");
        cartWrapper.classList.add("cart-wrapper", "d-flex", "flex-row")
        const priceDetail = document.getElementById("price-detail");
        priceDetail.classList.add("price-detail", "d-flex", "flex-column")

        cartWrapper.appendChild(orderDetail);
        cartWrapper.appendChild(priceDetail);


    }


    async function populateCart() {
        const cart = await fetchCartId(1);
        const cartProducts = cart.products;
        console.log(cartProducts);
        const productQuantityMapping = {};
        const cartProductDownloadedPromises = cartProducts.map(product =>{
            productQuantityMapping[product.productId] = product.quantity;
            return fetchProductId(product.productId)
        })
        const products = await Promise.all(cartProductDownloadedPromises);
        let totalPrice = 0
        products.forEach(product => {
            prepareWrapperDiveForCartItem(product, productQuantityMapping);
            totalPrice += product.price *productQuantityMapping[product.id];
        });
        document.getElementById("total-price").textContent = totalPrice;
        document.getElementById("net-price").textContent = totalPrice - 10; 
        removeLoader();
    }
    populateCart();
});