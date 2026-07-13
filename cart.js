// ===============================
// BrightWorld Cart System
// ===============================


let cart = JSON.parse(localStorage.getItem("cart")) || [];


// Page load par count show
document.addEventListener("DOMContentLoaded",()=>{

    updateCartCount();


    document.querySelectorAll(".add-to-cart").forEach(button=>{

        button.addEventListener("click",()=>{


            let card = button.closest(".card");


            let product = {

                id: Date.now(),

                name: card.querySelector(".card-title").innerText,

                price: card.querySelector(".price-tag").innerText,

                image: card.querySelector("img").src

            };


            cart.push(product);


            saveCart();


            updateCartCount();


            showPopup(product);


        });

    });


});



// Save cart

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

}



// Count Update

function updateCartCount(){

    let count=document.getElementById("cart-count");


    if(count){

        count.innerText=cart.length;

    }

}



// Popup

function showPopup(product){


let popup=document.createElement("div");

popup.className="cart-popup";


popup.innerHTML=`

<img src="${product.image}">

<div>

<h3>Added To Cart ✓</h3>

<p>${product.name}</p>

<strong>${product.price}</strong>

</div>

<a href="cart.html">View Cart</a>

`;



document.body.appendChild(popup);



setTimeout(()=>{

popup.classList.add("active");

},100);



setTimeout(()=>{

popup.classList.remove("active");

setTimeout(()=>popup.remove(),500);

},4000);


}



// Remove Item

function removeCartItem(id){


cart=cart.filter(item=>item.id!=id);


saveCart();


updateCartCount();


if(typeof loadCart==="function"){

loadCart();

}


}



// Clear Cart

function clearCart(){

cart=[];

saveCart();

updateCartCount();


if(typeof loadCart==="function"){

loadCart();

}

}



// Open Cart

function openCart(e){

e.preventDefault();

window.location.href="cart.html";

}
