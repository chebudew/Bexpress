import { cart} from './cart.js'
import { updateDeliveryDate } from './cart.js';
export const deliveryOption = [
    {
        deliveryDate : 7,
        priceCents :0,
        id :'1'
    },
    {
        deliveryDate: 3,
        priceCents:499,
        id:'2'
    },{
        deliveryDate: 1,
        priceCents:999,
        id: '3'
    }
]

export function pickDeliveryOption (deliveryOptionId) {
    let matchingDeliveryOption;
    deliveryOption.forEach((option)=> {
        if(option.id == deliveryOptionId) {
            matchingDeliveryOption = option
        } 
    })
   
         return matchingDeliveryOption || deliveryOption[0]
}