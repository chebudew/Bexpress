import { productGroups } from "./products.js";
import { deliveryOption } from "./delivery-option.js";


	export let cart = JSON.parse(localStorage.getItem('cart')) || [
    {
      productId : "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity:1,
      deliveryOptionId: '1'
    }
];


export function addToCart(productId, quantity) {


 let foundProduct;
      productGroups.some(group => {
        foundProduct = group.items.find(product => product.id == productId);
        return foundProduct;
      });

      if (foundProduct) {
        let matchingItem;
        cart.forEach((cartItem) => {
          if (cartItem.productId === productId) {
            matchingItem = cartItem;
          }
        });
        if (matchingItem) {
          matchingItem.quantity += quantity;
        } else {
          cart.push({
            productId: productId,
            quantity: quantity,
            name: foundProduct.name,
            image: foundProduct.image,
            priceCents: foundProduct.priceCents,
            deliveryOptionId: '1'
          });
        }
      } else {
        console.log('Product not found');
      }
      
  setToLocalStorage();
}		

export function setToLocalStorage() {
   localStorage.setItem('cart', JSON.stringify(cart));
}

 export  function removeFromCart(productId) {
  
       cart = cart.filter(cartItem => cartItem.productId  !== productId);


    setToLocalStorage();
};
															

export function updateDeliveryDate(productId, deliveryOptionId) {
     let matchingItem;

    cart.forEach((cartItem)=>{
    if (productId === cartItem.productId || cartItem.id) {
        matchingItem = cartItem;
    }
    });
    matchingItem.deliveryOptionId = deliveryOptionId;
     setToLocalStorage();
}