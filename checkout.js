import { cart, removeFromCart ,updateDeliveryDate,setToLocalStorage} from "./cart.js";
import { productGroups } from "./products.js";
import { deliveryOption ,pickDeliveryOption} from "./delivery-option.js";
 import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import { renderPayementSummary } from "./payment-summary.js";

   renderPayementSummary();
       renderOrderSummary();
    addProductList();

  export  function renderOrderSummary(productId) {

   
           let cartHtml = '';

        const allProducts = productGroups.flatMap(group => group.items);

        cart.forEach((cartItem)=> {
          
        const productId = cartItem.productId || cartItem.id;
       
            
  
 
    const foundProduct = allProducts
      .find(product => product.id === productId);

    

            const deliveryOptionId = cartItem.deliveryOptionId;
           
            const matchingDeliveryOption = pickDeliveryOption(deliveryOptionId);
           
                const today=dayjs();
            const deliveryDate=today.add(matchingDeliveryOption.deliveryDate ,'days'
            );
            const dateString= deliveryDate.format('dddd, MMMM  D');
            console.log(deliveryDate);       
    cartHtml +=`
        <div class="cart-items js-item-container-${foundProduct.id}">
        <button class="delete-btn js-delete-btn" data-product-id="${foundProduct.id}">❌</button>
            <div class="cart-item">
                <div class="selected-date">
                    <h2>Delivery date: ${dateString}</h2>
                    
                </div>
                <img src="${foundProduct.image}" alt="${foundProduct.name}">
                <div class="cart-name"><h2>${foundProduct.name}</h2></div>
                <div class = "js-cart-numbers">
                <h2>Quantity: ${cartItem.quantity}</h2>
                <h3>$${(foundProduct.priceCents / 100).toFixed(2)}</h3>
                </div>
            </div>
            <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionHtml( foundProduct,cartItem)}
                </div>
            </div>
        </div>
    `;  
   })
    document.querySelector('.wrapper1').innerHTML = cartHtml;    
     addProductList(productId)      

       


    function deliveryOptionHtml(foundProduct, cartItem){
      
                  let html='';
      
        
       
                  deliveryOption.forEach((deliveryOption)=>{
                  const today=dayjs();
                  const deliveryDate=today.add(deliveryOption.deliveryDate ,'days'
                  );
                  const dateString= deliveryDate.format('dddd, MMMM  D');
                  
                  const priceString= deliveryOption.priceCents
                  === 0
                  ? 'FREE'
                  : `$${(deliveryOption.priceCents/ 100).toFixed(2)} - `
              const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
                  html+= `<div class="delivery-option js-delivery-date" data-delivery-option-id="${deliveryOption.id}"
                  data-product-id="${foundProduct.id}">
                      <input type="radio" 
                      ${isChecked ? 'checked' : ''}
                          class="delivery-option-input"
                          name="delivery-option-${foundProduct.id}">
                      <div>
                          <div class="delivery-option-date">
                          ${dateString}
                          </div>
                          <div class="delivery-option-price">
                          ${priceString}  Shipping
                          </div>
                      </div>
                      </div>`
                  
                  });
                  return html;
              }
  /*function addProductList(productId) {
    let listHtml = '';
   let foundProduct;

      productGroups.some(group => {
        foundProduct = group.items.find(product => product.id === productId);
        return foundProduct;
      });
      if (foundProduct) {
      let matchingItem;
      console.log(matchingItem);
      cart.forEach((cartItem)=> {
        if(cartItem.productId || cartItem.id=== productId) {
          cartItem = matchingItem
        }
       
        if (matchingItem) {
          listHtml 
        }
        else {
        listHtml += `<div class="js-cart-lists">${foundProduct.name}</div>`}
        return listHtml
      }
    )}
      
      document.querySelector('.cart-list').innerHTML = listHtml
   setToLocalStorage();
}*/
 
 document.querySelectorAll('.js-delete-btn').
  forEach((button)=> {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      removeFromCart(productId);
      const container=document.querySelector(`.js-item-container-${productId}`).remove();
      renderPayementSummary();
     
    })
  
  });
 
  document.querySelectorAll('.js-delivery-date').
  forEach((element)=> {
    element.addEventListener('click', ()=> {
      const productId = element.dataset.productId;
      const deliveryOptionId = element.dataset.deliveryOptionId;
      updateDeliveryDate(productId, deliveryOptionId);
       renderPayementSummary();
       renderOrderSummary();
     
    })
  })
}