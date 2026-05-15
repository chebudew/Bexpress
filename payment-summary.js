import {cart} from './cart.js'
import { productGroups } from './products.js';
import {pickDeliveryOption} from './delivery-option.js'

       
export function renderPayementSummary(){
     let productPriceCents = 0
     let shippingPriceCents = 0
      let foundProduct;
           const allProducts = productGroups.flatMap(group =>
             group.items);
           
    cart.forEach((cartItem) => {
   const product = allProducts.find(product => product.id === cartItem.productId)
   if(product) {
    productPriceCents += product.priceCents * cartItem.quantity}

    const deliveryOption = pickDeliveryOption(cartItem.deliveryOptionId)

    /*console.log('Cart Item ID:', cartItem.deliveryOptionId)*/

    shippingPriceCents += deliveryOption.priceCents

  });
    const priceBeforeTax = productPriceCents + shippingPriceCents;
    const taxPrice = priceBeforeTax * 0.1;
    const totalCents = priceBeforeTax + taxPrice;
    
 
    let html = 
    `
        <div class="summary-h2">
                    <h2>Order Summary</h2>
                </div>
                <div class="individual-cost">
                    <p>items(3):</p>
                    <p>$${(Math.round(productPriceCents)/100).toFixed(2)}</p>
                </div>
                <div class="individual-cost">
                    <p>shipping:</p>
                    <p>$${(Math.round(shippingPriceCents)/100).toFixed(2)}</p>
                </div>
                <div class="individual-cost">
                    <p>tax(10%):</p>
                    <p>$${(Math.round(taxPrice)/100).toFixed(2)}</p>
                </div>
                <div class="individual-cost">
                    <p>total cost:</p>
                    <p>$${(Math.round(totalCents)/100).toFixed(2)}</p>
                </div>
                <div class="order-btn">
                    <button>Place Order</button>
                </div>
    `

    document.querySelector('.js-payment-summary').innerHTML = html;

};