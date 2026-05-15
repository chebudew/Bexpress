import { productGroups } from "./products.js";
import { cart , addToCart} from "./cart.js";



const container = document.querySelector('.container');
productGroups.forEach((group)=>{
    const row = document.createElement('div');
    row.className = 'group';
    container.appendChild(row);
    group.items.forEach((product)=>{
const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = ` <div class="product-container">
                    <div class="card-img">
                    <img src="${product.image}" >
                    </div>
                    <div class="card-info">
                    <p>$${(product.priceCents/100).toFixed(2)}</p>
                    <h2>${product.name}</h2>
                    </div>
                    <div class="card-button">
                        <div class="product-quantity-container quantity-container">
                            <select name="quantity">
                            <option selected value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                            </select>
                        </div>
                        <button data-product-id = "${product.id}" class="js-add-btn">add to cart</button>
                    </div>
                    </div>`
        row.appendChild(card);
    })

});

         export function updateCartQuantity(){
               let cartQuantity = 0;
            cart.forEach((cartItem)=>{
              cartQuantity += cartItem.quantity;
            });
        
            document.querySelector('.cart-quantity').textContent = cartQuantity;
            }
    const button = document.querySelectorAll('.js-add-btn').
    forEach((button)=>{
   
        button.addEventListener('click', ()=>{
               const productId = button.dataset.productId;
      const div= button.closest('.product-container');
      const select = div.querySelector('select[name="quantity"]');
      const quantity = Number(select.value);
        
       addToCart(productId,quantity);
        updateCartQuantity();
      console.log(cart)
      console.log(productId)
      });
    });