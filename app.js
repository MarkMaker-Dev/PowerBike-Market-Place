// ==============================
// GLOBAL VARIABLES
// ==============================

    let prodArray = [];

    const prodName = document.getElementById("prodName");
    const prodPrice = document.getElementById("prodPrice");
    const prodQuantity = document.getElementById("prodQuantity");
    const prodImage = document.getElementById("prodImage");
    const searchInp = document.getElementById("searchInp");
    const result = document.getElementById("result");
    const productCount = document.getElementById("productCount");
    const cartResult = document.getElementById("cartResult");
    const cartTotal = document.getElementById("cartTotal");
    const cartCount = document.getElementById("cartCount");

    function saveToLocal() {

        localStorage.setItem(
            "products",
            JSON.stringify(prodArray)
        );

    }

    function getFromLocal() {

        const data = localStorage.getItem("products");

        if (data) {

            prodArray = JSON.parse(data);

        }

        displayProducts();

        displayCart();

    }

    function submitProduct() {

        if (
            !prodName.value.trim() ||
            !prodPrice.value.trim() ||
            !prodQuantity.value.trim() ||
            !prodImage.value.trim()

        ) {
            alert("Please complete all fields.");
            return;

        }

        const product = {
            prodName: prodName.value,
            prodPrice: Number(prodPrice.value),
            prodQuantity: Number(prodQuantity.value),
            prodImage: prodImage.value,
            // cartAdded: false,
            cartQuantity: 0
        };

        prodArray.push(product);
        saveToLocal();
        displayProducts();
        displayCart();
        clearInputs();

    }

    function clearInputs(){
        prodName.value="";
        prodPrice.value="";
        prodQuantity.value="";
        prodImage.value="";
    }

    function displayProducts(filteredProducts = prodArray) {

        result.innerHTML = "";

        productCount.textContent = filteredProducts.length;

        if (filteredProducts.length === 0) {

            result.innerHTML = `

                <div class="col-12">

                    <div class="text-center py-5">

                        <i class="bi bi-bicycle" style="font-size:80px;color:#94A3B8;"></i>

                        <h3 class="mt-3">No Motorcycles Found</h3>

                        <p class="text-secondary">

                            Add your first motorcycle to begin.

                        </p>

                    </div>

                </div>

            `;

        return;}

        filteredProducts.forEach((bike, index) => {
            result.innerHTML += `
                <div class="bike-card">

                    <div class="favorite">
                        <i class="bi bi-heart"></i>
                    </div>

                    <div class="bike-image">
                        <img src="${bike.prodImage}" alt="${bike.prodName}">
                    </div>

                    <div class="bike-body">
                        <h3 class="bike-name">
                            ${bike.prodName}
                        </h3>

                        <div class="bike-price">
                            ₦${Number(bike.prodPrice).toLocaleString()}
                        </div>

                        <div class="card-buttons">
                            <button
                                class="icon-btn"
                                onclick="editItem(${index})">
                                <i class="bi bi-pencil"></i>
                            </button>

                            <button
                                class="icon-btn"
                                onclick="deleteItem(${index})">

                                <i class="bi bi-trash"></i>

                            </button>

                            <button
                                class="cart-btn"
                                style="background:${bike.cartQuantity > 0 ? '#16A34A' : '#0F172A'}"

                                onclick="toggleCart(${index})">

                                ${
                                    bike.cartQuantity > 0
                                    ? `<i class="bi bi-cart-check"></i> ${bike.cartQuantity} In Cart`
                                    : '<i class="bi bi-cart-plus"></i> Add to Cart'
                                }

                            </button>

                        </div>

                    </div>

                </div>

            `;

        });

    }

    function displayCart() {

        cartResult.innerHTML = "";

        const cartItems = prodArray.filter(bike => bike.cartQuantity > 0);

        if (cartItems.length === 0) {

            cartResult.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-cart-x" style="font-size:70px;color:#CBD5E1;"></i>
                    <h4 class="mt-3">Your cart is empty</h4>
                    <p class="text-secondary">Add motorcycles to your cart.</p>
                </div>
            `;

            document.getElementById("cartTotal").innerText = "₦0";
            document.getElementById("cartCount").innerText = "0";

            return;
        }

        let total = 0;
        let totalItems = 0;

        cartItems.forEach((bike, index) => {

            const subTotal = bike.prodPrice * bike.cartQuantity;

            total += subTotal;

            totalItems += bike.cartQuantity;

            cartResult.innerHTML += `

            <div class="cart-item">

                <img src="${bike.prodImage}" class="cart-img">

                <div class="flex-grow-1">

                    <h6 class="mb-1 fw-bold">${bike.prodName}</h6>

                    <div class="text-primary fw-bold">
                        ₦${bike.prodPrice.toLocaleString()}
                    </div>

                    <div class="d-flex align-items-center gap-2 my-2">

                        <button
                            class="qty-btn"
                            onclick="decreaseQuantity('${bike.prodName}')">

                            <i class="bi bi-dash-lg"></i>

                        </button>

                        <span class="fw-bold">
                            ${bike.cartQuantity}
                        </span>

                        <button
                            class="qty-btn"
                            onclick="increaseQuantity('${bike.prodName}')">

                            <i class="bi bi-plus-lg"></i>

                        </button>

                    </div>

                    <small class="text-secondary">

                        Subtotal:
                        ₦${subTotal.toLocaleString()}

                    </small>

                    <div>

                        <button
                            class="btn btn-sm btn-danger mt-2"
                            onclick="removeItem('${bike.prodName}')">

                            Remove

                        </button>

                    </div>

                </div>

            </div>

            <hr>

            `;

        });

        cartTotal.innerText = "₦" + total.toLocaleString();
        cartCount.innerText = totalItems;

    }

    function deleteItem(index){

        if(!confirm("Delete this motorcycle?")) return;

        prodArray.splice(index,1);

        saveToLocal();

        displayProducts();

        displayCart();

    }

    function editItem(index){

        const bike = prodArray[index];
        const name = prompt("Motorcycle Name", bike.prodName);

        if(name === null) return;

        const price = prompt("Price", bike.prodPrice);

        if(price === null) return;

        const quantity = prompt("Quantity", bike.prodQuantity);

        if(quantity === null) return;

        const image = prompt("Image URL", bike.prodImage);

        if(image === null) return;

        bike.prodName = name;

        bike.prodPrice = Number(price);

        bike.prodQuantity = Number(quantity);

        bike.prodImage = image;

        saveToLocal();

        displayProducts();

        displayCart();

    }
    function toggleCart(index){

        if(prodArray[index].cartQuantity < prodArray[index].prodQuantity){

            prodArray[index].cartQuantity++;

        }

        saveToLocal();

        displayProducts();

        displayCart();

    }

    function searchItems(){

        const keyword = searchInp.value.trim().toLowerCase();

        const filtered = prodArray.filter(bike=>{

            return (

                bike.prodName.toLowerCase().includes(keyword)

                ||

                bike.prodPrice.toString().includes(keyword)

            );

        });

        displayProducts(filtered);

    }

    
    function increaseQuantity(name){

        const bike = prodArray.find(item => item.prodName === name);

        if(!bike) return;

        if(bike.cartQuantity < bike.prodQuantity){

            bike.cartQuantity++;

        }else{

            alert("Maximum quantity reached.");

        }

        saveToLocal();

        displayProducts();

        displayCart();

    }

    function decreaseQuantity(name){

        const bike = prodArray.find(item => item.prodName === name);

        if(!bike) return;

        bike.cartQuantity--;

        if(bike.cartQuantity < 0){

            bike.cartQuantity = 0;

        }

        saveToLocal();

        displayProducts();

        displayCart();

    }

    function removeItem(name){

        const bike = prodArray.find(item => item.prodName === name);

        if(!bike) return;

        bike.cartQuantity = 0;

        saveToLocal();

        displayProducts();

        displayCart();

    }